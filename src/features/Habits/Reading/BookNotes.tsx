import NotesSection from "../../../components/Notes/NotesSection";
import type { HabitNote, SavedNote } from "../../../components/Notes/types";
import { useAddBookNote, useBookNotes, useUpdateBookNote } from "../../../hooks/ReadingRepository";

/** One book's notes, saved in the database. */
const BookNotes = ({ bookId, colorPalette }: { bookId: number; colorPalette: string }) => {
      const { data = [], isPending, isLoadingError } = useBookNotes(bookId);
      const { mutateAsync: addNote } = useAddBookNote(bookId);
      const { mutateAsync: updateNote } = useUpdateBookNote(bookId);

      const handleAdd = async (note: HabitNote) => {
            await addNote(note);
      };

      const handleEdit = async (note: SavedNote) => {
            await updateNote(note);
      };

      return <NotesSection source={{ slug: `reading:${bookId}`, colorPalette }} notes={data} onAdd={handleAdd} onEdit={handleEdit} loading={isPending} loadFailed={isLoadingError} />;
};

export default BookNotes;
