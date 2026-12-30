import { LuGamepad2 } from "react-icons/lu";
import HabitActivities from "../HabitActivities";
import type { Habit } from "../types";

export const games: Habit = {
      slug: "games",
      title: "Games",
      description: "Play, unwind and have fun",
      introduction: "Make time to relax with the games you enjoy, on your own or with friends.",
      icon: LuGamepad2,
      colorPalette: "pink",
      activityTypes: ["Mobile", "PC", "Console", "Board game"],
      activityField: { label: "What I did", placeholder: "e.g. Played two matches with friends" },
      activitiesComponent: HabitActivities,
};
