import type { HabitNote } from "./habits";

const storageKey = (slug: string) => `habitpal:notes:${slug}`;

const isNote = (value: unknown): value is HabitNote => {
      const note = value as HabitNote | null;
      return typeof note?.title === "string" && typeof note.description === "string";
};

export const loadSavedNotes = (slug: string): HabitNote[] => {
      try {
            const saved: unknown = JSON.parse(localStorage.getItem(storageKey(slug)) ?? "[]");
            return Array.isArray(saved) ? saved.filter(isNote) : [];
      } catch {
            return [];
      }
};

/** Saves the note in this browser and returns the updated list, newest first. */
export const saveNote = (slug: string, note: HabitNote): HabitNote[] => {
      const notes = [note, ...loadSavedNotes(slug)];
      localStorage.setItem(storageKey(slug), JSON.stringify(notes));
      return notes;
};
