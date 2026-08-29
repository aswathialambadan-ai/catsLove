// Central configuration file for easy personalization!
// Change any text, questions, dates, memories, photos, or messages here.

import img2023 from '../images/2023.jpeg';
import img2024 from '../images/2024.jpeg';
import img2025 from '../images/2025.jpeg';
import img2506 from '../images/2506.jpeg';


export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  correctCatReaction: string;
  funnyCatReaction: string;
}

export interface RememberQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  correctReaction: string;
  funnyReaction: string;
}

export interface MemoryJarData {
  id: number;
  title: string;
  subtitle: string;
  date: string;
  message: string;
  emoji: string;
  imagePlaceholder?: string;
}

export interface MysteryBoxData {
  id: number;
  title: string;
  shortLabel: string;
  contentTitle: string;
  contentMessage: string;
  emoji: string;
}

export interface PolaroidPhotoData {
  id: number;
  year: string;
  title: string;
  date: string;
  location: string;
  caption: string;
  note: string;
  imageUrl: string;
  emoji: string;
  arrowLabel?: string;
}

export const ANNIVERSARY_CONFIG = {
  // NAMES & DATES
  husbandName: "Kunji",
  wifeName: "Your Loving Wife",
  wifeCatName: "Kunjipoo",
  husbandCatName: "Kunjii",
  anniversaryDate: "2023-09-15",
  anniversaryYearText: "Our 1st Anniversary",

  // INTRO TEASER
  introTitle: "Hey... I made something for you.",
  introSubtitle: "Before you can see what's inside, you have to complete a tiny journey with me. 🐾",
  startButtonText: "🐾 START OUR STORY",

  // STEP 1 WELCOME
  welcomeSubtitle1: "Two cats...",
  welcomeSubtitle2: "Two weird humans...",
  welcomeSubtitle3: "One beautiful story. ❤️",

  // STEP 2 QUIZ QUESTIONS ("HOW WELL DO YOU KNOW US?")
  quizQuestions: [
    {
      id: 1,
      question: "Who fell in love first?",
      options: ["🐱 Me", "🐱 You", "🐱 Both of us", "😼 Still under investigation"],
      correctIndex: 2,
      correctCatReaction: "🎉 You remember! Our hearts clicked instantly!",
      funnyCatReaction: "😼 Hmmm... suspicious! But we'll allow it.",
    },
    {
      id: 2,
      question: "What is something we both absolutely love?",
      options: ["🐱 Cats", "🍕 Food", "😴 Sleeping", "❤️ Each other"],
      correctIndex: 0,
      correctCatReaction: "Obviously. We have excellent taste. 😼🐾",
      funnyCatReaction: "Cat reaction: Excellent choice, but cats win! 🐱",
    },
    {
      id: 3,
      question: "Who is more dramatic?",
      options: ["😼 Me", "😼 You", "😂 Both of us", "🐱 The cats"],
      correctIndex: 2,
      correctCatReaction: "😂 Definitely both of us! Perfect dramatic duo!",
      funnyCatReaction: "😼 The cats are judging your answer! 🐾",
    },
    {
      id: 4,
      question: "What is my favorite thing about you?",
      options: ["😊 Your warm smile", "🥰 How safe you make me feel", "😂 Your silly jokes", "💖 EVERYTHING!"],
      correctIndex: 3,
      correctCatReaction: "Nice guess... But I know the real answer: EVERYTHING! 💖",
      funnyCatReaction: "Cat whispers: But I know the real answer... ALL OF YOU! 🐱",
    },
    {
      id: 5,
      question: "Would you choose me again?",
      options: ["❤️ Always", "💕 Obviously", "🥺 A million times", "😼 All of the above"],
      correctIndex: 3,
      correctCatReaction: "Good answer. ❤️ In every universe!",
      funnyCatReaction: "Good answer. ❤️ I'd choose you 1,000,000 times!",
    },
  ] as QuizQuestion[],

  // STEP 3 FIRST SURPRISE BOX MEMORY
  firstMemory: {
    title: "A Little Refreshing Journey...",
    date: "Our Precious Moments",
    message: "There are so many moments and memories I want to tell you about! All these sweet little things will refresh your heart and remind you of how beautiful our story is together, Kunji! ❤️",
    emoji: "✨",
  },

  // STEP 4 THREE MEMORY JARS
  memoryJars: [
    {
      id: 1,
      title: "🫙 Our Beginning",
      subtitle: "From Office Doubts to Tea Shop Confession",
      date: "The Day We Started",
      message: "Do you remember the first day I saw you in the office? You sat next to me and I kept asking you doubts about work just to talk to you. You always answered me so patiently! Then one day you were moved to the top section and I felt so bad. I wanted you to notice me so badly... I even secretly captured your photos! And then the moment came to open my feelings to you in the tea shop, and you told me: 'Enikkum ishtamane' ❤️",
      emoji: "☕",
    },
    {
      id: 2,
      title: "🫙 Our Favorite Moment",
      subtitle: "Our Marriage & Beach Cuddles",
      date: "Our 1st Anniversary",
      message: "There are so many beautiful moments with you, but the most beautiful moment of all is our marriage! Time went by so fast, I can't believe this is already our 1st Anniversary. I remember everything, Kunji... like the first time we went to the beach together and I cuddled you so close! ❤️",
      emoji: "🏖️",
    },
    {
      id: 3,
      title: "🫙 My Favorite Memory",
      subtitle: "Wayanad Trip, Blue Moon & Engagement",
      date: "Forever & Ever",
      message: "Every single moment with you is a precious memory! Our trip to Wayanad, when you came to visit my hostel, our special Blue Moon night, and our beautiful Engagement... Kunjipoo has enjoyed every single moment of life with you, Kunjii! ❤️",
      emoji: "🌕",
    },
  ] as MemoryJarData[],

  // STEP 6 "DO YOU REMEMBER?" TRIVIA
  rememberQuestions: [
    {
      id: 1,
      question: "Which trip will we never forget?",
      options: ["🏔️ Our Wayanad Trip", "🏝️ Our Bali Trip", "🚗 Our Road Trips", "❤️ All of them!"],
      correctIndex: 3,
      correctReaction: "💗 YES! Every single trip with you is unforgettable!",
      funnyReaction: "😼 Are you sure? Think again! 😂",
    },
    {
      id: 2,
      question: "What is our special starry night memory?",
      options: ["🌕 Our Blue Moon Night", "🌙 Stargazing", "✨ Midnight chats", "💖 Every night with you"],
      correctIndex: 0,
      correctReaction: "💗 YES! Our Blue Moon night! 🌕✨",
      funnyReaction: "🐱 Think again... but cute guess! 😂",
    },
    {
      id: 3,
      question: "Which milestone made us officially forever?",
      options: ["💍 Our Engagement", "👰 Our Marriage", "☕ Tea Shop Confession", "✨ Every single milestone!"],
      correctIndex: 3,
      correctReaction: "💗 YES! Every single milestone made us stronger!",
      funnyReaction: "😼 The cats approve your answer! 🐾",
    },
  ] as RememberQuestion[],

  // STEP 7 FOUR MYSTERY BOXES
  mysteryBoxes: [
    {
      id: 1,
      title: "🎁 Box 1",
      shortLabel: "A Memory",
      contentTitle: "Muthal Nee Mudivum Nee 🎵",
      contentMessage: "Do you remember when the song 'Muthal Nee Mudivum Nee' played at the office? In that moment, listening to those words while looking at you, I knew you were my beginning and my end, Kunji! ❤️",
      emoji: "🎵",
    },
    {
      id: 2,
      title: "🎁 Box 2",
      shortLabel: "A Secret",
      contentTitle: "Our Sweet Secret 🤫",
      contentMessage: "Do you remember our first day of intimacy? You were so tense and you couldn't do anything... hahaha! 😂 That sweet, funny little secret brought us so close together, Kunji! ❤️",
      emoji: "🤫",
    },
    {
      id: 3,
      title: "🎁 Box 3",
      shortLabel: "A Message",
      contentTitle: "Let's Talk & Love Forever 💍",
      contentMessage: "I want to be with you forever and ever, Kunji! Whatever problems we face in life, we can always talk and manage them together. Keep those anger issues aside, let's always talk things out and love each other forever! ❤️",
      emoji: "💍",
    },
    {
      id: 4,
      title: "🎁 Box 4",
      shortLabel: "???",
      contentTitle: "This one is different...",
      contentMessage: "Are you ready for the final romantic reveal?",
      emoji: "❓",
    },
  ] as MysteryBoxData[],

  // STEP 9 TYPEWRITER ANNIVERSARY LETTER
  typewriterLetter: {
    salutation: "Dearest Kunji,",
    paragraphs: [
      "Happy 1st Anniversary, my love! Looking back at our journey—from the office days when I asked you work doubts, when 'Muthal Nee Mudivum Nee' played in the office, to our tea shop confession ('Enikkum ishtamane'), our Wayanad & Bali trips, our hostel secret, our Blue Moon night, our Engagement, and our beautiful Marriage—I am filled with so much happiness.",
      "Every single moment with you is a memory I treasure. Time went by so fast! Whatever problems we face in life, we can always talk and manage them together. Keep your anger issues aside, let's always talk and love each other forever!",
      "Thank you for your warmth, your kindness, and for loving me so deeply. Kunjipoo enjoyed every single moment with you, Kunjii!",
    ],
    closing: "Forever and always yours,",
    signature: "Your Loving Wife (Kunjipoo) ❤️",
  },

  // STEP 11 POLAROID PHOTO MEMORIES ("Us ❤️")
  polaroidPhotos: [
    {
      id: 1,
      year: "2023",
      title: "2023 — Where It All Began ☕",
      date: "2023",
      location: "Office & Tea Shop",
      caption: "Our doubt sessions, first smiles, and tea shop confession!",
      note: "The year my heart chose you, Kunji! 💖",
      imageUrl: img2023,
      emoji: "☕",
      arrowLabel: "First Year ➔",
    },
    {
      id: 2,
      year: "2024",
      title: "2024 — Unforgettable Trips 🌴",
      date: "2024",
      location: "Wayanad & Bali Trips",
      caption: "Exploring Wayanad, Bali, and going on road trips together!",
      note: "Unforgettable adventures with you! 🥰",
      imageUrl: img2024,
      emoji: "🏝️",
      arrowLabel: "Next Journey ➔",
    },
    {
      id: 3,
      year: "2025",
      title: "2025 — Ring Engagement 💍",
      date: "2025",
      location: "Blue Moon & Engagement",
      caption: "Under the Blue Moon night and our Ring Engagement!",
      note: "Where our forever was sealed! ✨",
      imageUrl: img2025,
      emoji: "🌕",
      arrowLabel: "Forever Step ➔",
    },
    {
      id: 4,
      year: "2026",
      title: "2026 — Marriage & Beyond 💒",
      date: "25-06-2026",
      location: "Our Forever Home",
      caption: "Our beautiful marriage & building our dream life together!",
      note: "It's always going to be you, Kunjipoo & Kunjii! ❤️",
      imageUrl: img2506,
      emoji: "💒",
    },
  ] as PolaroidPhotoData[],
};
