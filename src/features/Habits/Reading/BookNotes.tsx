import NotesSection from "../../../components/Notes/NotesSection";
import type { HabitNote } from "../../../components/Notes/types";
import { useAddBookNote, useBookNotes } from "../../../hooks/ReadingRepository";

/** One book's notes, saved in the database. */
const BookNotes = ({ bookId, colorPalette }: { bookId: number; colorPalette: string }) => {
      const { data = [], isPending, isLoadingError } = useBookNotes(bookId);
      const { mutateAsync: addNote } = useAddBookNote(bookId);

      const handleAdd = async (note: HabitNote) => {
            await addNote(note);
      };

      return <NotesSection source={{ slug: `reading:${bookId}`, colorPalette }} notes={data} onAdd={handleAdd} loading={isPending} loadFailed={isLoadingError} />;
};

export default BookNotes;
