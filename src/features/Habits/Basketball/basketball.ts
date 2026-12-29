import { MdSportsBasketball } from "react-icons/md";
import type { Habit } from "../types";

export const basketball: Habit = {
      slug: "basketball",
      title: "Basketball",
      description: "Practice, play and stay active",
      introduction: "Get on the court regularly to stay fit, sharpen your skills and have fun.",
      icon: MdSportsBasketball,
      colorPalette: "orange",
      activityTypes: ["Shooting", "Dribbling", "Passing", "Defense", "Conditioning", "Game"],
      activityField: { label: "Drill", placeholder: "e.g. 50 free throws" },
      activities: [
            { type: "Shooting", drill: "50 free throws", date: "2026-12-28" },
            { type: "Dribbling", drill: "Figure-eight dribble, 3 sets", date: "2026-12-27" },
      ],
};
