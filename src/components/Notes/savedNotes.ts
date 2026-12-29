import type { HabitNote } from "./types";
import { loadList, saveList } from "../../utils/storage";

const storageKey = (slug: string) => `habitpal:notes:${slug}`;

const isNote = (value: unknown): value is HabitNote => {
      const note = value as HabitNote | null;
      return typeof note?.title === "string" && typeof note.description === "string";
};

export const loadSavedNotes = (slug: string) => loadList(storageKey(slug), isNote);

/** True when the note was created within the last given number of days. */
export const isRecent = (note: HabitNote, days: number) => Date.now() - Date.parse(note.createdAt ?? "") < days * 24 * 60 * 60 * 1000;

/** Saves the note in this browser and returns the updated list, newest first. */
export const saveNote = (slug: string, note: HabitNote): HabitNote[] => {
      const notes = [note, ...loadSavedNotes(slug)];
      saveList(storageKey(slug), notes);
      return notes;
};
