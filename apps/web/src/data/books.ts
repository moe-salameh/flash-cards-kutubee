export type FlashCard = {
  term: string;
  meaning: string;
  line: string;
};

export type QuizQuestion = {
  question: string;
  options: string[];
  answer: string;
  explanation: string;
};

export type WordPuzzle = {
  clue: string;
  answer: string;
  scrambled: string;
};

export type BookData = {
  id: string;
  title: string;
  author: string;
  ageRange: string;
  summary: string;
  coverGradient: string;
  flashCards: FlashCard[];
  quiz: QuizQuestion[];
  wordPuzzles: WordPuzzle[];
};

export const books: BookData[] = [
  {
    id: "moonlight-garden",
    title: "Mina and the Moonlight Garden",
    author: "Nora Hale",
    ageRange: "6-8 years",
    summary:
      "Mina follows glowing seeds through a quiet garden and learns how night animals help flowers wake up.",
    coverGradient: "from-sky-200 via-cyan-100 to-emerald-100",
    flashCards: [
      {
        term: "Nocturnal",
        meaning: "Animals that are active at night.",
        line: "The nocturnal moths danced around Mina's lantern.",
      },
      {
        term: "Pollinate",
        meaning: "To move pollen so plants can make seeds.",
        line: "The tiny bats pollinate flowers while everyone sleeps.",
      },
      {
        term: "Bloom",
        meaning: "When a flower opens.",
        line: "The silver lily began to bloom in the moonlight.",
      },
      {
        term: "Glimmer",
        meaning: "A soft and gentle shine.",
        line: "A glimmer of light led Mina to the last gate.",
      },
    ],
    quiz: [
      {
        question: "Why did Mina go into the garden at night?",
        options: [
          "She wanted to pick apples.",
          "She followed glowing seeds.",
          "She was chasing a kite.",
          "She wanted to hide from rain.",
        ],
        answer: "She followed glowing seeds.",
        explanation: "The story starts when Mina notices bright seeds drifting outside her window.",
      },
      {
        question: "Which animal helped move pollen between flowers?",
        options: ["A fox", "A bat", "A rabbit", "A turtle"],
        answer: "A bat",
        explanation: "Mina learns that bats can pollinate flowers during the night.",
      },
      {
        question: "What happened when the moon reached the tallest tree?",
        options: [
          "The garden gates opened.",
          "The pond froze.",
          "Mina went home immediately.",
          "All the lights disappeared.",
        ],
        answer: "The garden gates opened.",
        explanation: "The final gate opened when moonlight touched the tallest tree branch.",
      },
    ],
    wordPuzzles: [
      {
        clue: "A soft light that is not too bright.",
        answer: "glimmer",
        scrambled: "LREGMIM",
      },
      {
        clue: "A night-active creature.",
        answer: "nocturnal",
        scrambled: "ACTLNRONU",
      },
      {
        clue: "What flowers do when they open.",
        answer: "bloom",
        scrambled: "OBMOL",
      },
    ],
  },
  {
    id: "turtle-train",
    title: "The Little Turtle Train",
    author: "Ari Benton",
    ageRange: "5-7 years",
    summary:
      "A patient turtle drives a tiny train across the island and teaches friends that steady steps can still win the day.",
    coverGradient: "from-amber-200 via-orange-100 to-rose-100",
    flashCards: [
      {
        term: "Steady",
        meaning: "Moving in a calm and regular way.",
        line: "The turtle train kept a steady rhythm over the bridge.",
      },
      {
        term: "Conductor",
        meaning: "The person who leads the train trip.",
        line: "Timo was the conductor of the little turtle train.",
      },
      {
        term: "Cargo",
        meaning: "Goods carried from one place to another.",
        line: "The train's cargo was baskets of mangoes.",
      },
      {
        term: "Detour",
        meaning: "A different route than the usual one.",
        line: "A fallen palm tree forced the train to take a detour.",
      },
    ],
    quiz: [
      {
        question: "What lesson did Timo teach the village?",
        options: [
          "Fast is always best.",
          "Only big trains can help.",
          "Steady effort can solve problems.",
          "Traveling should be canceled in rain.",
        ],
        answer: "Steady effort can solve problems.",
        explanation: "Timo reaches every stop by staying calm and consistent.",
      },
      {
        question: "Why did the train change paths?",
        options: [
          "The map was lost.",
          "A palm tree blocked the track.",
          "Timo wanted to race.",
          "The station was closed.",
        ],
        answer: "A palm tree blocked the track.",
        explanation: "The blocked track forced a safe detour through the hill.",
      },
      {
        question: "What was in the train cars?",
        options: ["School books", "Toy blocks", "Mango baskets", "Paint buckets"],
        answer: "Mango baskets",
        explanation: "The island market was waiting for the mango cargo.",
      },
    ],
    wordPuzzles: [
      {
        clue: "A new path around a blocked road.",
        answer: "detour",
        scrambled: "UEROTD",
      },
      {
        clue: "Keeping the same calm speed.",
        answer: "steady",
        scrambled: "TAESYD",
      },
      {
        clue: "Items carried by train or ship.",
        answer: "cargo",
        scrambled: "GOCAR",
      },
    ],
  },
  {
    id: "cloud-postman",
    title: "The Cloud Postman",
    author: "Lena Royce",
    ageRange: "7-9 years",
    summary:
      "A young postman rides a paper kite between villages to deliver kind letters and discover the power of thoughtful words.",
    coverGradient: "from-violet-200 via-indigo-100 to-blue-100",
    flashCards: [
      {
        term: "Parcel",
        meaning: "A wrapped package sent to someone.",
        line: "Rafi tied every parcel with bright blue string.",
      },
      {
        term: "Route",
        meaning: "The path from one place to another.",
        line: "He memorized the windy mountain route.",
      },
      {
        term: "Message",
        meaning: "Words sent from one person to another.",
        line: "Each message carried a wish for someone far away.",
      },
      {
        term: "Deliver",
        meaning: "To bring something to the right person.",
        line: "Rafi promised to deliver every letter before sunset.",
      },
    ],
    quiz: [
      {
        question: "How did Rafi travel between villages?",
        options: [
          "He sailed a wooden boat.",
          "He rode a paper kite.",
          "He drove a tractor.",
          "He walked through tunnels.",
        ],
        answer: "He rode a paper kite.",
        explanation: "The paper kite allowed him to glide over valleys quickly.",
      },
      {
        question: "What made Rafi's letters special?",
        options: [
          "They were written in invisible ink.",
          "They included kind and thoughtful words.",
          "They always had jokes.",
          "They had no names.",
        ],
        answer: "They included kind and thoughtful words.",
        explanation: "The story shows that kind words can brighten hard days.",
      },
      {
        question: "What was Rafi's promise each day?",
        options: [
          "To fly only in clear weather.",
          "To return with an empty bag.",
          "To deliver every letter before sunset.",
          "To write a story at each stop.",
        ],
        answer: "To deliver every letter before sunset.",
        explanation: "He stayed committed to every person waiting for a message.",
      },
    ],
    wordPuzzles: [
      {
        clue: "A wrapped package.",
        answer: "parcel",
        scrambled: "RCLPAE",
      },
      {
        clue: "The path you take.",
        answer: "route",
        scrambled: "TROUE",
      },
      {
        clue: "To bring something to someone.",
        answer: "deliver",
        scrambled: "EVDLIRE",
      },
    ],
  },
];

export const booksById = books.reduce<Record<string, BookData>>((index, book) => {
  index[book.id] = book;
  return index;
}, {});
