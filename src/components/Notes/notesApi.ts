import type { HabitNote } from "./types";
import { request } from "../../utils/api";

/** Loads the notes saved in the database, newest first. */
export const fetchNotes = (path: string, signal: AbortSignal) => request<HabitNote[]>(path, { signal });

/** Saves the note in the database and returns it as stored. */
export const createNote = (path: string, { title, description }: HabitNote) =>
      request<HabitNote>(path, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, description }),
      });
