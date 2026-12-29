import { MdSportsBasketball } from "react-icons/md";
import type { Habit } from "../types";
import BasketballActivities from "./BasketballActivities";

export const basketball: Habit = {
      slug: "basketball",
      title: "Basketball",
      description: "Practice, play and stay active",
      introduction: "Get on the court regularly to stay fit, sharpen your skills and have fun.",
      icon: MdSportsBasketball,
      colorPalette: "orange",
      activityTypes: ["Shooting", "Dribbling", "Passing", "Defense", "Conditioning", "Game"],
      activityField: { label: "Drill", placeholder: "e.g. 50 free throws" },
      activitiesComponent: BasketballActivities,
};
