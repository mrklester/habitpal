import { LuBrain } from "react-icons/lu";
import type { Habit } from "../types";

export const ai: Habit = {
      slug: "ai",
      title: "AI",
      description: "Explore new tools and ideas",
      introduction: "Stay curious by trying new AI tools and learning how they work.",
      icon: LuBrain,
      colorPalette: "purple",
      notesApi: "ai-habit-notes",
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
};
