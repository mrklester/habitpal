import type { IconType } from "react-icons";
import { LuBookOpen, LuBrain, LuCamera, LuSprout } from "react-icons/lu";
import { MdSportsBasketball } from "react-icons/md";

export interface HabitNote {
      title: string;
      description: string;
      category?: string;
      /** ISO date, set when the note is saved in the app. */
      createdAt?: string;
}

export interface Book {
      slug: string;
      title: string;
      author: string;
      lastPage: number;
      notes: HabitNote[];
}

export interface Activity {
      type: string;
      drill: string;
      /** The day it was done, as YYYY-MM-DD. */
      date: string;
}

export interface Habit {
      slug: string;
      title: string;
      description: string;
      introduction: string;
      icon: IconType;
      colorPalette: string;
      books?: Book[];
      activities?: Activity[];
      activityTypes?: string[];
      notes?: HabitNote[];
      /** When set, each note needs a category and the notes can be filtered by it. */
      noteCategories?: string[];
      /** When set, only notes created within this many days are shown. */
      noteDays?: number;
}

/** Keeps the sample notes inside the 7-day window, whatever today's date is. */
const daysAgo = (days: number) => new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();

export const habits: Habit[] = [
      {
            slug: "ai",
            title: "AI",
            description: "Explore new tools and ideas",
            introduction: "Stay curious by trying new AI tools and learning how they work.",
            icon: LuBrain,
            colorPalette: "purple",
            notes: [
                  {
                        title: "Clear prompts get better answers",
                        description: "Giving the AI a goal, some context and an example of what I want works better than asking a short, vague question.",
                  },
                  {
                        title: "AI can sound sure and still be wrong",
                        description: "AI models can make up facts that sound convincing, so I check important answers against a source I trust.",
                  },
            ],
      },
      {
            slug: "modeling",
            title: "Modeling",
            description: "Build confidence and presence",
            introduction: "Practice your poses and walk, and grow more confident on camera.",
            icon: LuCamera,
            colorPalette: "teal",
      },
      {
            slug: "reading",
            title: "Reading",
            description: "Make time for a good book",
            introduction: "Set aside a quiet moment for a good book, even just a few pages a day.",
            icon: LuBookOpen,
            colorPalette: "blue",
            books: [
                  {
                        slug: "atomic-habits",
                        title: "Atomic Habits",
                        author: "James Clear",
                        lastPage: 45,
                        notes: [
                              {
                                    title: "Small changes add up",
                                    description: "Getting a little better each day leads to big results over time.",
                              },
                              {
                                    title: "Make it easy to start",
                                    description: "A new habit should take less than two minutes to begin, so I actually do it.",
                              },
                        ],
                  },
                  {
                        slug: "deep-work",
                        title: "Deep Work",
                        author: "Cal Newport",
                        lastPage: 72,
                        notes: [
                              {
                                    title: "Protect time to focus",
                                    description: "Hard work needs long stretches without distractions, so I should schedule them.",
                              },
                        ],
                  },
            ],
      },
      {
            slug: "spiritual",
            title: "Spiritual",
            description: "Pause, reflect and grow in faith",
            introduction: "Slow down for prayer, scripture and quiet reflection.",
            icon: LuSprout,
            colorPalette: "green",
            notes: [
                  {
                        category: "Hiyas",
                        title: "Search for wisdom like treasure",
                        description: "Proverbs 2:4, 5 compares wisdom to hidden treasure. I find more when I slow down and dig into a verse.",
                        createdAt: daysAgo(0),
                  },
                  {
                        category: "CBS",
                        title: "Prepare before the study",
                        description: "Reading the material ahead of time helps me understand the discussion and share a comment.",
                        createdAt: daysAgo(1),
                  },
                  {
                        category: "Preaching",
                        title: "Listen before I speak",
                        description: "Asking a simple question and listening first helps me share a scripture that fits what the person needs.",
                        createdAt: daysAgo(2),
                  },
                  {
                        category: "Pahayag",
                        title: "Encourage one another",
                        description: "Hebrews 10:24, 25 reminds me that gathering together is a chance to encourage others, not only to receive.",
                        createdAt: daysAgo(3),
                  },
                  {
                        category: "Living as Christians",
                        title: "Be quick to forgive",
                        description: "Colossians 3:13 says to keep forgiving one another. This week I want to let go of small offenses sooner.",
                        createdAt: daysAgo(4),
                  },
            ],
            noteCategories: ["Hiyas", "CBS", "Preaching", "Pahayag", "Living as Christians"],
            noteDays: 7,
      },
      {
            slug: "basketball",
            title: "Basketball",
            description: "Practice, play and stay active",
            introduction: "Get on the court regularly to stay fit, sharpen your skills and have fun.",
            icon: MdSportsBasketball,
            colorPalette: "orange",
            activityTypes: ["Shooting", "Dribbling", "Passing", "Defense", "Conditioning", "Game"],
            activities: [
                  { type: "Shooting", drill: "50 free throws", date: "2026-12-28" },
                  { type: "Dribbling", drill: "Figure-eight dribble, 3 sets", date: "2026-12-27" },
            ],
      },
];
