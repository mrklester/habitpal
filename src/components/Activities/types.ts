export interface Activity {
      type: string;
      /** What was done. */
      drill: string;
      /** The day it was done, as YYYY-MM-DD. */
      date: string;
}

/** Anything that can own a list of activities, such as a habit. */
export interface ActivitiesSource {
      /** Identifies the saved activities in this browser, so changing it hides existing ones. */
      slug: string;
      colorPalette: string;
      activityTypes?: string[];
      /** Wording of the form field that describes what was done. */
      activityField?: { label: string; placeholder: string };
}
