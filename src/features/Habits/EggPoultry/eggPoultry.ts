import { LuEgg } from "react-icons/lu";
import HabitActivities from "../HabitActivities";
import type { Habit } from "../types";

export const eggPoultry: Habit = {
      slug: "egg-poultry",
      title: "Egg Poultry",
      description: "Raise healthy hens and grow the farm",
      introduction: "Look after your hens each day and keep learning how to run a better egg farm.",
      icon: LuEgg,
      colorPalette: "yellow",
      activityTypes: ["Feeding", "Egg collection", "Cleaning", "Health check", "Sales"],
      activityField: { label: "What I did", placeholder: "e.g. Collected 30 eggs" },
      activitiesComponent: HabitActivities,
};
