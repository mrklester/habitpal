import NotesSection from "../../components/Notes/NotesSection";
import type { HabitNote, NotesSource, SavedNote } from "../../components/Notes/types";
import { useAddHabitNote, useHabitNotes, useUpdateHabitNote } from "../../hooks/HabitRepository";

/** The notes of any habit that uses the shared notes table. */
const HabitNotes = ({ source }: { source: NotesSource }) => {
      const { data = [], isPending, isLoadingError } = useHabitNotes(source.slug);
      const { mutateAsync: addNote } = useAddHabitNote(source.slug);
      const { mutateAsync: updateNote } = useUpdateHabitNote(source.slug);

      const handleAdd = async (note: HabitNote) => {
            await addNote(note);
      };

      const handleEdit = async (note: SavedNote) => {
            await updateNote(note);
      };

      return <NotesSection source={source} notes={data} onAdd={handleAdd} onEdit={handleEdit} loading={isPending} loadFailed={isLoadingError} />;
};

export default HabitNotes;
