import HabitActivities from "../HabitActivities";
import type { Habit } from "../types";
import { WtwIcon } from "./WtwIcon";

export const wtw: Habit = {
      slug: "wtw",
      title: "WTW",
      description: "Do good work and grow in your career",
      introduction: "Make progress on your work at Willis Towers Watson, and keep growing in what you do.",
      icon: WtwIcon,
      colorPalette: "purple",
      activityTypes: ["Project work", "Meeting", "Training", "Support"],
      activityField: { label: "What I did", placeholder: "e.g. Finished a task for my project" },
      activitiesComponent: HabitActivities,
};
