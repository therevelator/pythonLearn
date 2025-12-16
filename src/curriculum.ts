export type LocalizedText = { en: string; ro: string }

export type CurriculumTest = {
  name: LocalizedText
  code: string
}

export type CurriculumChallenge = {
  prompt: LocalizedText
  starterCode: string
  tests: CurriculumTest[]
}

export type CurriculumDay = {
  day: number
  title: LocalizedText
  focus: LocalizedText
  lesson: LocalizedText
  challenge: CurriculumChallenge
}

export const curriculumDays: CurriculumDay[] = [
  {
    day: 1,
    title: { en: '👋 Hello, Python!', ro: '👋 Salut, Python!' },
    focus: { en: 'Storing info & showing it', ro: 'Păstrăm info și o arătăm' },
    lesson: {
      en: `Imagine you have a sticky note where you write your friend's name so you don't forget it. In Python, we do something similar!

A "variable" is like a labeled jar 🏺 in your kitchen. You put something inside (like cookies 🍪) and the label tells you what's in it.

Example:
  my_name = 'Ana'

Here, "my_name" is the label, and 'Ana' is what we put inside.

To show what's inside, we use print():
  print(my_name)

This displays: Ana

It's like opening the jar and showing everyone what's inside! 🎉`,
      ro: `Imaginează-ți că ai un bilețel pe care scrii numele prietenei tale ca să nu-l uiți. În Python, facem ceva similar!

O "variabilă" este ca un borcan etichetat 🏺 din bucătărie. Pui ceva înăuntru (de exemplu, biscuiți 🍪) și eticheta îți spune ce e în el.

Exemplu:
  my_name = 'Ana'

Aici, "my_name" este eticheta, iar 'Ana' este ce am pus înăuntru.

Ca să arăți ce e înăuntru, folosești print():
  print(my_name)

Asta afișează: Ana

E ca și cum ai deschide borcanul și le-ai arăta tuturor ce e înăuntru! 🎉`,
    },
    challenge: {
      prompt: {
        en: `🎯 Your mission: Create a jar (variable) called "message" and put the text 'Hello, Python!' inside it. Then show everyone what's inside using print()!`,
        ro: `🎯 Misiunea ta: Creează un borcan (variabilă) numit "message" și pune textul 'Hello, Python!' înăuntru. Apoi arată tuturor ce e înăuntru folosind print()!`,
      },
      starterCode: "# Day 1 - Your first Python program! 🐍\n# Put your message in the jar and show it\n\nmessage = ''\nprint(message)\n",
      tests: [
        {
          name: { en: '✓ The message is correct', ro: '✓ Mesajul este corect' },
          code: "assert message == 'Hello, Python!'",
        },
      ],
    },
  },
  {
    day: 2,
    title: { en: '🔢 Python the Calculator', ro: '🔢 Python Calculatorul' },
    focus: { en: 'Doing math with numbers', ro: 'Calculăm cu numere' },
    lesson: {
      en: `Python is like a super-smart calculator that never makes mistakes!

Think about sharing candies with friends:
• You have 7 candies 🍬
• Your friend gives you 5 more 🍬🍬🍬🍬🍬
• Now you have... let Python figure it out!

Here's how Python does math:
  + means add (putting candies together)
  - means take away (eating some)
  * means multiply (3 bags × 4 candies each)
  / means divide (sharing equally)

Example:
  candies = 7 + 5
  print(candies)  # Shows: 12

You can save the answer in a variable, like writing it on paper! 📝`,
      ro: `Python este ca un calculator super-deștept care nu greșește niciodată!

Gândește-te când împarți bomboane cu prietenii:
• Ai 7 bomboane 🍬
• Prietena ta îți dă încă 5 🍬🍬🍬🍬🍬
• Acum ai... lasă Python să calculeze!

Așa face Python matematică:
  + înseamnă adună (pui bomboanele împreună)
  - înseamnă scade (mănânci din ele)
  * înseamnă înmulțește (3 pungi × 4 bomboane)
  / înseamnă împarte (împarți în mod egal)

Exemplu:
  bomboane = 7 + 5
  print(bomboane)  # Arată: 12

Poți salva rezultatul într-o variabilă, ca pe hârtie! 📝`,
    },
    challenge: {
      prompt: {
        en: `🎯 Your mission: You have 7 stickers and your friend gives you 5 more. Create a variable called "total" that stores how many stickers you have now, then show the answer!`,
        ro: `🎯 Misiunea ta: Ai 7 abțibilduri și prietena ta îți dă încă 5. Creează o variabilă numită "total" care să păstreze câte ai acum, apoi arată răspunsul!`,
      },
      starterCode: "# Day 2 - Let's do some math! 🧮\n\ntotal = 0\nprint(total)\n",
      tests: [
        { name: { en: '✓ Total is 12', ro: '✓ Total este 12' }, code: 'assert total == 12' },
      ],
    },
  },
  {
    day: 3,
    title: { en: '💬 Making Messages', ro: '💬 Creăm Mesaje' },
    focus: { en: 'Combining text together', ro: 'Combinăm texte' },
    lesson: {
      en: `Imagine you're making a birthday card 🎂 and want to write "Happy Birthday, Ana!" but the name could be anyone!

In Python, we can make flexible messages using an "f-string" (f = format, like formatting a letter).

Here's the magic:
  name = 'Ana'
  card = f'Happy Birthday, {name}!'
  print(card)

This shows: Happy Birthday, Ana!

The {name} part is like a blank space that gets filled in automatically. It's like birthday cards with a blank line where you write the name!

Change name to 'Mara' and the message changes too - no need to rewrite! ✨`,
      ro: `Imaginează-ți că faci o felicitare de ziua de naștere 🎂 și vrei să scrii "La mulți ani, Ana!" dar numele ar putea fi oricine!

În Python, putem face mesaje flexibile folosind un "f-string" (f = format, ca și cum ai formata o scrisoare).

Iată magia:
  name = 'Ana'
  card = f'La mulți ani, {name}!'
  print(card)

Arată: La mulți ani, Ana!

Partea {name} e ca un spațiu gol care se completează automat. E ca felicitările cu o linie goală unde scrii numele!

Schimbă name în 'Mara' și mesajul se schimbă și el - fără să rescrii! ✨`,
    },
    challenge: {
      prompt: {
        en: `🎯 Your mission: Create a greeting card! Set name to 'Mara', then make a variable called "greeting" that says 'Hello, Mara!' using an f-string. Show your card!`,
        ro: `🎯 Misiunea ta: Creează o felicitare! Setează name la 'Mara', apoi fă o variabilă numită "greeting" care să spună 'Hello, Mara!' folosind un f-string. Arată felicitarea!`,
      },
      starterCode: "# Day 3 - Make a greeting card! 💌\n\nname = ''\ngreeting = ''\nprint(greeting)\n",
      tests: [
        {
          name: { en: '✓ Greeting is correct', ro: '✓ Felicitarea este corectă' },
          code: "assert greeting == 'Hello, Mara!'",
        },
      ],
    },
  },
  {
    day: 4,
    title: { en: '🚦 Making Decisions', ro: '🚦 Luăm Decizii' },
    focus: { en: 'Teaching Python to choose', ro: 'Învățăm Python să aleagă' },
    lesson: {
      en: `Every day you make decisions! 🤔

"If it's raining, I'll take my umbrella. Otherwise, I'll wear sunglasses."

Python can make decisions too using "if" and "else":

  weather = 'rainy'
  
  if weather == 'rainy':
      print('Take umbrella! ☔')
  else:
      print('Wear sunglasses! 😎')

The == symbol asks "are these the same?" (like comparing two toys).

Python checks if something is true or false, then picks what to do. It's like a smart robot following your rules!

📝 Important: The spaces before print() matter! They tell Python what belongs inside the "if" box.`,
      ro: `În fiecare zi iei decizii! 🤔

"Dacă plouă, iau umbrela. Altfel, port ochelari de soare."

Python poate lua decizii și el folosind "if" (dacă) și "else" (altfel):

  weather = 'rainy'
  
  if weather == 'rainy':
      print('Ia umbrela! ☔')
  else:
      print('Poartă ochelari! 😎')

Simbolul == întreabă "sunt la fel?" (ca și cum ai compara două jucării).

Python verifică dacă ceva e adevărat sau fals, apoi alege ce să facă. E ca un robot deștept!

📝 Important: Spațiile dinainte de print() contează! Ele îi spun lui Python ce aparține în "cutia" if.`,
    },
    challenge: {
      prompt: {
        en: `🎯 Your mission: Check if a number is even (can be split into 2 equal groups, like 2, 4, 6...). Write is_even(n) that returns True for even numbers and False for odd ones!

Hint: A number is even if n % 2 == 0 (no remainder when dividing by 2)!`,
        ro: `🎯 Misiunea ta: Verifică dacă un număr este par (poate fi împărțit în 2 grupe egale, ca 2, 4, 6...). Scrie is_even(n) care întoarce True pentru pare și False pentru impare!

Indiciu: Un număr e par dacă n % 2 == 0 (fără rest la împărțirea la 2)!`,
      },
      starterCode: "# Day 4 - Even or odd? 🎲\n\ndef is_even(n):\n    # Check if n can be split into 2 equal groups\n    return False\n",
      tests: [
        { name: { en: '✓ 2 is even (like 2 socks = 1 pair)', ro: '✓ 2 este par (ca 2 șosete = 1 pereche)' }, code: 'assert is_even(2) is True' },
        { name: { en: '✓ 3 is odd (3 socks, one is lonely!)', ro: '✓ 3 este impar (3 șosete, una e singură!)' }, code: 'assert is_even(3) is False' },
      ],
    },
  },
  {
    day: 5,
    title: { en: '🎒 The Magic Backpack', ro: '🎒 Rucsacul Magic' },
    focus: { en: 'Keeping many things together', ro: 'Păstrăm mai multe lucruri împreună' },
    lesson: {
      en: `Your backpack 🎒 can hold many things at once: books, pencils, snacks, toys...

In Python, a "list" is like a backpack that holds multiple items:

  backpack = ['book', 'pencil', 'apple', 'toy']

You can:
• Count items: len(backpack) → 4
• Get first item: backpack[0] → 'book' (computers count from 0!)
• Add something: backpack.append('water')

Lists are useful for collections like:
• A playlist of songs 🎵
• Names of friends 👫
• Your favorite numbers 🔢

The [ ] brackets are like the backpack's zipper - everything inside belongs together!`,
      ro: `Rucsacul tău 🎒 poate ține multe lucruri odată: cărți, creioane, gustări, jucării...

În Python, o "listă" este ca un rucsac care ține mai multe obiecte:

  rucsac = ['carte', 'creion', 'măr', 'jucărie']

Poți:
• Număra obiectele: len(rucsac) → 4
• Lua primul: rucsac[0] → 'carte' (calculatoarele numără de la 0!)
• Adăuga ceva: rucsac.append('apă')

Listele sunt utile pentru colecții ca:
• O listă de melodii 🎵
• Numele prietenilor 👫
• Numerele tale preferate 🔢

Parantezele [ ] sunt ca fermoarul rucsacului - tot ce e înăuntru aparține împreună!`,
    },
    challenge: {
      prompt: {
        en: `🎯 Your mission: Create a helper that adds up all numbers in a backpack (list). Write sum_list(nums) that goes through each number and adds them together!

Hint: Use a "for" loop: for num in nums: total = total + num`,
        ro: `🎯 Misiunea ta: Creează un ajutor care adună toate numerele dintr-un rucsac (listă). Scrie sum_list(nums) care trece prin fiecare număr și le adună!

Indiciu: Folosește o buclă "for": for num in nums: total = total + num`,
      },
      starterCode: "# Day 5 - Add up the backpack! 🎒\n\ndef sum_list(nums):\n    total = 0\n    # Go through each number and add it\n    \n    return total\n",
      tests: [
        { name: { en: '✓ [1,2,3] adds up to 6', ro: '✓ [1,2,3] dă suma 6' }, code: 'assert sum_list([1,2,3]) == 6' },
        { name: { en: '✓ Empty backpack = 0', ro: '✓ Rucsac gol = 0' }, code: 'assert sum_list([]) == 0' },
      ],
    },
  },
  {
    day: 6,
    title: { en: '🔄 Repeat After Me', ro: '🔄 Repetă După Mine' },
    focus: { en: 'Doing something many times', ro: 'Facem ceva de mai multe ori' },
    lesson: {
      en: `Imagine counting red cars on a road trip 🚗

You look at each car, one by one, and if it's red, you add 1. This "one by one" action is called a "loop"!

In Python, a "for loop" goes through items one at a time:

  colors = ['red', 'blue', 'red']
  red_count = 0
  
  for color in colors:
      if color == 'red':
          red_count = red_count + 1
  
  print(red_count)  # Shows: 2

It's like a robot helper that:
1. Picks up the first item
2. Does something with it
3. Picks up the next item
4. Repeats until done!

The loop goes through EVERY item automatically. No need to say "check item 1, check item 2..." ✨`,
      ro: `Imaginează-ți că numeri mașinile roșii într-o călătorie 🚗

Te uiți la fiecare mașină, una câte una, și dacă e roșie, adaugi 1. Această acțiune "una câte una" se numește "buclă"!

În Python, o "buclă for" trece prin obiecte unul câte unul:

  culori = ['roșu', 'albastru', 'roșu']
  numar_rosu = 0
  
  for culoare in culori:
      if culoare == 'roșu':
          numar_rosu = numar_rosu + 1
  
  print(numar_rosu)  # Arată: 2

E ca un robot ajutor care:
1. Ia primul obiect
2. Face ceva cu el
3. Ia următorul
4. Repetă până termină!

Bucla trece prin FIECARE obiect automat. Nu trebuie să spui "verifică 1, verifică 2..." ✨`,
    },
    challenge: {
      prompt: {
        en: `🎯 Your mission: Count the vowels (a, e, i, o, u) in a word! Write count_vowels(s) that works with both small and BIG letters.

Hint: Use s.lower() to make all letters small first!`,
        ro: `🎯 Misiunea ta: Numără vocalele (a, e, i, o, u) dintr-un cuvânt! Scrie count_vowels(s) care funcționează și cu litere mici și MARI.

Indiciu: Folosește s.lower() ca să faci toate literele mici!`,
      },
      starterCode: "# Day 6 - Count the vowels! 🗣️\n\ndef count_vowels(s):\n    # Count a, e, i, o, u in the word\n    return 0\n",
      tests: [
        { name: { en: '✓ "banana" has 3 vowels', ro: '✓ "banana" are 3 vocale' }, code: "assert count_vowels('banana') == 3" },
        { name: { en: '✓ "AEIOU" counts too (5)', ro: '✓ "AEIOU" se numără (5)' }, code: "assert count_vowels('AEIOU') == 5" },
      ],
    },
  },
  {
    day: 7,
    title: { en: '🗂️ The Label Maker', ro: '🗂️ Aparatul de Etichete' },
    focus: { en: 'Connecting names to info', ro: 'Conectăm nume la informații' },
    lesson: {
      en: `Think of a contact list in your phone 📱

Each person's name is connected to their phone number:
  Ana → 0712345678
  Mara → 0787654321

In Python, we call this a "dictionary" (like a real dictionary connects words to meanings!):

  phone_book = {
      'Ana': '0712345678',
      'Mara': '0787654321'
  }

To find Ana's number:
  print(phone_book['Ana'])  # Shows: 0712345678

The name is the "key" (like a label) and the number is the "value" (what you're looking for).

It's like organizing labels in a drawer - each label tells you exactly what's inside! 🏷️`,
      ro: `Gândește-te la lista de contacte din telefon 📱

Numele fiecărei persoane este conectat la numărul ei:
  Ana → 0712345678
  Mara → 0787654321

În Python, numim asta "dicționar" (ca un dicționar adevărat care conectează cuvinte la înțelesuri!):

  agenda = {
      'Ana': '0712345678',
      'Mara': '0787654321'
  }

Ca să găsești numărul Anei:
  print(agenda['Ana'])  # Arată: 0712345678

Numele este "cheia" (ca o etichetă) și numărul este "valoarea" (ce cauți).

E ca etichetele de organizare dintr-un sertar - fiecare etichetă îți spune ce e înăuntru! 🏷️`,
    },
    challenge: {
      prompt: {
        en: `🎯 Your mission: Create a word counter! Write word_count(sentence) that counts how many times each word appears. Like: "cat dog cat" → cat=2, dog=1

Hint: Use sentence.split() to break the sentence into words!`,
        ro: `🎯 Misiunea ta: Creează un numărător de cuvinte! Scrie word_count(sentence) care numără de câte ori apare fiecare cuvânt. Ca: "cat dog cat" → cat=2, dog=1

Indiciu: Folosește sentence.split() ca să spargi propoziția în cuvinte!`,
      },
      starterCode: "# Day 7 - Count the words! 📊\n\ndef word_count(sentence):\n    counts = {}\n    # Count how many times each word appears\n    \n    return counts\n",
      tests: [
        {
          name: { en: '✓ Counts words correctly', ro: '✓ Numără cuvintele corect' },
          code: "assert word_count('hi hi bye') == {'hi': 2, 'bye': 1}",
        },
      ],
    },
  },
  {
    day: 8,
    title: { en: '📝 Recipe Cards', ro: '📝 Fișe cu Rețete' },
    focus: { en: 'Creating reusable instructions', ro: 'Creăm instrucțiuni reutilizabile' },
    lesson: {
      en: `A recipe card tells you how to make something 🍰

"To make lemonade: Take lemons, add water, add sugar, mix!"

You can use the same recipe again and again, just changing ingredients.

In Python, a "function" is like a recipe card:

  def make_greeting(name):
      message = f'Hello, {name}!'
      return message

  print(make_greeting('Ana'))   # Hello, Ana!
  print(make_greeting('Mara'))  # Hello, Mara!

The "def" word means "here's my recipe"
The "return" word means "here's what you get at the end"

Same recipe, different results depending on what you put in! 🎁`,
      ro: `O fișă cu rețetă îți spune cum să faci ceva 🍰

"Ca să faci limonadă: Ia lămâi, adaugă apă, adaugă zahăr, amestecă!"

Poți folosi aceeași rețetă iar și iar, schimbând doar ingredientele.

În Python, o "funcție" este ca o fișă cu rețetă:

  def fa_salut(name):
      mesaj = f'Salut, {name}!'
      return mesaj

  print(fa_salut('Ana'))   # Salut, Ana!
  print(fa_salut('Mara'))  # Salut, Mara!

Cuvântul "def" înseamnă "iată rețeta mea"
Cuvântul "return" înseamnă "iată ce primești la final"

Aceeași rețetă, rezultate diferite în funcție de ce pui! 🎁`,
    },
    challenge: {
      prompt: {
        en: `🎯 Your mission: Create a repeat recipe! Write repeat(text, times) that repeats a word and connects them with dashes. Like an echo: repeat("ha", 3) → "ha-ha-ha"

Hint: You can make a list like [text] * times, then use '-'.join() to connect them!`,
        ro: `🎯 Misiunea ta: Creează o rețetă de repetiție! Scrie repeat(text, times) care repetă un cuvânt și le conectează cu linițe. Ca un ecou: repeat("ha", 3) → "ha-ha-ha"

Indiciu: Poți face o listă ca [text] * times, apoi folosești '-'.join() ca să le conectezi!`,
      },
      starterCode: "# Day 8 - Make an echo! 🔊\n\ndef repeat(text, times):\n    # Repeat the text and connect with dashes\n    return ''\n",
      tests: [
        { name: { en: '✓ "ha" × 3 = "ha-ha-ha"', ro: '✓ "ha" × 3 = "ha-ha-ha"' }, code: "assert repeat('ha', 3) == 'ha-ha-ha'" },
        { name: { en: '✓ "yo" × 1 = "yo"', ro: '✓ "yo" × 1 = "yo"' }, code: "assert repeat('yo', 1) == 'yo'" },
      ],
    },
  },
  {
    day: 9,
    title: { en: '🛡️ Expect the Unexpected', ro: '🛡️ Așteaptă-te la Neașteptat' },
    focus: { en: 'Handling mistakes gracefully', ro: 'Gestionăm greșelile cu grație' },
    lesson: {
      en: `Sometimes things go wrong! 🙈

Imagine sharing 10 cookies among 0 friends... that's impossible! (You can't divide by zero)

In Python, we can prepare for problems using "try" and "except" - like having a backup plan:

  try:
      result = 10 / 0  # This will fail!
  except:
      result = None    # Backup plan

It's like saying:
"Try to do this risky thing. If something goes wrong, don't panic - just do the backup plan instead!"

This keeps your program running even when weird things happen. Safety first! 🧑‍🚒`,
      ro: `Uneori lucrurile merg prost! 🙈

Imaginează-ți să împarți 10 prăjituri la 0 prieteni... e imposibil! (Nu poți împărți la zero)

În Python, ne putem pregăti pentru probleme folosind "try" și "except" - ca un plan de rezervă:

  try:
      rezultat = 10 / 0  # Asta va eșua!
  except:
      rezultat = None    # Plan de rezervă

E ca și cum ai spune:
"Încearcă lucrul ăsta riscant. Dacă ceva merge prost, nu intra în panică - fă planul de rezervă!"

Asta face programul tău să funcționeze chiar când se întâmplă lucruri ciudate. Siguranța mai întâi! 🧑‍🚒`,
    },
    challenge: {
      prompt: {
        en: `🎯 Your mission: Create a safe calculator! Write safe_divide(a, b) that divides a by b. But if b is 0 (impossible!), return None instead of crashing.`,
        ro: `🎯 Misiunea ta: Creează un calculator sigur! Scrie safe_divide(a, b) care împarte a la b. Dar dacă b este 0 (imposibil!), întoarce None în loc să se strice.`,
      },
      starterCode: "# Day 9 - Safe calculator! 🛡️\n\ndef safe_divide(a, b):\n    # Divide a by b, but handle b=0 safely!\n    return None\n",
      tests: [
        { name: { en: '✓ 10 ÷ 2 = 5', ro: '✓ 10 ÷ 2 = 5' }, code: 'assert safe_divide(10, 2) == 5' },
        { name: { en: '✓ 10 ÷ 0 = None (impossible!)', ro: '✓ 10 ÷ 0 = None (imposibil!)' }, code: 'assert safe_divide(10, 0) is None' },
      ],
    },
  },
  {
    day: 10,
    title: { en: '🔁 Keep Going!', ro: '🔁 Continuă!' },
    focus: { en: 'Repeating until done', ro: 'Repetăm până terminăm' },
    lesson: {
      en: `A "while loop" keeps going as long as something is true - like bouncing a ball until you're tired! 🏀

  bounces = 0
  
  while bounces < 3:
      print('Bounce!')
      bounces = bounces + 1
  
  print('Done!')

This shows: Bounce! Bounce! Bounce! Done!

⚠️ Be careful: If you forget to change the condition, it goes forever (like a song on repeat that never stops!)

The while loop asks: "Is this still true? Yes? Keep going! No? Stop!"`,
      ro: `O "buclă while" continuă atâta timp cât ceva este adevărat - ca și cum ai dribla o minge până obosești! 🏀

  dribluri = 0
  
  while dribluri < 3:
      print('Driblu!')
      dribluri = dribluri + 1
  
  print('Gata!')

Arată: Driblu! Driblu! Driblu! Gata!

⚠️ Fii atent: Dacă uiți să schimbi condiția, continuă la infinit (ca o melodie pe repeat care nu se oprește!)

Bucla while întreabă: "E încă adevărat? Da? Continuă! Nu? Stop!"`,
    },
    challenge: {
      prompt: {
        en: `🎯 Your mission: Calculate factorial! factorial(5) means 5 × 4 × 3 × 2 × 1 = 120. It's like: "How many ways can 5 friends stand in a line?"

Write factorial(n) using a while loop. Remember: factorial(0) = 1!`,
        ro: `🎯 Misiunea ta: Calculează factorial! factorial(5) înseamnă 5 × 4 × 3 × 2 × 1 = 120. E ca: "În câte feluri pot sta 5 prieteni la rând?"

Scrie factorial(n) folosind o buclă while. Ține minte: factorial(0) = 1!`,
      },
      starterCode: "# Day 10 - Factorial fun! 🎰\n\ndef factorial(n):\n    result = 1\n    # Multiply: n × (n-1) × ... × 1\n    \n    return result\n",
      tests: [
        { name: { en: '✓ factorial(0) = 1', ro: '✓ factorial(0) = 1' }, code: 'assert factorial(0) == 1' },
        { name: { en: '✓ factorial(5) = 120', ro: '✓ factorial(5) = 120' }, code: 'assert factorial(5) == 120' },
      ],
    },
  },
  {
    day: 11,
    title: { en: '⚡ Quick Lists', ro: '⚡ Liste Rapide' },
    focus: { en: 'Building lists in one line', ro: 'Construim liste pe o linie' },
    lesson: {
      en: `Imagine you want all your toys doubled (magic copying machine! 🪄):

The long way:
  toys = [1, 2, 3]
  doubled = []
  for toy in toys:
      doubled.append(toy * 2)

The quick way (list comprehension):
  doubled = [toy * 2 for toy in toys]

Both give you: [2, 4, 6]

It's like saying "Give me [something for each thing]" all in one breath! Think of it as a factory line: items go in → magic → new items out! 🏭`,
      ro: `Imaginează-ți că vrei toate jucăriile dublate (mașină magică de copiat! 🪄):

Modul lung:
  jucarii = [1, 2, 3]
  dublate = []
  for jucarie in jucarii:
      dublate.append(jucarie * 2)

Modul rapid (list comprehension):
  dublate = [jucarie * 2 for jucarie in jucarii]

Ambele îți dau: [2, 4, 6]

E ca și cum ai spune "Dă-mi [ceva pentru fiecare lucru]" dintr-o respirație! Gândește-te la o linie de asamblare: obiecte intră → magie → ies obiecte noi! 🏭`,
    },
    challenge: {
      prompt: {
        en: `🎯 Your mission: Create a square machine! Write squares(n) that returns [1², 2², ... n²]. squares(3) → [1, 4, 9]

Hint: Use [x*x for x in range(1, n+1)]`,
        ro: `🎯 Misiunea ta: Creează o mașină de pătrate! Scrie squares(n) care întoarce [1², 2², ... n²]. squares(3) → [1, 4, 9]

Indiciu: Folosește [x*x for x in range(1, n+1)]`,
      },
      starterCode: "# Day 11 - Square machine! ⬛\n\ndef squares(n):\n    # Return [1², 2², ... n²]\n    return []\n",
      tests: [
        { name: { en: '✓ squares(3) = [1, 4, 9]', ro: '✓ squares(3) = [1, 4, 9]' }, code: 'assert squares(3) == [1,4,9]' },
      ],
    },
  },
  {
    day: 12,
    title: { en: '✂️ Text Surgery', ro: '✂️ Chirurgie pe Text' },
    focus: { en: 'Cutting and flipping text', ro: 'Tăiem și întoarcem textul' },
    lesson: {
      en: `Text in Python is like a train of letters 🚂 - each letter is a car with a number:

  word = "HELLO"
  #        01234

Get specific letters:
  word[0]  → 'H' (first letter)
  word[-1] → 'O' (last letter - count backwards!)

Cut a piece (slicing):
  word[1:4] → 'ELL' (from position 1 to 3)

Flip it backwards:
  word[::-1] → 'OLLEH' (like reading in a mirror! 🪞)

The [::-1] is magic for "start at end, go backwards". Like walking backwards through the train!`,
      ro: `Textul în Python este ca un tren de litere 🚂 - fiecare literă e un vagon cu un număr:

  cuvant = "SALUT"
  #         01234

Ia litere specifice:
  cuvant[0]  → 'S' (prima literă)
  cuvant[-1] → 'T' (ultima literă - numărăm înapoi!)

Taie o bucată (slicing):
  cuvant[1:4] → 'ALU' (de la poziția 1 la 3)

Întoarce-l invers:
  cuvant[::-1] → 'TULAS' (ca în oglindă! 🪞)

[::-1] e magic pentru "începe de la final, mergi înapoi". Ca și cum ai merge înapoi prin tren!`,
    },
    challenge: {
      prompt: {
        en: `🎯 Your mission: Create a mirror! Write reverse_string(s) that flips text backwards. Like writing your name and reading it in a mirror!

Hint: Use the [::-1] magic!`,
        ro: `🎯 Misiunea ta: Creează o oglindă! Scrie reverse_string(s) care întoarce textul invers. Ca și cum ți-ai scrie numele și l-ai citi în oglindă!

Indiciu: Folosește magia [::-1]!`,
      },
      starterCode: "# Day 12 - Mirror text! 🪞\n\ndef reverse_string(s):\n    # Flip the text backwards\n    return s\n",
      tests: [
        { name: { en: '✓ "abc" becomes "cba"', ro: '✓ "abc" devine "cba"' }, code: "assert reverse_string('abc') == 'cba'" },
      ],
    },
  },
  {
    day: 13,
    title: { en: '🦄 No Duplicates', ro: '🦄 Fără Duplicate' },
    focus: { en: 'Keeping only unique items', ro: 'Păstrăm doar obiectele unice' },
    lesson: {
      en: `A "set" is like a club where everyone must be unique - no twins allowed! 👯

  stickers = ['star', 'heart', 'star', 'moon', 'heart']
  unique = set(stickers)
  # {'star', 'heart', 'moon'} - only 3 unique ones!

Sets automatically remove duplicates. It's like asking "Which stickers do I have?" not "How many of each?"

To get a sorted list from a set:
  sorted_unique = sorted(unique)
  # ['heart', 'moon', 'star'] - alphabetical order!

Sets are great for answering: "What different things do I have?" 🎨`,
      ro: `Un "set" este ca un club unde toți trebuie să fie unici - fără gemeni! 👯

  stickere = ['stea', 'inimă', 'stea', 'lună', 'inimă']
  unice = set(stickere)
  # {'stea', 'inimă', 'lună'} - doar 3 unice!

Set-urile elimină automat duplicatele. E ca și cum ai întreba "Ce stickere am?" nu "Câte din fiecare?"

Ca să obții o listă sortată dintr-un set:
  sortate_unice = sorted(unice)
  # ['inimă', 'lună', 'stea'] - ordine alfabetică!

Set-urile sunt grozave pentru a răspunde: "Ce lucruri diferite am?" 🎨`,
    },
    challenge: {
      prompt: {
        en: `🎯 Your mission: Create a uniqueness filter! Write unique_items(items) that returns only the unique items, sorted in order.

Hint: Convert to set(), then sorted()!`,
        ro: `🎯 Misiunea ta: Creează un filtru de unicitate! Scrie unique_items(items) care întoarce doar obiectele unice, sortate în ordine.

Indiciu: Transformă în set(), apoi sorted()!`,
      },
      starterCode: "# Day 13 - Find the unique ones! 🦄\n\ndef unique_items(items):\n    # Return sorted unique items\n    return []\n",
      tests: [
        { name: { en: '✓ [3,1,1,2] → [1,2,3]', ro: '✓ [3,1,1,2] → [1,2,3]' }, code: 'assert unique_items([3,1,1,2]) == [1,2,3]' },
      ],
    },
  },
  {
    day: 14,
    title: { en: 'Two Answers', ro: 'Două răspunsuri' },
    focus: { en: 'Tuples and unpacking', ro: 'Tupluri și despachetare' },
    lesson: {
      en:
        "A tuple is like a list you usually don’t change:\nresult = (min_value, max_value)\n\nYou can unpack:\na, b = result",
      ro:
        "Un tuplu este ca o listă pe care, de obicei, nu o modifici:\nresult = (min_value, max_value)\n\nPoți despacheta:\na, b = result",
    },
    challenge: {
      prompt: {
        en: 'Mission: write min_max(nums) that returns (min_value, max_value).',
        ro: 'Misiune: scrie min_max(nums) care întoarce (minim, maxim).',
      },
      starterCode: "# Day 14\n\ndef min_max(nums):\n    # TODO\n    return (0, 0)\n",
      tests: [
        { name: { en: 'min/max', ro: 'min/max' }, code: 'assert min_max([5,1,9]) == (1,9)' },
      ],
    },
  },
  {
    day: 15,
    title: { en: 'Grid Builder', ro: 'Constructor de grile' },
    focus: { en: 'Nested loops', ro: 'Bucle imbricate' },
    lesson: {
      en:
        "A nested loop is a loop inside a loop.\nIt’s useful for grids.\n\nExample: building a table with rows and columns.",
      ro:
        "O buclă imbricată este o buclă în interiorul altei bucle.\nEste utilă pentru grile.\n\nExemplu: construirea unui tabel cu rânduri și coloane.",
    },
    challenge: {
      prompt: {
        en: 'Mission: write make_grid(rows, cols) that returns a list of lists filled with 0.',
        ro: 'Misiune: scrie make_grid(rows, cols) care întoarce o listă de liste plină cu 0.',
      },
      starterCode: "# Day 15\n\ndef make_grid(rows, cols):\n    # TODO\n    return []\n",
      tests: [
        {
          name: { en: '2x3 grid', ro: 'grilă 2x3' },
          code: 'assert make_grid(2,3) == [[0,0,0],[0,0,0]]',
        },
      ],
    },
  },
  {
    day: 16,
    title: { en: 'Recursion Hello', ro: 'Salut, recursivitate' },
    focus: { en: 'Recursion basics', ro: 'Bazele recursivității' },
    lesson: {
      en:
        "Recursion means a function calls itself.\nIt needs:\n- a base case (when to stop)\n- a step case (how to move closer)\n\nWe’ll keep it simple.",
      ro:
        "Recursivitatea înseamnă că o funcție se apelează pe ea însăși.\nAre nevoie de:\n- un caz de bază (când se oprește)\n- un pas (cum se apropie de bază)\n\nO ținem simplu.",
    },
    challenge: {
      prompt: {
        en: 'Mission: write sum_to(n) that returns 1 + 2 + ... + n using recursion. sum_to(1)=1.',
        ro: 'Misiune: scrie sum_to(n) care întoarce 1 + 2 + ... + n folosind recursivitate. sum_to(1)=1.',
      },
      starterCode: "# Day 16\n\ndef sum_to(n):\n    # TODO\n    return 0\n",
      tests: [
        { name: { en: 'sum_to 1', ro: 'sum_to 1' }, code: 'assert sum_to(1) == 1' },
        { name: { en: 'sum_to 5', ro: 'sum_to 5' }, code: 'assert sum_to(5) == 15' },
      ],
    },
  },
  {
    day: 17,
    title: { en: 'Fibonacci Trail', ro: 'Traseul Fibonacci' },
    focus: { en: 'Recursion + memo idea', ro: 'Recursivitate + idee de memo' },
    lesson: {
      en:
        "Fibonacci sequence: 0, 1, 1, 2, 3, 5...\nWe’ll write a simple version:\n- fib(0)=0\n- fib(1)=1\n- fib(n)=fib(n-1)+fib(n-2)",
      ro:
        "Șirul Fibonacci: 0, 1, 1, 2, 3, 5...\nScriem o versiune simplă:\n- fib(0)=0\n- fib(1)=1\n- fib(n)=fib(n-1)+fib(n-2)",
    },
    challenge: {
      prompt: {
        en: 'Mission: write fib(n) using recursion (small n only).',
        ro: 'Misiune: scrie fib(n) folosind recursivitate (doar n mic).',
      },
      starterCode: "# Day 17\n\ndef fib(n):\n    # TODO\n    return 0\n",
      tests: [
        { name: { en: 'fib 0', ro: 'fib 0' }, code: 'assert fib(0) == 0' },
        { name: { en: 'fib 7', ro: 'fib 7' }, code: 'assert fib(7) == 13' },
      ],
    },
  },
  {
    day: 18,
    title: { en: 'Math Tools', ro: 'Unelte matematice' },
    focus: { en: 'Using modules (math)', ro: 'Folosirea modulelor (math)' },
    lesson: {
      en:
        "Python has built-in modules.\n\nExample:\nimport math\nmath.sqrt(9) -> 3.0\n\nA module is like a toolbox.",
      ro:
        "Python are module incluse.\n\nExemplu:\nimport math\nmath.sqrt(9) -> 3.0\n\nUn modul este ca o trusă de unelte.",
    },
    challenge: {
      prompt: {
        en: 'Mission: write distance_2d(x1, y1, x2, y2) using math.sqrt.',
        ro: 'Misiune: scrie distance_2d(x1, y1, x2, y2) folosind math.sqrt.',
      },
      starterCode: "# Day 18\n\nimport math\n\ndef distance_2d(x1, y1, x2, y2):\n    # TODO\n    return 0.0\n",
      tests: [
        {
          name: { en: '3-4-5 triangle', ro: 'triunghi 3-4-5' },
          code: 'assert distance_2d(0,0,3,4) == 5.0',
        },
      ],
    },
  },
  {
    day: 19,
    title: { en: 'Palindrome Detective', ro: 'Detectivul palindroamelor' },
    focus: { en: 'String cleaning', ro: 'Curățare text' },
    lesson: {
      en:
        "A palindrome reads the same forwards/backwards.\nWe often want to ignore spaces and case.\n\nExample: 'Race car' -> racecar.",
      ro:
        "Un palindrom se citește la fel înainte/înapoi.\nDe obicei ignorăm spațiile și literele mari/mici.\n\nExemplu: 'Race car' -> racecar.",
    },
    challenge: {
      prompt: {
        en: 'Mission: write is_palindrome(text) that ignores spaces and case.',
        ro: 'Misiune: scrie is_palindrome(text) care ignoră spațiile și literele mari/mici.',
      },
      starterCode: "# Day 19\n\ndef is_palindrome(text):\n    # TODO\n    return False\n",
      tests: [
        { name: { en: 'Race car', ro: 'Race car' }, code: "assert is_palindrome('Race car') is True" },
        { name: { en: 'banana', ro: 'banana' }, code: "assert is_palindrome('banana') is False" },
      ],
    },
  },
  {
    day: 20,
    title: { en: 'Sorting Spells', ro: 'Vrăji de sortare' },
    focus: { en: 'sorted() and key=', ro: 'sorted() și key=' },
    lesson: {
      en:
        "sorted(list) returns a new sorted list.\n\nYou can sort by a custom rule using key=.\nExample: sorted(words, key=len)",
      ro:
        "sorted(list) întoarce o listă nouă sortată.\n\nPoți sorta după o regulă folosind key=.\nExemplu: sorted(words, key=len)",
    },
    challenge: {
      prompt: {
        en: 'Mission: write sort_by_length(words) that sorts words from shortest to longest.',
        ro: 'Misiune: scrie sort_by_length(words) care sortează cuvintele de la cel mai scurt la cel mai lung.',
      },
      starterCode: "# Day 20\n\ndef sort_by_length(words):\n    # TODO\n    return []\n",
      tests: [
        {
          name: { en: 'sort by length', ro: 'sortare după lungime' },
          code: "assert sort_by_length(['bbb','a','cc']) == ['a','cc','bbb']",
        },
      ],
    },
  },
  {
    day: 21,
    title: { en: 'String Builder', ro: 'Constructor de text' },
    focus: { en: 'join()', ro: 'join()' },
    lesson: {
      en:
        "join() glues strings together:\n'-'.join(['a','b','c']) -> 'a-b-c'\n\nThis is great for building text from a list.",
      ro:
        "join() lipește string-uri:\n'-'.join(['a','b','c']) -> 'a-b-c'\n\nEste foarte util pentru a construi text dintr-o listă.",
    },
    challenge: {
      prompt: {
        en: 'Mission: write initials(full_name) that returns initials like "A.B." (for two names).',
        ro: 'Misiune: scrie initials(full_name) care întoarce inițialele de forma "A.B." (pentru două nume).',
      },
      starterCode: "# Day 21\n\ndef initials(full_name):\n    # TODO\n    return ''\n",
      tests: [
        { name: { en: 'Ana Maria', ro: 'Ana Maria' }, code: "assert initials('Ana Maria') == 'A.M.'" },
      ],
    },
  },
  {
    day: 22,
    title: { en: 'Filters', ro: 'Filtre' },
    focus: { en: 'Working with conditions in loops', ro: 'Condiții în bucle' },
    lesson: {
      en:
        "Filtering means keeping only items that match a rule.\n\nExample: keep only even numbers from a list.",
      ro:
        "Filtrarea înseamnă să păstrezi doar elementele care respectă o regulă.\n\nExemplu: păstrezi doar numerele pare dintr-o listă.",
    },
    challenge: {
      prompt: {
        en: 'Mission: write only_evens(nums) that returns a new list with only even numbers.',
        ro: 'Misiune: scrie only_evens(nums) care întoarce o listă nouă doar cu numere pare.',
      },
      starterCode: "# Day 22\n\ndef only_evens(nums):\n    # TODO\n    return []\n",
      tests: [
        { name: { en: 'filter evens', ro: 'filtrare pare' }, code: 'assert only_evens([1,2,3,4,6]) == [2,4,6]' },
      ],
    },
  },
  {
    day: 23,
    title: { en: 'Your First Class', ro: 'Prima ta clasă' },
    focus: { en: 'Classes and objects', ro: 'Clase și obiecte' },
    lesson: {
      en:
        "A class is a blueprint.\n\nclass Pet:\n    def __init__(self, name):\n        self.name = name\n\nAn object is a created Pet like Pet('Milo').",
      ro:
        "O clasă este un plan (blueprint).\n\nclass Pet:\n    def __init__(self, name):\n        self.name = name\n\nUn obiect este un Pet creat, de exemplu Pet('Milo').",
    },
    challenge: {
      prompt: {
        en: 'Mission: create class Pet with a speak() method that returns "Hi, I am NAME!".',
        ro: 'Misiune: creează clasa Pet cu metoda speak() care întoarce "Hi, I am NAME!".',
      },
      starterCode: "# Day 23\n\nclass Pet:\n    def __init__(self, name):\n        # TODO\n        self.name = name\n\n    def speak(self):\n        # TODO\n        return ''\n",
      tests: [
        {
          name: { en: 'pet speaks', ro: 'pet vorbește' },
          code: "p = Pet('Milo')\nassert p.speak() == 'Hi, I am Milo!'",
        },
      ],
    },
  },
  {
    day: 24,
    title: { en: 'Counters', ro: 'Contoare' },
    focus: { en: 'State inside a class', ro: 'Stare într-o clasă' },
    lesson: {
      en:
        "Objects can remember information (state).\n\nWe can change state using methods.\nExample: a counter that increases.",
      ro:
        "Obiectele pot ține minte informații (stare).\n\nPutem schimba starea cu metode.\nExemplu: un contor care crește.",
    },
    challenge: {
      prompt: {
        en: 'Mission: create class Counter starting at 0 with inc() that adds 1 and value() that returns the current number.',
        ro: 'Misiune: creează clasa Counter care pornește de la 0 cu inc() (adaugă 1) și value() (întoarce numărul curent).',
      },
      starterCode: "# Day 24\n\nclass Counter:\n    def __init__(self):\n        # TODO\n        self._n = 0\n\n    def inc(self):\n        # TODO\n        pass\n\n    def value(self):\n        # TODO\n        return self._n\n",
      tests: [
        {
          name: { en: 'counter counts', ro: 'contorul numără' },
          code: 'c = Counter()\nc.inc()\nc.inc()\nassert c.value() == 2',
        },
      ],
    },
  },
  {
    day: 25,
    title: { en: 'Secret Messages', ro: 'Mesaje secrete' },
    focus: { en: 'Caesar cipher (letters shift)', ro: 'Cifrul Caesar (deplasare litere)' },
    lesson: {
      en:
        "A Caesar cipher shifts letters by a number.\nWe’ll only handle lowercase a-z.\n\nHint: use ord() and chr().",
      ro:
        "Cifrul Caesar mută literele cu un număr.\nVom folosi doar litere mici a-z.\n\nIndiciu: folosește ord() și chr().",
    },
    challenge: {
      prompt: {
        en: 'Mission: write caesar_encrypt(text, shift) for lowercase letters (keep spaces).',
        ro: 'Misiune: scrie caesar_encrypt(text, shift) pentru litere mici (păstrează spațiile).',
      },
      starterCode: "# Day 25\n\ndef caesar_encrypt(text, shift):\n    # TODO\n    return ''\n",
      tests: [
        {
          name: { en: 'abc -> bcd', ro: 'abc -> bcd' },
          code: "assert caesar_encrypt('abc', 1) == 'bcd'",
        },
        {
          name: { en: 'wrap z->a', ro: 'rotire z->a' },
          code: "assert caesar_encrypt('z', 1) == 'a'",
        },
      ],
    },
  },
  {
    day: 26,
    title: { en: 'Decrypt It!', ro: 'Decriptează!' },
    focus: { en: 'Reverse a process', ro: 'Inversarea unui proces' },
    lesson: {
      en:
        "If encryption shifts forward, decryption shifts backward.\n\nWe can reuse the same logic with a negative shift.",
      ro:
        "Dacă criptarea mută înainte, decriptarea mută înapoi.\n\nPutem refolosi aceeași logică cu un shift negativ.",
    },
    challenge: {
      prompt: {
        en: 'Mission: write caesar_decrypt(text, shift) that undoes caesar_encrypt.',
        ro: 'Misiune: scrie caesar_decrypt(text, shift) care inversează caesar_encrypt.',
      },
      starterCode: "# Day 26\n\ndef caesar_decrypt(text, shift):\n    # TODO\n    return ''\n",
      tests: [
        {
          name: { en: 'undo encryption', ro: 'inversează criptarea' },
          code: "assert caesar_decrypt('bcd', 1) == 'abc'",
        },
      ],
    },
  },
  {
    day: 27,
    title: { en: 'Rock Paper Scissors', ro: 'Piatră Hârtie Foarfecă' },
    focus: { en: 'Rules with if/elif', ro: 'Reguli cu if/elif' },
    lesson: {
      en:
        "elif means 'else if'.\nWe can build rule-based functions.\n\nWe’ll return: 'win', 'lose', or 'draw'.",
      ro:
        "elif înseamnă 'altfel dacă'.\nPutem construi funcții cu reguli.\n\nVom întoarce: 'win', 'lose' sau 'draw'.",
    },
    challenge: {
      prompt: {
        en: "Mission: write rps(player, computer) where moves are 'rock','paper','scissors'.",
        ro: "Misiune: scrie rps(player, computer) unde mutările sunt 'rock','paper','scissors'.",
      },
      starterCode: "# Day 27\n\ndef rps(player, computer):\n    # TODO\n    return 'draw'\n",
      tests: [
        { name: { en: 'rock beats scissors', ro: 'piatra bate foarfeca' }, code: "assert rps('rock','scissors') == 'win'" },
        { name: { en: 'paper loses to scissors', ro: 'hârtia pierde la foarfecă' }, code: "assert rps('paper','scissors') == 'lose'" },
        { name: { en: 'draw', ro: 'egal' }, code: "assert rps('rock','rock') == 'draw'" },
      ],
    },
  },
  {
    day: 28,
    title: { en: 'Tic-Tac-Toe Judge', ro: 'Arbitrul X și 0' },
    focus: { en: 'Working with 2D lists', ro: 'Lucrul cu liste 2D' },
    lesson: {
      en:
        "A 2D list is a list of rows.\n\nboard[0][1] means row 0, column 1.\n\nWe’ll check rows/cols for a winner.",
      ro:
        "O listă 2D este o listă de rânduri.\n\nboard[0][1] înseamnă rând 0, coloană 1.\n\nVerificăm rânduri/coloane pentru câștigător.",
    },
    challenge: {
      prompt: {
        en: "Mission: write winner_row(board) that returns 'X' if any row is XXX, 'O' if any row is OOO, else None.",
        ro: "Misiune: scrie winner_row(board) care întoarce 'X' dacă vreun rând este XXX, 'O' dacă vreun rând este OOO, altfel None.",
      },
      starterCode: "# Day 28\n\ndef winner_row(board):\n    # TODO\n    return None\n",
      tests: [
        {
          name: { en: 'X wins in row', ro: 'X câștigă pe rând' },
          code: "b = [['X','X','X'],['O',' ','O'],[' ',' ',' ']]\nassert winner_row(b) == 'X'",
        },
      ],
    },
  },
  {
    day: 29,
    title: { en: 'Mini Quiz Grader', ro: 'Corector de quiz' },
    focus: { en: 'Comparing lists', ro: 'Compararea listelor' },
    lesson: {
      en:
        "We can compare answers to a key and count points.\n\nWe’ll loop through pairs (answer, correct).",
      ro:
        "Putem compara răspunsurile cu cheia și număra puncte.\n\nParcurgem perechi (răspuns, corect).",
    },
    challenge: {
      prompt: {
        en: 'Mission: write grade(answers, key) that returns how many positions match.',
        ro: 'Misiune: scrie grade(answers, key) care întoarce câte poziții se potrivesc.',
      },
      starterCode: "# Day 29\n\ndef grade(answers, key):\n    # TODO\n    return 0\n",
      tests: [
        {
          name: { en: 'score', ro: 'scor' },
          code: "assert grade(['a','b','c'], ['a','x','c']) == 2",
        },
      ],
    },
  },
  {
    day: 30,
    title: { en: 'Tiny Chatbot', ro: 'Un mini chatbot' },
    focus: { en: 'Rule-based responses', ro: 'Răspunsuri pe bază de reguli' },
    lesson: {
      en:
        "A chatbot can start simple: check the message and reply.\n\nWe’ll use lower() to make matching easier.",
      ro:
        "Un chatbot poate începe simplu: verifici mesajul și răspunzi.\n\nFolosim lower() ca să fie mai ușor de potrivit.",
    },
    challenge: {
      prompt: {
        en: "Mission: write reply(message). If it contains 'hello' -> 'Hi!' If it contains 'bye' -> 'Bye!' Else -> 'Tell me more.'",
        ro: "Misiune: scrie reply(message). Dacă are 'hello' -> 'Hi!' Dacă are 'bye' -> 'Bye!' Altfel -> 'Tell me more.'",
      },
      starterCode: "# Day 30\n\ndef reply(message):\n    # TODO\n    return ''\n",
      tests: [
        { name: { en: 'hello', ro: 'hello' }, code: "assert reply('hello there') == 'Hi!'" },
        { name: { en: 'bye', ro: 'bye' }, code: "assert reply('bye!') == 'Bye!'" },
        { name: { en: 'other', ro: 'altul' }, code: "assert reply('hmm') == 'Tell me more.'" },
      ],
    },
  },
]
