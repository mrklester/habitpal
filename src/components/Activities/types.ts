export interface Activity {
      type: string;
      /** What was done. Saved in the browser under this name, so renaming it hides existing activities. */
      drill: string;
      /** The day it was done, as YYYY-MM-DD. */
      date: string;
}

/** Anything that can own a list of activities, such as a habit. */
export interface ActivitiesSource {
      /** Identifies the saved activities in this browser, so changing it hides existing ones. */
      slug: string;
      colorPalette: string;
      activities?: Activity[];
      activityTypes?: string[];
      /** Wording of the form field that describes what was done. */
      activityField?: { label: string; placeholder: string };
}
