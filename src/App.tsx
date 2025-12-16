import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Editor from '@monaco-editor/react'
import { curriculumDays, type CurriculumDay } from './curriculum.ts'
import { curriculumExtrasByDay } from './curriculumExtras'
import confetti from 'canvas-confetti'

type WorkerRunRequest = {
  type: 'run'
  userCode: string
  lang: 'en' | 'ro'
  tests: Array<{ name: string; code: string }>
}

type WorkerResetRequest = {
  type: 'reset'
}

type WorkerRequest = WorkerRunRequest | WorkerResetRequest

type WorkerRunResponse = {
  type: 'result'
  stdout: string
  stderr: string
  tests: Array<{ name: string; passed: boolean; error: string }>
}

type WorkerErrorResponse = {
  type: 'error'
  message: string
}

type WorkerResponse = WorkerRunResponse | WorkerErrorResponse

const LS_LANG = 'py-challenges.lang'
const LS_PROGRESS = 'py-challenges.progress'

type ProgressV2 = {
  completedDays: Record<string, { completedAt: string }>
  hintsUsed: Record<string, number>
  solutionViewed: Record<string, boolean>
}

function toDayKey(d: Date) {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function dateFromIso(iso: string) {
  const d = new Date(iso)
  return Number.isNaN(d.getTime()) ? null : d
}

function classNames(...parts: Array<string | false | undefined | null>) {
  return parts.filter(Boolean).join(' ')
}

function useProgress() {
  const [progress, setProgress] = useState<ProgressV2>(() => {
    try {
      const raw = localStorage.getItem(LS_PROGRESS)
      if (!raw) {
        return { completedDays: {}, hintsUsed: {}, solutionViewed: {} }
      }

      const parsed = JSON.parse(raw) as
        | ProgressV2
        | {
            completedDays?: Record<string, boolean>
          }

      if ('hintsUsed' in parsed && 'solutionViewed' in parsed) {
        return {
          completedDays: parsed.completedDays ?? {},
          hintsUsed: parsed.hintsUsed ?? {},
          solutionViewed: parsed.solutionViewed ?? {},
        }
      }

      // Migration from v1 (boolean map)
      const completedDays: Record<string, { completedAt: string }> = {}
      const nowIso = new Date().toISOString()
      for (const [k, v] of Object.entries(parsed.completedDays ?? {})) {
        if (v) {
          completedDays[String(k)] = { completedAt: nowIso }
        }
      }

      return { completedDays, hintsUsed: {}, solutionViewed: {} }
    } catch {
      return { completedDays: {}, hintsUsed: {}, solutionViewed: {} }
    }
  })

  useEffect(() => {
    localStorage.setItem(LS_PROGRESS, JSON.stringify(progress))
  }, [progress])

  const isDayDone = useCallback((day: number) => Boolean(progress.completedDays[String(day)]), [progress.completedDays])

  const markDayDone = useCallback((day: number) => {
    const iso = new Date().toISOString()
    setProgress((prev) => ({
      ...prev,
      completedDays: { ...prev.completedDays, [String(day)]: { completedAt: iso } },
    }))
  }, [])

  const markDayNotDone = useCallback((day: number) => {
    setProgress((prev) => {
      const next = { ...prev.completedDays }
      delete next[String(day)]
      return { ...prev, completedDays: next }
    })
  }, [])

  const revealNextHint = useCallback((day: number) => {
    setProgress((prev) => {
      const k = String(day)
      const current = prev.hintsUsed[k] ?? 0
      return { ...prev, hintsUsed: { ...prev.hintsUsed, [k]: current + 1 } }
    })
  }, [])

  const setHintsUsed = useCallback((day: number, count: number) => {
    setProgress((prev) => ({
      ...prev,
      hintsUsed: { ...prev.hintsUsed, [String(day)]: Math.max(0, count) },
    }))
  }, [])

  const markSolutionViewed = useCallback((day: number) => {
    setProgress((prev) => ({
      ...prev,
      solutionViewed: { ...prev.solutionViewed, [String(day)]: true },
    }))
  }, [])

  const completedCount = useMemo(
    () => Object.keys(progress.completedDays).length,
    [progress.completedDays],
  )

  const recommendedNextDay = useMemo(() => {
    for (let d = 1; d <= 30; d++) {
      if (!progress.completedDays[String(d)]) return d
    }
    return null
  }, [progress.completedDays])

  const completedToday = useMemo(() => {
    const today = toDayKey(new Date())
    for (const info of Object.values(progress.completedDays)) {
      const dt = dateFromIso(info.completedAt)
      if (!dt) continue
      if (toDayKey(dt) === today) return true
    }
    return false
  }, [progress.completedDays])

  const streak = useMemo(() => {
    const dates = new Set<string>()
    for (const info of Object.values(progress.completedDays)) {
      const dt = dateFromIso(info.completedAt)
      if (!dt) continue
      dates.add(toDayKey(dt))
    }

    if (dates.size === 0) return 0

    let count = 0
    let cursor = new Date()
    while (true) {
      const key = toDayKey(cursor)
      if (!dates.has(key)) break
      count += 1
      cursor = new Date(cursor)
      cursor.setDate(cursor.getDate() - 1)
    }
    return count
  }, [progress.completedDays])

  return {
    progress,
    isDayDone,
    markDayDone,
    markDayNotDone,
    revealNextHint,
    setHintsUsed,
    markSolutionViewed,
    completedCount,
    recommendedNextDay,
    completedToday,
    streak,
  }
}

function usePyRunner() {
  const workerRef = useRef<Worker | null>(null)

  const ensureWorker = useCallback(() => {
    if (workerRef.current) return workerRef.current
    workerRef.current = new Worker(new URL('./pyodideWorker.ts', import.meta.url), {
      type: 'module',
    })
    return workerRef.current
  }, [])

  const resetWorker = useCallback(() => {
    if (workerRef.current) {
      workerRef.current.terminate()
      workerRef.current = null
    }
  }, [])

  const run = useCallback(
    async (req: WorkerRunRequest, timeoutMs: number): Promise<WorkerRunResponse> => {
      const worker = ensureWorker()
      const request: WorkerRequest = req

      const result = await new Promise<WorkerRunResponse>((resolve, reject) => {
        let timeoutId: number | undefined

      const onMessage = (event: MessageEvent<WorkerResponse>) => {
        const data = event.data
        if (data.type === 'result') {
          cleanup()
          resolve(data)
          return
        }
        if (data.type === 'error') {
          cleanup()
          reject(new Error(data.message))
        }
      }

      const onError = () => {
        cleanup()
        reject(new Error('Worker error'))
      }

      const cleanup = () => {
        if (timeoutId !== undefined) {
          window.clearTimeout(timeoutId)
        }
        worker.removeEventListener('message', onMessage)
        worker.removeEventListener('error', onError)
      }

      worker.addEventListener('message', onMessage)
      worker.addEventListener('error', onError)
      worker.postMessage(request)

      timeoutId = window.setTimeout(() => {
        cleanup()
        resetWorker()
        reject(new Error('Timeout'))
      }, timeoutMs)
    })

    return result
    },
    [ensureWorker, resetWorker],
  )

  return useMemo(() => ({ run, reset: resetWorker }), [run, resetWorker])
}

function LanguageToggle() {
  const { i18n } = useTranslation()
  const [lang, setLang] = useState(i18n.language)

  useEffect(() => {
    setLang(i18n.language)
  }, [i18n.language])

  const set = async (next: string) => {
    await i18n.changeLanguage(next)
    localStorage.setItem(LS_LANG, next)
  }

  return (
    <div className="inline-flex rounded-full bg-white/80 p-1 shadow-md ring-1 ring-purple-200 backdrop-blur">
      <button
        className={classNames(
          'px-4 py-1.5 text-sm font-bold rounded-full transition-all duration-200',
          lang.startsWith('en') ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-sm' : 'text-purple-700 hover:bg-purple-50',
        )}
        onClick={() => set('en')}
        type="button"
      >
        🇬🇧 EN
      </button>
      <button
        className={classNames(
          'px-4 py-1.5 text-sm font-bold rounded-full transition-all duration-200',
          lang.startsWith('ro') ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-sm' : 'text-purple-700 hover:bg-purple-50',
        )}
        onClick={() => set('ro')}
        type="button"
      >
        🇷🇴 RO
      </button>
    </div>
  )
}

function Layout({ children }: { children: React.ReactNode }) {
  const { t } = useTranslation()
  const footerText = t('app.footer')
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-yellow-50 text-slate-900">
      <header className="sticky top-0 z-10 border-b border-purple-100 bg-white/70 backdrop-blur-lg">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-center gap-3 font-extrabold tracking-tight group">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 text-white text-xl shadow-lg group-hover:scale-105 transition-transform">
              🐍
            </span>
            <span className="text-xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">{t('app.title')}</span>
          </Link>
          <div className="flex items-center gap-3">
            <LanguageToggle />
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl px-4 py-8">{children}</main>
      {footerText ? (
        <footer className="mx-auto max-w-5xl px-4 pb-10 pt-6 text-center text-sm text-purple-600/70">
          {footerText}
        </footer>
      ) : null}
    </div>
  )
}

function HomePage() {
  const { t, i18n } = useTranslation()
  const { completedCount, recommendedNextDay, streak, completedToday, isDayDone } = useProgress()
  const lang = i18n.language.startsWith('ro') ? 'ro' : 'en'
  const continueDay = recommendedNextDay

  return (
    <Layout>
      <div className="grid gap-8">
        <section className="rounded-3xl border-2 border-purple-100 bg-white/80 p-8 shadow-xl backdrop-blur">
          <h1 className="text-3xl font-black tracking-tight sm:text-4xl bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 bg-clip-text text-transparent">{t('home.welcome')}</h1>
          <p className="mt-3 max-w-2xl text-lg text-slate-600">{t('home.subtitle')}</p>
          
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <div className="rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 px-5 py-3 text-base font-bold text-white shadow-lg">
              {t('home.progress', { count: completedCount })}
            </div>
            <div className="rounded-2xl bg-gradient-to-r from-orange-400 to-yellow-400 px-5 py-3 text-base font-bold text-white shadow-lg">
              {t('home.streak', { count: streak })}
            </div>
          </div>
          
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <div className={classNames(
              "rounded-xl px-4 py-2 text-sm font-semibold",
              completedToday ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"
            )}>
              {completedToday ? t('home.goalDone') : t('home.todaysGoal')}
            </div>
          </div>
          
          <div className="mt-4 rounded-xl bg-yellow-50 border border-yellow-200 px-4 py-3 text-sm text-yellow-800">
            {t('home.tip')}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {continueDay ? (
              <Link
                to={`/day/${continueDay}`}
                className="rounded-2xl bg-gradient-to-r from-green-500 to-emerald-500 px-6 py-3 text-lg font-bold text-white shadow-lg hover:scale-105 transition-transform"
              >
                {t('home.continueDay', { day: continueDay })}
              </Link>
            ) : (
              <div className="rounded-2xl bg-gradient-to-r from-green-400 to-emerald-400 px-6 py-3 text-lg font-bold text-white shadow-lg">
                {t('home.allDone')}
              </div>
            )}
          </div>
        </section>

        <section className="grid gap-4">
          <h2 className="text-2xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">{t('home.daysTitle')}</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {curriculumDays.map((d: CurriculumDay) => {
              const done = isDayDone(d.day)
              const title = lang === 'ro' ? d.title.ro : d.title.en
              return (
                <Link
                  key={d.day}
                  to={`/day/${d.day}`}
                  className={classNames(
                    'group rounded-2xl border-2 bg-white/80 p-5 shadow-md transition-all duration-200 hover:-translate-y-1 hover:shadow-xl backdrop-blur',
                    done ? 'border-green-300 bg-green-50/50' : 'border-purple-100 hover:border-purple-300',
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className={classNames(
                        "inline-block rounded-full px-3 py-1 text-xs font-bold",
                        done ? "bg-green-100 text-green-700" : "bg-purple-100 text-purple-700"
                      )}>
                        {t('home.day', { day: d.day })}
                      </div>
                      <div className="mt-2 text-lg font-extrabold tracking-tight text-slate-800">{title}</div>
                      <div className="mt-1 text-sm text-slate-500">{lang === 'ro' ? d.focus.ro : d.focus.en}</div>
                    </div>
                    <div
                      className={classNames(
                        'rounded-full px-3 py-1.5 text-xs font-bold',
                        done
                          ? 'bg-green-500 text-white'
                          : 'bg-purple-100 text-purple-700',
                      )}
                    >
                      {done ? t('home.done') : t('home.todo')}
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </section>
      </div>
    </Layout>
  )
}

function DayPage() {
  const { day } = useParams()
  const dayNum = Number(day)
  const navigate = useNavigate()
  const { t, i18n } = useTranslation()
  const lang = i18n.language.startsWith('ro') ? 'ro' : 'en'
  const {
    progress,
    isDayDone,
    markDayDone,
    markDayNotDone,
    revealNextHint,
    markSolutionViewed,
  } = useProgress()
  const runner = usePyRunner()

  const data: CurriculumDay | undefined = useMemo(
    () => curriculumDays.find((d: CurriculumDay) => d.day === dayNum),
    [dayNum],
  )

  const [code, setCode] = useState('')
  const [stdout, setStdout] = useState('')
  const [stderr, setStderr] = useState('')
  const [testResults, setTestResults] = useState<Array<{ name: string; passed: boolean; error: string }>>([])
  const [isRunning, setIsRunning] = useState(false)
  const [error, setError] = useState<string>('')
  const [showSolution, setShowSolution] = useState(false)
  const [showWinCard, setShowWinCard] = useState(false)
  const autoAdvanceTimeoutRef = useRef<number | null>(null)

  useEffect(() => {
    if (!data) return
    if (autoAdvanceTimeoutRef.current !== null) {
      window.clearTimeout(autoAdvanceTimeoutRef.current)
      autoAdvanceTimeoutRef.current = null
    }
    setCode(data.challenge.starterCode)
    setStdout('')
    setStderr('')
    setTestResults([])
    setError('')
    setShowWinCard(false)
    setShowSolution(Boolean(progress.solutionViewed[String(data.day)]))
    runner.reset()
  }, [data, progress.solutionViewed, runner])

  if (!data) {
    return (
      <Layout>
        <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
          <div className="text-lg font-extrabold">{t('day.notFound')}</div>
          <button
            type="button"
            className="mt-4 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-bold text-white"
            onClick={() => navigate('/')}
          >
            {t('day.backHome')}
          </button>
        </div>
      </Layout>
    )
  }

  const title = lang === 'ro' ? data.title.ro : data.title.en
  const focus = lang === 'ro' ? data.focus.ro : data.focus.en
  const lesson = lang === 'ro' ? data.lesson.ro : data.lesson.en
  const prompt = lang === 'ro' ? data.challenge.prompt.ro : data.challenge.prompt.en
  const tests = data.challenge.tests.map((test: { name: { en: string; ro: string }; code: string }) => ({
    name: lang === 'ro' ? test.name.ro : test.name.en,
    code: test.code,
  }))

  const extras = curriculumExtrasByDay[data.day]
  const hints = extras?.hints ?? []
  const hintsUsed = progress.hintsUsed[String(data.day)] ?? 0
  const revealedHints = hints.slice(0, Math.min(hintsUsed, hints.length))
  const solution = extras?.solution ?? ''

  const done = isDayDone(data.day)
  const allPassed = testResults.length > 0 && testResults.every((r) => r.passed)

  const prevDay = data.day > 1 ? data.day - 1 : null
  const nextDay = data.day < 30 ? data.day + 1 : null

  const nextUnfinishedAfter = useMemo(() => {
    for (let d = data.day + 1; d <= 30; d++) {
      if (!isDayDone(d)) return d
    }
    return null
  }, [data.day, isDayDone])

  const nextTargetDay = nextUnfinishedAfter ?? nextDay

  const goNext = () => {
    if (nextTargetDay) {
      navigate(`/day/${nextTargetDay}`)
      return
    }
    navigate('/')
  }

  const run = async () => {
    setError('')
    setIsRunning(true)
    setStdout('')
    setStderr('')
    setTestResults([])
    try {
      const res = await runner.run(
        {
          type: 'run',
          userCode: code,
          lang,
          tests,
        },
        3500,
      )
      setStdout(res.stdout)
      setStderr(res.stderr)
      setTestResults(res.tests)

      const passed = res.tests.length > 0 && res.tests.every((r) => r.passed)
      if (passed) {
        markDayDone(data.day)
        setShowWinCard(true)
        confetti({ particleCount: 120, spread: 80, origin: { y: 0.7 } })

        autoAdvanceTimeoutRef.current = window.setTimeout(() => {
          goNext()
        }, 1200)
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e))
    } finally {
      setIsRunning(false)
    }
  }

  const onRevealHint = () => {
    if (hintsUsed >= hints.length) return
    revealNextHint(data.day)
  }

  const onShowSolution = () => {
    if (showSolution) return
    const ok = window.confirm(t('day.confirmShowSolution'))
    if (!ok) return
    markSolutionViewed(data.day)
    setShowSolution(true)
  }

  const onUseSolutionInEditor = () => {
    if (!solution) return
    setCode(solution)
  }

  return (
    <Layout>
      <div className="grid gap-6">
        <section className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="text-sm font-bold text-slate-500">{t('day.dayLabel', { day: data.day })}</div>
              <h1 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">{title}</h1>
              <div className="mt-2 text-slate-700">{focus}</div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                className={classNames(
                  'rounded-xl px-4 py-2 text-sm font-bold ring-1',
                  prevDay ? 'bg-white text-slate-900 ring-black/10' : 'bg-slate-100 text-slate-400 ring-slate-200',
                )}
                onClick={() => (prevDay ? navigate(`/day/${prevDay}`) : null)}
                disabled={!prevDay}
              >
                {t('day.previous')}
              </button>
              <button
                type="button"
                className={classNames(
                  'rounded-xl px-4 py-2 text-sm font-bold ring-1',
                  nextDay ? 'bg-white text-slate-900 ring-black/10' : 'bg-slate-100 text-slate-400 ring-slate-200',
                )}
                onClick={() => (nextDay ? navigate(`/day/${nextDay}`) : null)}
                disabled={!nextDay}
              >
                {t('day.next')}
              </button>
              <button
                type="button"
                className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-bold text-white"
                onClick={() => navigate('/')}
              >
                {t('day.allDays')}
              </button>
              <button
                type="button"
                className={classNames(
                  'rounded-xl px-4 py-2 text-sm font-bold ring-1',
                  done
                    ? 'bg-emerald-50 text-emerald-800 ring-emerald-100'
                    : 'bg-white text-slate-900 ring-black/10',
                )}
                onClick={() => (done ? markDayNotDone(data.day) : markDayDone(data.day))}
              >
                {done ? t('day.markNotDone') : t('day.markDone')}
              </button>
            </div>
          </div>
        </section>

        {showWinCard || allPassed ? (
          <section className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-lg font-extrabold text-emerald-900">{t('day.successTitle')}</div>
                <div className="mt-1 text-sm text-emerald-800">{t('day.successBody')}</div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className="rounded-xl bg-white px-4 py-2 text-sm font-bold text-emerald-900 ring-1 ring-emerald-200"
                  onClick={() => {
                    if (autoAdvanceTimeoutRef.current !== null) {
                      window.clearTimeout(autoAdvanceTimeoutRef.current)
                      autoAdvanceTimeoutRef.current = null
                    }
                    setShowWinCard(false)
                  }}
                >
                  {t('day.stayHere')}
                </button>
                <button
                  type="button"
                  className="rounded-xl bg-emerald-700 px-4 py-2 text-sm font-bold text-white"
                  onClick={goNext}
                >
                  {t('day.goNext')}
                </button>
              </div>
            </div>
          </section>
        ) : null}

        <section className="grid gap-4 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-extrabold">{t('day.challengeTitle')}</h2>
              <div className="mt-2 whitespace-pre-wrap text-sm text-slate-700">{prompt}</div>
            </div>

            <div className="mt-4 rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-extrabold">{t('day.lessonTitle')}</h2>
              <div className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-700">
                {lesson}
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-lg font-extrabold">{t('day.hintsTitle')}</h2>
                <button
                  type="button"
                  className={classNames(
                    'rounded-xl px-3 py-2 text-sm font-bold ring-1',
                    hintsUsed < hints.length
                      ? 'bg-indigo-600 text-white ring-indigo-600'
                      : 'bg-slate-100 text-slate-400 ring-slate-200',
                  )}
                  onClick={onRevealHint}
                  disabled={hintsUsed >= hints.length}
                >
                  {t('day.hintButton')}
                </button>
              </div>
              {revealedHints.length === 0 ? (
                <div className="mt-2 text-sm text-slate-600">{hints.length ? t('day.hintsIntro') : t('day.noMoreHints')}</div>
              ) : (
                <div className="mt-3 grid gap-2">
                  {revealedHints.map((h, idx) => (
                    <div key={idx} className="rounded-xl bg-indigo-50 px-3 py-2 text-sm text-indigo-900 ring-1 ring-indigo-100">
                      <div className="font-bold">Hint {idx + 1}</div>
                      <div className="mt-1">{lang === 'ro' ? h.ro : h.en}</div>
                    </div>
                  ))}
                </div>
              )}
              {hintsUsed >= hints.length && hints.length > 0 ? (
                <div className="mt-3 text-sm font-semibold text-slate-600">{t('day.noMoreHints')}</div>
              ) : null}
            </div>

            <div className="mt-4 rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-lg font-extrabold">{t('day.solutionTitle')}</h2>
                <button
                  type="button"
                  className={classNames(
                    'rounded-xl px-3 py-2 text-sm font-bold ring-1',
                    showSolution ? 'bg-slate-100 text-slate-400 ring-slate-200' : 'bg-white text-slate-900 ring-black/10',
                  )}
                  onClick={onShowSolution}
                  disabled={showSolution || !solution}
                >
                  {t('day.showSolution')}
                </button>
              </div>
              {showSolution ? (
                <div className="mt-3 grid gap-3">
                  <pre className="rounded-xl bg-slate-50 p-3 text-xs ring-1 ring-slate-100 whitespace-pre-wrap">
                    {solution}
                  </pre>
                  <button
                    type="button"
                    className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-bold text-white"
                    onClick={onUseSolutionInEditor}
                  >
                    {t('day.useSolution')}
                  </button>
                </div>
              ) : (
                <div className="mt-2 text-sm text-slate-600">{t('day.solutionIntro')}</div>
              )}
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm">
              <div className="flex items-center justify-between gap-3 border-b border-black/5 px-4 py-3">
                <div className="text-sm font-extrabold">{t('day.editorTitle')}</div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    className={classNames(
                      'rounded-xl bg-indigo-600 px-4 py-2 text-sm font-bold text-white',
                      isRunning && 'opacity-70',
                    )}
                    onClick={run}
                    disabled={isRunning}
                  >
                    {isRunning ? t('day.running') : t('day.runTests')}
                  </button>
                </div>
              </div>
              <div className="h-[420px]">
                <Editor
                  height="420px"
                  defaultLanguage="python"
                  theme="vs-light"
                  value={code}
                  onChange={(v) => setCode(v ?? '')}
                  options={{
                    fontSize: 14,
                    minimap: { enabled: false },
                    scrollBeyondLastLine: false,
                    wordWrap: 'on',
                  }}
                />
              </div>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-black/5 bg-white p-4 shadow-sm">
                <div className="text-sm font-extrabold">{t('day.testsTitle')}</div>
                {error ? (
                  <div className="mt-2 text-sm font-semibold text-rose-700">{error}</div>
                ) : null}
                {testResults.length === 0 ? (
                  <div className="mt-2 text-sm text-slate-600">{t('day.noTestsYet')}</div>
                ) : (
                  <div className="mt-2 grid gap-2">
                    {testResults.map((tr) => (
                      <div
                        key={tr.name}
                        className={classNames(
                          'rounded-xl px-3 py-2 text-sm ring-1',
                          tr.passed
                            ? 'bg-emerald-50 text-emerald-800 ring-emerald-100'
                            : 'bg-rose-50 text-rose-800 ring-rose-100',
                        )}
                      >
                        <div className="font-bold">{tr.name}</div>
                        {!tr.passed && tr.error ? (
                          <div className="mt-2 text-sm font-semibold text-rose-900/80">{tr.error}</div>
                        ) : null}
                      </div>
                    ))}
                    {allPassed ? (
                      <div className="rounded-xl bg-indigo-50 px-3 py-2 text-sm font-bold text-indigo-900 ring-1 ring-indigo-100">
                        {t('day.allPassed')}
                      </div>
                    ) : null}
                  </div>
                )}
              </div>

              <div className="rounded-2xl border border-black/5 bg-white p-4 shadow-sm">
                <div className="text-sm font-extrabold">{t('day.outputTitle')}</div>
                <div className="mt-2 grid gap-2">
                  <div className="rounded-xl bg-slate-50 p-3 text-xs ring-1 ring-slate-100">
                    <div className="font-bold text-slate-600">stdout</div>
                    <pre className="mt-2 whitespace-pre-wrap text-slate-900">{stdout || ' '}</pre>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3 text-xs ring-1 ring-slate-100">
                    <div className="font-bold text-slate-600">stderr</div>
                    <pre className="mt-2 whitespace-pre-wrap text-slate-900">{stderr || ' '}</pre>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  )
}

function App() {
  const { i18n } = useTranslation()

  useEffect(() => {
    const saved = localStorage.getItem(LS_LANG)
    if (saved && saved !== i18n.language) {
      void i18n.changeLanguage(saved)
    }
  }, [i18n])

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/day/:day" element={<DayPage />} />
    </Routes>
  )
}

export default App
