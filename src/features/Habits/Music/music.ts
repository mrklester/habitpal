import { LuMusic } from "react-icons/lu";
import HabitActivities from "../HabitActivities";
import type { Habit } from "../types";

export const music: Habit = {
      slug: "music",
      title: "Music",
      description: "Listen, practice and play",
      introduction: "Make time for music, whether you are learning a song, practicing or just listening.",
      icon: LuMusic,
      colorPalette: "purple",
      activityTypes: ["Listening", "Singing", "Instrument", "Songwriting"],
      activityField: { label: "What I did", placeholder: "e.g. Practiced one song" },
      activitiesComponent: HabitActivities,
};
