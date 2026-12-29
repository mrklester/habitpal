export interface Activity {
      /** Set when the activity is saved in the database. */
      id?: number;
      type: string;
      /** What was done. */
      drill: string;
      /** The day it was done, as YYYY-MM-DD. */
      date: string;
      /** How much it helped, from 1 to 5. 0 means not rated yet. */
      impact?: number;
}

/** An activity that is saved in the database, so it can be edited. */
export type SavedActivity = Activity & { id: number };

/** Anything that can own a list of activities, such as a habit. */
export interface ActivitiesSource {
      /** Identifies the saved activities in this browser, so changing it hides existing ones. */
      slug: string;
      colorPalette: string;
      activityTypes?: string[];
      /** Wording of the form field that describes what was done. */
      activityField?: { label: string; placeholder: string };
}
