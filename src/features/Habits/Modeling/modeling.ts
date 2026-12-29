import { LuCamera } from "react-icons/lu";
import type { Habit } from "../types";

export const modeling: Habit = {
      slug: "modeling",
      title: "Modeling",
      description: "Build confidence and presence",
      introduction: "Practice your poses and walk, and grow more confident on camera.",
      icon: LuCamera,
      colorPalette: "teal",
      activityTypes: ["Posing", "Runway walk", "Photoshoot", "Casting", "Portfolio", "Fitness and self-care"],
      activityField: { label: "What I did", placeholder: "e.g. Practiced 10 poses in the mirror" },
      activities: [
            { type: "Posing", drill: "Practiced 10 poses in front of the mirror", date: "2026-12-28" },
            { type: "Runway walk", drill: "Walked for 15 minutes, focusing on posture", date: "2026-12-27" },
            { type: "Portfolio", drill: "Picked my 5 best photos", date: "2026-12-26" },
      ],
};
