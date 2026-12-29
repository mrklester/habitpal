import type { IconType } from "react-icons";
import { LuBookOpen, LuBrain, LuCamera, LuSprout } from "react-icons/lu";
import { MdSportsBasketball } from "react-icons/md";

export interface HabitNote {
      title: string;
      description: string;
}

export interface Habit {
      slug: string;
      title: string;
      description: string;
      introduction: string;
      icon: IconType;
      colorPalette: string;
      notes?: HabitNote[];
}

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
      },
      {
            slug: "spiritual",
            title: "Spiritual",
            description: "Pause, reflect and grow in faith",
            introduction: "Slow down for prayer, scripture and quiet reflection.",
            icon: LuSprout,
            colorPalette: "green",
      },
      {
            slug: "basketball",
            title: "Basketball",
            description: "Practice, play and stay active",
            introduction: "Get on the court regularly to stay fit, sharpen your skills and have fun.",
            icon: MdSportsBasketball,
            colorPalette: "orange",
      },
];
