import type { LocalizedText } from './curriculum'

export type CurriculumExtras = {
  hints: LocalizedText[]
  solution: string
}

export const curriculumExtrasByDay: Record<number, CurriculumExtras> = {
  1: {
    hints: [
      { en: "Put the text inside quotes: 'Hello, Python!'", ro: "Pune textul între ghilimele: 'Hello, Python!'" },
      { en: 'Assign it to message, then print(message).', ro: 'Atribuie-l lui message, apoi print(message).' },
    ],
    solution: "message = 'Hello, Python!'\nprint(message)\n",
  },
  2: {
    hints: [
      { en: 'Use + to add numbers.', ro: 'Folosește + ca să aduni numere.' },
      { en: 'total should become 12.', ro: 'total trebuie să devină 12.' },
    ],
    solution: 'total = 7 + 5\nprint(total)\n',
  },
  3: {
    hints: [
      { en: "Set name = 'Mara'", ro: "Setează name = 'Mara'" },
      { en: "Use an f-string: f'Hello, {name}!'", ro: "Folosește un f-string: f'Hello, {name}!'" },
    ],
    solution: "name = 'Mara'\ngreeting = f'Hello, {name}!'\nprint(greeting)\n",
  },
  4: {
    hints: [
      { en: 'Even means divisible by 2.', ro: 'Par înseamnă divizibil cu 2.' },
      { en: 'Use n % 2 == 0', ro: 'Folosește n % 2 == 0' },
    ],
    solution: 'def is_even(n):\n    return n % 2 == 0\n',
  },
  5: {
    hints: [
      { en: 'Start total = 0', ro: 'Pornește cu total = 0' },
      { en: 'Loop through nums and add each number.', ro: 'Parcurge nums și adună fiecare număr.' },
    ],
    solution: 'def sum_list(nums):\n    total = 0\n    for x in nums:\n        total += x\n    return total\n',
  },
  6: {
    hints: [
      { en: 'Make the string lowercase with s.lower().', ro: 'Transformă în litere mici cu s.lower().' },
      { en: "Count letters that are in 'aeiou'.", ro: "Numără literele care sunt în 'aeiou'." },
    ],
    solution:
      "def count_vowels(s):\n    vowels = 'aeiou'\n    c = 0\n    for ch in s.lower():\n        if ch in vowels:\n            c += 1\n    return c\n",
  },
  7: {
    hints: [
      { en: 'Split by spaces: sentence.split()', ro: 'Separă după spații: sentence.split()' },
      { en: 'Use counts.get(word, 0) + 1', ro: 'Folosește counts.get(word, 0) + 1' },
    ],
    solution:
      "def word_count(sentence):\n    counts = {}\n    for w in sentence.split():\n        counts[w] = counts.get(w, 0) + 1\n    return counts\n",
  },
  8: {
    hints: [
      { en: 'You can build a list and then join it.', ro: 'Poți construi o listă și apoi să folosești join.' },
      { en: "'-'.join([text] * times)", ro: "'-'.join([text] * times)" },
    ],
    solution: "def repeat(text, times):\n    return '-'.join([text] * times)\n",
  },
  9: {
    hints: [
      { en: 'Use try/except for b == 0.', ro: 'Folosește try/except pentru b == 0.' },
      { en: 'Return None if division fails.', ro: 'Întoarce None dacă împărțirea eșuează.' },
    ],
    solution:
      "def safe_divide(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return None\n",
  },
  10: {
    hints: [
      { en: 'factorial(0) is 1.', ro: 'factorial(0) este 1.' },
      { en: 'Multiply numbers from 1 to n.', ro: 'Înmulțește numerele de la 1 la n.' },
    ],
    solution:
      'def factorial(n):\n    result = 1\n    i = 1\n    while i <= n:\n        result *= i\n        i += 1\n    return result\n',
  },
  11: {
    hints: [
      { en: 'Use range(1, n+1).', ro: 'Folosește range(1, n+1).' },
      { en: 'x*x makes a square.', ro: 'x*x face pătratul.' },
    ],
    solution: 'def squares(n):\n    return [x * x for x in range(1, n + 1)]\n',
  },
  12: {
    hints: [
      { en: 'Slicing can step backwards: s[::-1]', ro: 'Slicing poate merge invers: s[::-1]' },
      { en: 'Return the reversed string.', ro: 'Întoarce string-ul inversat.' },
    ],
    solution: 'def reverse_string(s):\n    return s[::-1]\n',
  },
  13: {
    hints: [
      { en: 'Convert to a set to remove duplicates.', ro: 'Transformă în set ca să elimini duplicatele.' },
      { en: 'Use sorted(...) to return a sorted list.', ro: 'Folosește sorted(...) ca să întorci o listă sortată.' },
    ],
    solution: 'def unique_items(items):\n    return sorted(set(items))\n',
  },
  14: {
    hints: [
      { en: 'Use min(nums) and max(nums).', ro: 'Folosește min(nums) și max(nums).' },
      { en: 'Return them as a tuple: (min_value, max_value).', ro: 'Întoarce-le ca tuplu: (minim, maxim).' },
    ],
    solution: 'def min_max(nums):\n    return (min(nums), max(nums))\n',
  },
  15: {
    hints: [
      { en: 'Each row should be a new list.', ro: 'Fiecare rând trebuie să fie o listă nouă.' },
      { en: 'Use a loop to append rows.', ro: 'Folosește o buclă ca să adaugi rânduri.' },
    ],
    solution:
      'def make_grid(rows, cols):\n    grid = []\n    for _ in range(rows):\n        row = [0] * cols\n        grid.append(row)\n    return grid\n',
  },
  16: {
    hints: [
      { en: 'Base case: if n == 1 return 1.', ro: 'Caz de bază: dacă n == 1 întoarce 1.' },
      { en: 'Step: return n + sum_to(n-1)', ro: 'Pas: return n + sum_to(n-1)' },
    ],
    solution: 'def sum_to(n):\n    if n == 1:\n        return 1\n    return n + sum_to(n - 1)\n',
  },
  17: {
    hints: [
      { en: 'Handle n == 0 and n == 1.', ro: 'Tratează n == 0 și n == 1.' },
      { en: 'Use fib(n-1) + fib(n-2).', ro: 'Folosește fib(n-1) + fib(n-2).' },
    ],
    solution: 'def fib(n):\n    if n == 0:\n        return 0\n    if n == 1:\n        return 1\n    return fib(n - 1) + fib(n - 2)\n',
  },
  18: {
    hints: [
      { en: 'Use dx = x2-x1 and dy = y2-y1.', ro: 'Folosește dx = x2-x1 și dy = y2-y1.' },
      { en: 'Distance is sqrt(dx*dx + dy*dy).', ro: 'Distanța este sqrt(dx*dx + dy*dy).' },
    ],
    solution:
      'import math\n\ndef distance_2d(x1, y1, x2, y2):\n    dx = x2 - x1\n    dy = y2 - y1\n    return math.sqrt(dx * dx + dy * dy)\n',
  },
  19: {
    hints: [
      { en: 'Lowercase and remove spaces.', ro: 'Transformă în litere mici și scoate spațiile.' },
      { en: 'Compare cleaned text with its reverse.', ro: 'Compară textul curățat cu inversul lui.' },
    ],
    solution:
      "def is_palindrome(text):\n    cleaned = ''.join([ch for ch in text.lower() if ch != ' '])\n    return cleaned == cleaned[::-1]\n",
  },
  20: {
    hints: [
      { en: 'Use sorted(words, key=len).', ro: 'Folosește sorted(words, key=len).' },
      { en: 'Return the new list.', ro: 'Întoarce lista nouă.' },
    ],
    solution: 'def sort_by_length(words):\n    return sorted(words, key=len)\n',
  },
  21: {
    hints: [
      { en: 'Split into two names.', ro: 'Împarte în două nume.' },
      { en: 'Take first letters and join with dots.', ro: 'Ia primele litere și unește cu puncte.' },
    ],
    solution:
      "def initials(full_name):\n    parts = full_name.split()\n    return f'{parts[0][0]}.{parts[1][0]}.'\n",
  },
  22: {
    hints: [
      { en: 'Use a loop and an if inside.', ro: 'Folosește o buclă și un if în interior.' },
      { en: 'Append only even numbers.', ro: 'Adaugă doar numerele pare.' },
    ],
    solution:
      'def only_evens(nums):\n    out = []\n    for n in nums:\n        if n % 2 == 0:\n            out.append(n)\n    return out\n',
  },
  23: {
    hints: [
      { en: 'Store name as self.name in __init__.', ro: 'Salvează numele ca self.name în __init__.' },
      { en: 'Use f-string in speak().', ro: 'Folosește f-string în speak().' },
    ],
    solution:
      "class Pet:\n    def __init__(self, name):\n        self.name = name\n\n    def speak(self):\n        return f'Hi, I am {self.name}!'\n",
  },
  24: {
    hints: [
      { en: 'inc() should add 1 to self._n.', ro: 'inc() trebuie să adauge 1 la self._n.' },
      { en: 'value() should return self._n.', ro: 'value() trebuie să întoarcă self._n.' },
    ],
    solution:
      'class Counter:\n    def __init__(self):\n        self._n = 0\n\n    def inc(self):\n        self._n += 1\n\n    def value(self):\n        return self._n\n',
  },
  25: {
    hints: [
      { en: 'Only shift letters a-z. Keep spaces.', ro: 'Mută doar literele a-z. Păstrează spațiile.' },
      { en: "Use ord('a') as a base.", ro: "Folosește ord('a') ca bază." },
    ],
    solution:
      "def caesar_encrypt(text, shift):\n    out = ''\n    for ch in text:\n        if ch == ' ':\n            out += ' '\n        else:\n            i = ord(ch) - ord('a')\n            out += chr((i + shift) % 26 + ord('a'))\n    return out\n",
  },
  26: {
    hints: [
      { en: 'Decryption is shifting backwards.', ro: 'Decriptarea înseamnă mutare înapoi.' },
      { en: 'Use -shift in the same logic.', ro: 'Folosește -shift în aceeași logică.' },
    ],
    solution:
      "def caesar_decrypt(text, shift):\n    out = ''\n    for ch in text:\n        if ch == ' ':\n            out += ' '\n        else:\n            i = ord(ch) - ord('a')\n            out += chr((i - shift) % 26 + ord('a'))\n    return out\n",
  },
  27: {
    hints: [
      { en: 'First check draw: if player == computer.', ro: 'Întâi verifică egal: dacă player == computer.' },
      { en: 'Handle the 3 winning cases for player.', ro: 'Tratează cele 3 cazuri de câștig pentru player.' },
    ],
    solution:
      "def rps(player, computer):\n    if player == computer:\n        return 'draw'\n    if (player == 'rock' and computer == 'scissors') or (player == 'paper' and computer == 'rock') or (player == 'scissors' and computer == 'paper'):\n        return 'win'\n    return 'lose'\n",
  },
  28: {
    hints: [
      { en: "Check each row: if row == ['X','X','X']", ro: "Verifică fiecare rând: dacă rândul == ['X','X','X']" },
      { en: 'Return X or O if found.', ro: 'Întoarce X sau O dacă găsești.' },
    ],
    solution:
      "def winner_row(board):\n    for row in board:\n        if row == ['X','X','X']:\n            return 'X'\n        if row == ['O','O','O']:\n            return 'O'\n    return None\n",
  },
  29: {
    hints: [
      { en: 'Loop through positions.', ro: 'Parcurge pozițiile.' },
      { en: 'Add 1 point when answers[i] == key[i].', ro: 'Adaugă 1 punct când answers[i] == key[i].' },
    ],
    solution:
      'def grade(answers, key):\n    score = 0\n    for i in range(len(answers)):\n        if answers[i] == key[i]:\n            score += 1\n    return score\n',
  },
  30: {
    hints: [
      { en: 'Use message.lower() to compare easily.', ro: 'Folosește message.lower() ca să compari ușor.' },
      { en: "Check 'hello' first, then 'bye'.", ro: "Verifică 'hello' întâi, apoi 'bye'." },
    ],
    solution:
      "def reply(message):\n    m = message.lower()\n    if 'hello' in m:\n        return 'Hi!'\n    if 'bye' in m:\n        return 'Bye!'\n    return 'Tell me more.'\n",
  },
}
