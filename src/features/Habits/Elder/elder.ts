import { LuHandHeart } from "react-icons/lu";
import HabitNotes from "../HabitNotes";
import type { Habit } from "../types";

export const elder: Habit = {
      slug: "elder",
      title: "Elder",
      description: "Serve and care for the congregation",
      introduction: "Treasure the privilege of serving as an elder, and keep growing in how you care for others.",
      icon: LuHandHeart,
      colorPalette: "cyan",
      notesComponent: HabitNotes,
};
