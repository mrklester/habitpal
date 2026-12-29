export interface HabitNote {
      /** Set when the note is saved in the database. */
      id?: number;
      title: string;
      description: string;
      category?: string;
      /** How much it helped, from 1 to 5. 0 means not rated yet. */
      impact?: number;
      /** ISO date, set when the note is saved in the app. */
      createdAt?: string;
}

/** A note that is saved in the database, so it can be edited. */
export type SavedNote = HabitNote & { id: number };

/** Anything that can own a list of notes, such as a habit or a book. */
export interface NotesSource {
      /** Identifies the saved notes in this browser, so changing it hides existing ones. */
      slug: string;
      colorPalette: string;
      /** When set, each note needs a category and the notes can be filtered by it. */
      noteCategories?: string[];
      /** When set, only notes created within this many days are shown. */
      noteDays?: number;
}
