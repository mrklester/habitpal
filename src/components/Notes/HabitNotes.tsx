import { useState } from "react";
import type { HabitNote, NotesSource } from "./types";
import { loadSavedNotes, saveNote } from "./savedNotes";
import NotesSection from "./NotesSection";

/** Notes saved in this browser. */
const HabitNotes = ({ source }: { source: NotesSource }) => {
      const [savedNotes, setSavedNotes] = useState(() => loadSavedNotes(source.slug));

      const handleAdd = async (note: HabitNote) => {
            setSavedNotes(saveNote(source.slug, { ...note, createdAt: new Date().toISOString() }));
      };

      return <NotesSection source={source} notes={[...savedNotes, ...(source.notes ?? [])]} onAdd={handleAdd} />;
};

export default HabitNotes;
