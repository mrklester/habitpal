import { LuCodeXml } from "react-icons/lu";
import HabitNotes from "../HabitNotes";
import type { Habit } from "../types";

export const programming: Habit = {
      slug: "programming",
      title: "Programming",
      description: "Build things and sharpen your skills",
      introduction: "Write code regularly, learn something new and turn your ideas into working projects.",
      icon: LuCodeXml,
      colorPalette: "gray",
      notesComponent: HabitNotes,
};
