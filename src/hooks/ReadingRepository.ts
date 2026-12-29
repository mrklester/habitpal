import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { endpoints } from "../api/endpoints";
import { post, request } from "../api/request";
import type { HabitNote } from "../components/Notes/types";
import type { Book, NewBook } from "../features/Habits/Reading/types";

const booksKey = ["books"];
const bookNotesKey = (bookId: number) => ["book-notes", bookId];

/** Loads the books from the database, newest first. */
export const useBooks = () =>
      useQuery({
            queryKey: booksKey,
            queryFn: () => request<Book[]>(endpoints.books),
      });

/** Saves a book in the database, then reloads the list. */
export const useAddBook = () => {
      const queryClient = useQueryClient();

      return useMutation({
            mutationFn: (book: NewBook) => post<Book>(endpoints.books, book),
            onSuccess: () => queryClient.invalidateQueries({ queryKey: booksKey }),
      });
};

/** Loads one book's notes from the database, newest first. */
export const useBookNotes = (bookId: number) =>
      useQuery({
            queryKey: bookNotesKey(bookId),
            queryFn: () => request<HabitNote[]>(endpoints.bookNotes(bookId)),
      });

/** Saves a note for the book in the database, then reloads its notes. */
export const useAddBookNote = (bookId: number) => {
      const queryClient = useQueryClient();

      return useMutation({
            mutationFn: ({ title, description }: HabitNote) => post<HabitNote>(endpoints.bookNotes(bookId), { title, description }),
            onSuccess: () => queryClient.invalidateQueries({ queryKey: bookNotesKey(bookId) }),
      });
};
