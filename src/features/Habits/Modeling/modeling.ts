import { LuCamera } from "react-icons/lu";
import type { Habit } from "../types";
import ModelingActivities from "./ModelingActivities";

export const modeling: Habit = {
      slug: "modeling",
      title: "Modeling",
      description: "Build confidence and presence",
      introduction: "Practice your poses and walk, and grow more confident on camera.",
      icon: LuCamera,
      colorPalette: "teal",
      activityTypes: ["Posing", "Runway walk", "Photoshoot", "Casting", "Portfolio", "Fitness and self-care"],
      activityField: { label: "What I did", placeholder: "e.g. Practiced 10 poses in the mirror" },
      activities: [],
      activitiesComponent: ModelingActivities,
};
