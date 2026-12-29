import { LuSprout } from "react-icons/lu";
import type { Habit } from "../types";
import SpiritualNotes from "./SpiritualNotes";

export const spiritual: Habit = {
      slug: "spiritual",
      title: "Spiritual",
      description: "Pause, reflect and grow in faith",
      introduction: "Slow down for prayer, scripture and quiet reflection.",
      icon: LuSprout,
      colorPalette: "green",
      noteCategories: ["Hiyas", "CBS", "Preaching", "Pahayag", "Living as Christians"],
      noteDays: 7,
      notesComponent: SpiritualNotes,
};
