export interface HabitNote {
      /** Set when the note is saved in the database. */
      id?: number;
      title: string;
      description: string;
      category?: string;
      /** ISO date, set when the note is saved in the app. */
      createdAt?: string;
}

/** Anything that can own a list of notes, such as a habit or a book. */
export interface NotesSource {
      /** Identifies the saved notes in this browser, so changing it hides existing ones. */
      slug: string;
      colorPalette: string;
      notes?: HabitNote[];
      /** API path for the notes. When set, new notes are saved in the database instead of this browser. */
      notesApi?: string;
      /** When set, each note needs a category and the notes can be filtered by it. */
      noteCategories?: string[];
      /** When set, only notes created within this many days are shown. */
      noteDays?: number;
}
