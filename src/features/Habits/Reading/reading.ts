import { LuBookOpen } from "react-icons/lu";
import type { Habit } from "../types";

export const reading: Habit = {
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
};
