import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  en: {
    translation: {
      app: {
        title: '🐍 Python Adventure',
        footer: 'Learning is fun! One small step every day makes you a coding superstar ⭐',
      },
      home: {
        welcome: 'Hey there, future coder! 👋',
        subtitle:
          "Let's learn Python together! Each day has a fun lesson and a mini challenge. Just a few minutes is all you need — you've got this! 💪",
        progress: '🏆 Progress: {{count}} / 30 days completed',
        tip: '💡 Remember: Making mistakes is how we learn! Try your best, and use hints when you need them.',
        continue: "Let's Go! 🚀",
        continueDay: 'Continue Day {{day}} →',
        allDone: '🎉 WOW! You completed all 30 days! You\'re amazing!',
        streak: '🔥 {{count}} day streak!',
        streak_other: '🔥 {{count}} days streak!',
        todaysGoal: "🎯 Today's mission: complete 1 lesson",
        goalDone: "✅ Today's mission complete! Great job!",
        daysTitle: '📅 Your 30-Day Journey',
        day: 'Day {{day}}',
        done: '✅ Done!',
        todo: '⭕ Ready',
      },
      day: {
        notFound: 'Oops! This day is hiding somewhere... 🙈',
        backHome: '🏠 Back to Home',
        dayLabel: '📅 Day {{day}}',
        allDays: '📋 All Days',
        markDone: '✓ Mark Complete',
        markNotDone: '↩ Undo',
        previous: '← Back',
        next: 'Next →',
        lessonTitle: '📚 Learn Something New!',
        challengeTitle: '🎮 Your Mission',
        editorTitle: '💻 Write Your Code Here',
        running: '⏳ Running your code...',
        runTests: '▶️ Check My Answer!',
        testsTitle: '📝 Results',
        noTestsYet: 'Click "Check My Answer!" to see how you did!',
        allPassed: '🎉 Perfect! All tests passed! You\'re a star! ⭐',
        successTitle: '🎊 Amazing Job!',
        successBody: "You did it! This day is complete. You're making awesome progress! 🌟",
        goNext: 'Next Adventure →',
        stayHere: 'Stay & Practice',
        hintsTitle: '💡 Need a Hint?',
        hintButton: '🔍 Show Me a Hint',
        hintsIntro: "Stuck? No worries! Click to get helpful hints, one at a time.",
        noMoreHints: "That's all the hints! You can do this! 💪",
        solutionTitle: '🔓 Peek at Solution',
        showSolution: '👀 Show Solution',
        confirmShowSolution: "Want to see the answer? Try a bit more first - you're so close! Are you sure?",
        useSolution: '📋 Copy to Editor',
        solutionIntro: "Try your best first! If you're really stuck, you can peek at the solution.",
        outputTitle: '📺 Output',
      },
    },
  },
  ro: {
    translation: {
      app: {
        title: '🐍 Aventura Python',
        footer: '',
      },
      home: {
        welcome: 'Salut, viitor programator! 👋',
        subtitle:
          'Hai să învățăm Python împreună! În fiecare zi ai o lecție distractivă și o mini provocare. Ai nevoie doar de câteva minute — poți să o faci! 💪',
        progress: '🏆 Progres: {{count}} / 30 de zile completate',
        tip: '💡 Ține minte: Greșelile ne ajută să învățăm! Încearcă, și folosește indiciile când ai nevoie.',
        continue: 'Hai să începem! 🚀',
        continueDay: 'Continuă Ziua {{day}} →',
        allDone: '🎉 WOW! Ai completat toate cele 30 de zile! Ești minunat(ă)!',
        streak: '🔥 {{count}} zi consecutivă!',
        streak_other: '🔥 {{count}} zile consecutive!',
        todaysGoal: '🎯 Misiunea de azi: completează 1 lecție',
        goalDone: '✅ Misiunea de azi e gata! Bravo!',
        daysTitle: '📅 Călătoria ta de 30 de Zile',
        day: 'Ziua {{day}}',
        done: '✅ Gata!',
        todo: '⭕ Gata de start',
      },
      day: {
        notFound: 'Ups! Ziua asta se ascunde undeva... 🙈',
        backHome: '🏠 Acasă',
        dayLabel: '📅 Ziua {{day}}',
        allDays: '📋 Toate Zilele',
        markDone: '✓ Marchează Gata',
        markNotDone: '↩ Anulează',
        previous: '← Înapoi',
        next: 'Înainte →',
        lessonTitle: '📚 Învață Ceva Nou!',
        challengeTitle: '🎮 Misiunea Ta',
        editorTitle: '💻 Scrie Codul Tău Aici',
        running: '⏳ Rulez codul tău...',
        runTests: '▶️ Verifică Răspunsul!',
        testsTitle: '📝 Rezultate',
        noTestsYet: 'Apasă "Verifică Răspunsul!" ca să vezi cum te-ai descurcat!',
        allPassed: '🎉 Perfect! Toate testele au trecut! Ești o stea! ⭐',
        successTitle: '🎊 Excelent!',
        successBody: 'Ai reușit! Ziua asta e completă. Faci progrese minunate! 🌟',
        goNext: 'Următoarea Aventură →',
        stayHere: 'Rămâi & Exersează',
        hintsTitle: '💡 Ai Nevoie de un Indiciu?',
        hintButton: '🔍 Arată-mi un Indiciu',
        hintsIntro: 'Te-ai blocat? Nicio problemă! Apasă pentru indicii utile, unul câte unul.',
        noMoreHints: 'Acestea sunt toate indiciile! Poți să reușești! 💪',
        solutionTitle: '🔓 Vezi Soluția',
        showSolution: '👀 Arată Soluția',
        confirmShowSolution: 'Vrei să vezi răspunsul? Mai încearcă puțin - ești aproape! Ești sigur(ă)?',
        useSolution: '📋 Copiază în Editor',
        solutionIntro: 'Încearcă întâi! Dacă te-ai blocat cu adevărat, poți să vezi soluția.',
        outputTitle: '📺 Rezultat',
      },
    },
  },
} as const

const LS_LANG = 'py-challenges.lang'

let initialLang: 'en' | 'ro' = 'en'
try {
  const saved = localStorage.getItem(LS_LANG)
  if (saved?.startsWith('ro')) initialLang = 'ro'
  if (saved?.startsWith('en')) initialLang = 'en'
} catch {
  initialLang = 'en'
}

i18n.use(initReactI18next).init({
  resources,
  lng: initialLang,
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
})

export default i18n
