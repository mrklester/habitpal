import { useState } from "react";
import NotesSection from "../../../components/Notes/NotesSection";
import { loadSavedNotes } from "../../../components/Notes/savedNotes";
import type { HabitNote, NotesSource, SavedNote } from "../../../components/Notes/types";
import { useAddSpiritualNote, useUpdateSpiritualNote, useSpiritualNotes } from "../../../hooks/SpiritualRepository";

/** The Spiritual habit's notes, saved in the database. */
const SpiritualNotes = ({ source }: { source: NotesSource }) => {
      const { data = [], isPending, isLoadingError } = useSpiritualNotes();
      const { mutateAsync: addNote } = useAddSpiritualNote();
      const { mutateAsync: updateNote } = useUpdateSpiritualNote();
      // Notes saved in this browser before they were stored in the database.
      const [olderNotes] = useState(() => loadSavedNotes(source.slug));

      const handleAdd = async (note: HabitNote) => {
            await addNote(note);
      };

      const handleEdit = async (note: SavedNote) => {
            await updateNote(note);
      };

      return <NotesSection source={source} notes={[...data, ...olderNotes]} onAdd={handleAdd} onEdit={handleEdit} loading={isPending} loadFailed={isLoadingError} />;
};

export default SpiritualNotes;
