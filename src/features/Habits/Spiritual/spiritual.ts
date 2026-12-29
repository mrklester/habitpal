import { LuSprout } from "react-icons/lu";
import type { Habit } from "../types";

/** Keeps the sample notes inside the 7-day window, whatever today's date is. */
const daysAgo = (days: number) => new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();

export const spiritual: Habit = {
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
};
