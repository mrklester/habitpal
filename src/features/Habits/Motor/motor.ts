import { FaMotorcycle } from "react-icons/fa6";
import HabitActivities from "../HabitActivities";
import type { Habit } from "../types";

export const motor: Habit = {
      slug: "motor",
      title: "Motor",
      description: "Ride safely and keep it in good shape",
      introduction: "Take care of your motorcycle and keep improving as a safe, confident rider.",
      icon: FaMotorcycle,
      colorPalette: "red",
      activityTypes: ["Riding", "Maintenance", "Repair", "Cleaning"],
      activityField: { label: "What I did", placeholder: "e.g. Changed the oil" },
      activitiesComponent: HabitActivities,
};
