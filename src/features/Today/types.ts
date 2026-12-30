import type { SavedActivity } from "../../components/Activities/types";
import type { SavedNote } from "../../components/Notes/types";

export type TodayNote = SavedNote & {
      habitSlug: string;
      /** Set for book notes only. */
      bookId?: number | null;
      bookTitle?: string | null;
};

export type TodayActivity = SavedActivity & { habitSlug: string };

/** Everything recorded today across all habits, newest first. */
export interface TodayItems {
      notes: TodayNote[];
      activities: TodayActivity[];
}
