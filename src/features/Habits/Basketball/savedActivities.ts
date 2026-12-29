import type { Activity } from "./types";
import { loadList, saveList } from "../../../utils/storage";

const storageKey = (slug: string) => `habitpal:activities:${slug}`;

const isActivity = (value: unknown): value is Activity => {
      const activity = value as Activity | null;
      return typeof activity?.type === "string" && typeof activity.drill === "string" && /^\d{4}-\d{2}-\d{2}$/.test(activity.date);
};

export const loadSavedActivities = (slug: string) => loadList(storageKey(slug), isActivity);

/** Saves the activity in this browser and returns the updated list. */
export const saveActivity = (slug: string, activity: Activity): Activity[] => {
      const activities = [activity, ...loadSavedActivities(slug)];
      saveList(storageKey(slug), activities);
      return activities;
};
