import { LuBrain } from "react-icons/lu";
import type { Habit } from "../types";
import AiNotes from "./AiNotes";

export const ai: Habit = {
      slug: "ai",
      title: "AI",
      description: "Explore new tools and ideas",
      introduction: "Stay curious by trying new AI tools and learning how they work.",
      icon: LuBrain,
      colorPalette: "purple",
      notes: [],
      notesComponent: AiNotes,
};
