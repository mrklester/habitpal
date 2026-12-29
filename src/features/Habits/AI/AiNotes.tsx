import { useState } from "react";
import NotesSection from "../../../components/Notes/NotesSection";
import { loadSavedNotes } from "../../../components/Notes/savedNotes";
import type { HabitNote, NotesSource } from "../../../components/Notes/types";
import { useAddAiNote, useAiNotes } from "../../../hooks/AiRepository";

/** The AI habit's notes, saved in the database. */
const AiNotes = ({ source }: { source: NotesSource }) => {
      const { data = [], isPending, isLoadingError } = useAiNotes();
      const { mutateAsync: addNote } = useAddAiNote();
      // Notes saved in this browser before they were stored in the database.
      const [olderNotes] = useState(() => loadSavedNotes(source.slug));

      const handleAdd = async (note: HabitNote) => {
            await addNote(note);
      };

      return <NotesSection source={source} notes={[...data, ...olderNotes]} onAdd={handleAdd} loading={isPending} loadFailed={isLoadingError} />;
};

export default AiNotes;
