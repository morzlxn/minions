// Minionese language and application data

export const DICTIONARY = [
  // Greetings
  { minionese: "Bello", english: "Hello", category: "Greetings", phonetic: "/beh-loh/", usage: "Bello! Luk at tu!", trending: true, audioSeed: 0.1 },
  { minionese: "Poopaye", english: "Goodbye", category: "Greetings", phonetic: "/poo-pah-yeh/", usage: "Poopaye, baboi!", trending: false, audioSeed: 0.2 },
  { minionese: "Tank Yu", english: "Thank you", category: "Greetings", phonetic: "/tahnk yoo/", usage: "Tank Yu for banana!", trending: true, audioSeed: 0.3 },
  { minionese: "Tulaliloo", english: "Listen / Look here", category: "Greetings", phonetic: "/too-lah-lee-loh/", usage: "Tulaliloo! Look!", trending: false, audioSeed: 0.4 },
  { minionese: "Kampai", english: "Cheers", category: "Greetings", phonetic: "/kahm-pye/", usage: "Kampai, my friends!", trending: false, audioSeed: 0.5 },
  
  // Food
  { minionese: "Banana", english: "Banana", category: "Food", phonetic: "/bah-nah-nah/", usage: "Me want banana!", trending: true, audioSeed: 0.6 },
  { minionese: "Gelato", english: "Ice Cream", category: "Food", phonetic: "/jeh-lah-toh/", usage: "Gelato! Muak muak muak!", trending: true, audioSeed: 0.7 },
  { minionese: "Bapple", english: "Apple", category: "Food", phonetic: "/bah-puhl/", usage: "Red bapple, delicious!", trending: false, audioSeed: 0.8 },
  { minionese: "Chopa", english: "Eat / Food", category: "Food", phonetic: "/choh-pah/", usage: "Time to chopa!", trending: false, audioSeed: 0.9 },
  { minionese: "Yakitori", english: "Grilled Chicken", category: "Food", phonetic: "/yah-kee-toh-ree/", usage: "Yakitori yummy!", trending: false, audioSeed: 0.15 },

  // Numbers
  { minionese: "Hana", english: "One", category: "Numbers", phonetic: "/hah-nah/", usage: "Hana banana.", trending: false, audioSeed: 0.25 },
  { minionese: "Dul", english: "Two", category: "Numbers", phonetic: "/dool/", usage: "Dul bapples.", trending: false, audioSeed: 0.35 },
  { minionese: "Sae", english: "Three", category: "Numbers", phonetic: "/seh/", usage: "Sae gelato cups.", trending: false, audioSeed: 0.45 },
  { minionese: "Cha", english: "Four", category: "Numbers", phonetic: "/chah/", usage: "Cha minion buddies.", trending: false, audioSeed: 0.55 },
  { minionese: "Panto", english: "Five", category: "Numbers", phonetic: "/pahn-toh/", usage: "Panto fingers.", trending: false, audioSeed: 0.65 },

  // Daily Conversations
  { minionese: "Baboi", english: "Toy", category: "Conversations", phonetic: "/bah-boy/", usage: "Give me the baboi!", trending: true, audioSeed: 0.75 },
  { minionese: "Bi-do", english: "I'm sorry", category: "Conversations", phonetic: "/bee-doh/", usage: "Bi-do, me drop banana.", trending: false, audioSeed: 0.85 },
  { minionese: "Poka", english: "What", category: "Conversations", phonetic: "/poh-kah/", usage: "Poka did you say?", trending: false, audioSeed: 0.95 },
  { minionese: "Luk at tu", english: "Look at you", category: "Conversations", phonetic: "/luk-aht-too/", usage: "Luk at tu, so funny!", trending: false, audioSeed: 0.05 },
  { minionese: "La Boda", english: "Wedding", category: "Conversations", phonetic: "/lah boh-dah/", usage: "La Boda party tonight!", trending: false, audioSeed: 0.12 },
  { minionese: "Stupa", english: "Stupid / Silly", category: "Conversations", phonetic: "/stoo-pah/", usage: "Don't be stupa!", trending: false, audioSeed: 0.22 },

  // Expressions
  { minionese: "Tulaliloo ti amo", english: "I love you", category: "Expressions", phonetic: "/too-lah-lee-loh tee ah-moh/", usage: "Oh, Tulaliloo ti amo!", trending: true, audioSeed: 0.32 },
  { minionese: "Muak muak muak", english: "Kisses", category: "Expressions", phonetic: "/mwak mwak mwak/", usage: "Bello! Muak muak muak!", trending: false, audioSeed: 0.42 },
  { minionese: "Buttom", english: "Bottom / Butt", category: "Expressions", phonetic: "/buht-tuhm/", usage: "Hehe, look at buttom!", trending: true, audioSeed: 0.52 },
  { minionese: "Bee do bee do", english: "Fire / Emergency", category: "Expressions", phonetic: "/bee doo bee doo/", usage: "Bee do bee do! Hot!", trending: true, audioSeed: 0.62 },
  { minionese: "Underwear", english: "Underwear / I swear", category: "Expressions", phonetic: "/uhn-der-wair/", usage: "Underwear, me speak truth!", trending: true, audioSeed: 0.72 },

  // Purple Minion Pack
  { minionese: "Grrr", english: "Angry roar / Hungry", category: "Purple", phonetic: "/grrrrr/", usage: "Grrr! Me want crush!", trending: true, audioSeed: 0.82 },
  { minionese: "Blah", english: "Nonsense / Bite", category: "Purple", phonetic: "/blah/", usage: "Purple minion say Blah!", trending: false, audioSeed: 0.92 },
  { minionese: "Whaaa", english: "Scream / Shock", category: "Purple", phonetic: "/whaaa-ah/", usage: "Whaaa! Purple monster!", trending: true, audioSeed: 0.08 },
  { minionese: "Nom Nom", english: "Chew aggressively", category: "Purple", phonetic: "/nohm nohm/", usage: "Nom Nom! Eat metal!", trending: false, audioSeed: 0.18 },

  // Monster Minion Pack
  { minionese: "Baaah", english: "Beast Roar", category: "Monster", phonetic: "/baaah-hhh/", usage: "Baaah! Monsters rock!", trending: true, audioSeed: 0.28 },
  { minionese: "Rarrr", english: "Let's play", category: "Monster", phonetic: "/rah-rrr/", usage: "Rarrr! Who is next?", trending: true, audioSeed: 0.38 },
  { minionese: "Zilla", english: "Huge / Giant", category: "Monster", phonetic: "/zeel-lah/", usage: "Minion Zilla smash!", trending: false, audioSeed: 0.48 },
  { minionese: "Gloop", english: "Slime / Green monster", category: "Monster", phonetic: "/gloop/", usage: "Covered in green gloop!", trending: false, audioSeed: 0.58 }
];

export const CHAPTERS = [
  {
    id: 1,
    title: "Greetings & Introductions",
    description: "Learn how to say hello, goodbye, and meet other Minions. Start your journey with basic courtesy!",
    difficulty: "Beginner",
    xp: 100,
    badge: "Bello Badge",
    words: ["Bello", "Poopaye", "Tank Yu", "Tulaliloo", "Kampai"]
  },
  {
    id: 2,
    title: "Food & Bananas",
    description: "Crucial vocabulary for surviving in a Minion community. Master the art of asking for bananas, gelato, and apples.",
    difficulty: "Beginner",
    xp: 150,
    badge: "Banana Gatherer",
    words: ["Banana", "Gelato", "Bapple", "Chopa", "Yakitori"]
  },
  {
    id: 3,
    title: "Numbers & Counting",
    description: "Count your banana stockpile! Learn how to count from one to five in standard Minionese.",
    difficulty: "Intermediate",
    xp: 200,
    badge: "Number Wrangler",
    words: ["Hana", "Dul", "Sae", "Cha", "Panto"]
  },
  {
    id: 4,
    title: "Daily Conversations",
    description: "How to express sorry, get attention, ask questions, and carry out essential daily dialogues with your boss.",
    difficulty: "Intermediate",
    xp: 250,
    badge: "Mischief Assistant",
    words: ["Baboi", "Bi-do", "Poka", "Luk at tu", "La Boda", "Stupa"]
  },
  {
    id: 5,
    title: "Funny Minion Expressions",
    description: "Discover hilarious classic idioms, expressions of love, emergency calls, and silliness that make Minions iconic.",
    difficulty: "Intermediate",
    xp: 300,
    badge: "Chuckle Expert",
    words: ["Tulaliloo ti amo", "Muak muak muak", "Buttom", "Bee do bee do", "Underwear"]
  },
  {
    id: 6,
    title: "Advanced Minionese",
    description: "Synthesize sentences, combine conversation items, and understand cultural subtexts of Minion banter.",
    difficulty: "Advanced",
    xp: 400,
    badge: "Banana Philosopher",
    words: ["Bello", "Tulaliloo ti amo", "Tank Yu", "Bi-do", "Underwear"]
  },
  {
    id: 7,
    title: "Purple Minion Language Pack",
    description: "Unlock the aggressive, metal-chewing, wild language code of the PX-41 mutated Purple Minions.",
    difficulty: "Evil Mode",
    xp: 500,
    badge: "Purple Mutator",
    words: ["Grrr", "Blah", "Whaaa", "Nom Nom"]
  },
  {
    id: 8,
    title: "Monster Minion Expansion",
    description: "Explore the fictional 'Minions & Monsters' tabletop theme. Learn beast roars, giant expressions, and green slime spells.",
    difficulty: "Monstrous",
    xp: 600,
    badge: "Monster Tamer",
    words: ["Baaah", "Rarrr", "Zilla", "Gloop"]
  }
];

export const ROADMAP_LEVELS = [
  { id: 1, name: "Beginner Minion", badge: "👶", color: "#FFD500", desc: "Start learning essential words like Bello!", requiredXP: 0 },
  { id: 2, name: "Banana Collector", badge: "🍌", color: "#1E88E5", desc: "Unlock vocabulary about food, fruits, and ice cream.", requiredXP: 150 },
  { id: 3, name: "Mischief Maker", badge: "💣", color: "#FF9800", desc: "Speak daily conversations and plan mini-schemes.", requiredXP: 400 },
  { id: 4, name: "Evil Purple Minion", badge: "😈", color: "#6A0DAD", desc: "Unlock mutated expressions, roars, and crazy banter.", requiredXP: 750 },
  { id: 5, name: "Monster Minion", badge: "👹", color: "#39FF14", desc: "Learn wild creature expressions and magical monster speech.", requiredXP: 1200 },
  { id: 6, name: "Minionese Master", badge: "👑", color: "#FFD500", desc: "Fluently speak, translate, and lead the Minion army!", requiredXP: 1800 }
];

export const QUIZZES = [
  {
    id: 1,
    type: "Multiple Choice",
    question: "What does 'Bello' mean in English?",
    options: ["Goodbye", "Hello", "Thank you", "Ice cream"],
    answer: "Hello",
    xp: 20,
    category: "Greetings"
  },
  {
    id: 2,
    type: "Multiple Choice",
    question: "What does 'Poopaye' mean in English?",
    options: ["Apple", "What", "Goodbye", "I'm sorry"],
    answer: "Goodbye",
    xp: 20,
    category: "Greetings"
  },
  {
    id: 3,
    type: "Match The Meaning",
    question: "Match 'Gelato' to its meaning:",
    options: ["Cake", "Ice Cream", "Banana", "Waffles"],
    answer: "Ice Cream",
    xp: 30,
    category: "Food"
  },
  {
    id: 4,
    type: "Fill In The Blank",
    question: "Complete the sentence: 'Me want ______!' (Minion's favorite food)",
    options: ["Bapple", "Banana", "Gelato", "Yakitori"],
    answer: "Banana",
    xp: 30,
    category: "Food"
  },
  {
    id: 5,
    type: "Timed Challenge",
    question: "QUICK! What is 'Dul' in numbers?",
    options: ["One", "Two", "Three", "Five"],
    answer: "Two",
    xp: 40,
    category: "Numbers"
  },
  {
    id: 6,
    type: "Audio Recognition",
    question: "Listen to the pronunciation clues: High-pitched, cute squeak saying '/mwak mwak mwak/'. What does this mean?",
    options: ["Emergency", "Kisses", "Look at you", "Wedding"],
    answer: "Kisses",
    xp: 35,
    category: "Expressions"
  },
  {
    id: 7,
    type: "Boss Battle Quiz",
    question: "Translate this complex phrase: 'Bello! Tulaliloo ti amo, me want banana!'",
    options: [
      "Hello! I love you, I want a banana!",
      "Goodbye! Look here, give me ice cream!",
      "Hello! What is that, I want to eat!",
      "Cheers! I'm sorry, where is my toy?"
    ],
    answer: "Hello! I love you, I want a banana!",
    xp: 100,
    category: "Boss"
  },
  {
    id: 8,
    type: "Multiple Choice",
    question: "What does the Purple Minion's 'Grrr' mean?",
    options: ["Angry roar / Hungry", "I love you", "Hello", "Thank you"],
    answer: "Angry roar / Hungry",
    xp: 25,
    category: "Purple"
  },
  {
    id: 9,
    type: "Multiple Choice",
    question: "What does the Monster Minion's 'Gloop' mean?",
    options: ["Ice cream", "Beast Roar", "Slime / Green monster", "What"],
    answer: "Slime / Green monster",
    xp: 25,
    category: "Monster"
  }
];

export const ACHIEVEMENTS = [
  { id: "first_banana", name: "First Banana", desc: "Gain your first 50 XP points.", badge: "🍌", unlocked: false },
  { id: "bello_beginner", name: "Bello Beginner", desc: "Complete Chapter 1 with 100% progress.", badge: "🗣️", unlocked: false },
  { id: "dict_explorer", name: "Dictionary Explorer", desc: "Mark at least 3 words as your favorites.", badge: "📚", unlocked: false },
  { id: "quiz_champion", name: "Quiz Champion", desc: "Get 5 correct answers in a row in the Quiz Arena.", badge: "🏆", unlocked: false },
  { id: "purple_legend", name: "Purple Legend", desc: "Complete the Purple Minion Chapter and boss challenge.", badge: "😈", unlocked: false },
  { id: "monster_hunter", name: "Monster Hunter", desc: "Defeat the Monster Escape Quiz with full score.", badge: "👾", unlocked: false },
  { id: "minionese_master", name: "Minionese Master", desc: "Accumulate 1500 total XP points.", badge: "👑", unlocked: false }
];

export const MOVIE_PROMO = {
  title: "Minions & Monsters",
  tagline: "Now Showing in Theatres!",
  synopsis: "An epic new adventure where Minions discover mysterious monster powers and face their biggest challenge yet. Armed with magical dice, ancient scrolls, and absolute chaos, Bob, Kevin, Stuart, and their mutant brethren transform into powerful creatures to fight an ancient villain who wants to banish bananas forever!",
  releaseDate: "2026-10-31", // Halloween release
  characters: [
    {
      name: "Stuart",
      role: "Monster Wizard",
      ability: "Green Slime Fireball",
      bgImage: "https://images.unsplash.com/photo-1593085512500-5d55148d6f0d?w=300&q=80",
      normalDesc: "Laid back, plays ukulele, loves food.",
      monsterDesc: "Unlocks the giant cyclops form, shooting radioactive lasers and summoning gloop."
    },
    {
      name: "Kevin",
      role: "Beast Leader",
      ability: "Purple Mutant Roar",
      bgImage: "https://images.unsplash.com/photo-1601987177651-8edfe6c20009?w=300&q=80",
      normalDesc: "Responsible leader, tall, tall hair.",
      monsterDesc: "Mutates into a hairy purple beast with indestructible teeth and speed-crusher jaw."
    },
    {
      name: "Bob",
      role: "Tiny Dragon",
      ability: "Cuteness Hypnosis",
      bgImage: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=300&q=80",
      normalDesc: "Sweet child-like minion, loves Tim the teddy bear.",
      monsterDesc: "Sprouts tiny wings, breathes friendly green sparks, and turns everything into gelato."
    }
  ]
};

export const MOCK_THEORIES = [
  { id: 1, author: "BananaLover99", content: "I think the PX-41 mutation in the movie is caused by a spoiled batch of green bananas in the monsters dungeon!", votes: 24, timestamp: "2 hours ago" },
  { id: 2, author: "StuartFanClub", content: "Stuart definitely accidentally plays the forbidden heavy metal chord on his monster ukulele, triggering the giant boss battle.", votes: 18, timestamp: "5 hours ago" },
  { id: 3, author: "PurpleBeastMode", content: "Are the purple minions actually the good guys this time? Maybe they just need a giant bowl of purple grape gelato to calm down!", votes: 31, timestamp: "1 day ago" }
];

export const MOCK_ART = [
  { id: 1, title: "Banana Dragon Bob", artist: "MinionMonaLisa", likes: 142, img: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=300&q=80" },
  { id: 2, title: "Evil Purple Stuart", artist: "PixelPoopaye", likes: 98, img: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=300&q=80" },
  { id: 3, title: "Monster Battle Arena", artist: "KevinChopa", likes: 215, img: "https://images.unsplash.com/photo-1563089145-599997674d42?w=300&q=80" }
];
