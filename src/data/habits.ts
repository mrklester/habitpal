import type { IconType } from "react-icons";
import { LuBookOpen, LuBrain, LuCamera, LuSprout } from "react-icons/lu";
import { MdSportsBasketball } from "react-icons/md";

export interface Habit {
      slug: string;
      title: string;
      description: string;
      introduction: string;
      icon: IconType;
      colorPalette: string;
}

export const habits: Habit[] = [
      {
            slug: "ai",
            title: "AI",
            description: "Explore new tools and ideas",
            introduction:
                  "Artificial intelligence is changing how we learn, work and create. This habit is about staying curious: trying a new tool, learning how something works, or using AI to solve a small everyday problem.",
            icon: LuBrain,
            colorPalette: "purple",
      },
      {
            slug: "modeling",
            title: "Modeling",
            description: "Build confidence and presence",
            introduction:
                  "Modeling is about expressing yourself through posture, movement and style. This habit is about practicing your poses and your walk, taking care of yourself, and growing more confident in front of the camera.",
            icon: LuCamera,
            colorPalette: "teal",
      },
      {
            slug: "reading",
            title: "Reading",
            description: "Make time for a good book",
            introduction:
                  "Reading opens the door to new knowledge, stories and points of view. This habit is about setting aside a quiet moment for a book you enjoy, even if it is only a few pages a day.",
            icon: LuBookOpen,
            colorPalette: "blue",
      },
      {
            slug: "spiritual",
            title: "Spiritual",
            description: "Pause, reflect and grow in faith",
            introduction:
                  "Spiritual growth starts with making room for what matters most. This habit is about slowing down for prayer, scripture or quiet reflection, and carrying that peace into the rest of your day.",
            icon: LuSprout,
            colorPalette: "green",
      },
      {
            slug: "basketball",
            title: "Basketball",
            description: "Practice, play and stay active",
            introduction:
                  "Basketball builds fitness, focus and teamwork while you have fun. This habit is about getting on the court regularly, whether you are working on your shot alone or playing a game with friends.",
            icon: MdSportsBasketball,
            colorPalette: "orange",
      },
];
