import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { endpoints } from "../api/endpoints";
import { post, put, request } from "../api/request";
import type { HabitNote, SavedNote } from "../components/Notes/types";

const spiritualNotesKey = ["spiritual-notes"];

/** Loads the spiritual notes from the database, newest first. */
export const useSpiritualNotes = () =>
      useQuery({
            queryKey: spiritualNotesKey,
            queryFn: () => request<HabitNote[]>(endpoints.spiritualNotes),
      });

/** Saves a spiritual note in the database, then reloads the list. */
export const useAddSpiritualNote = () => {
      const queryClient = useQueryClient();

      return useMutation({
            mutationFn: ({ category, title, description, impact }: HabitNote) => post<HabitNote>(endpoints.spiritualNotes, { category, title, description, impact }),
            onSuccess: () => queryClient.invalidateQueries({ queryKey: spiritualNotesKey }),
      });
};

/** Updates a spiritual note in the database, then reloads the list. */
export const useUpdateSpiritualNote = () => {
      const queryClient = useQueryClient();

      return useMutation({
            mutationFn: ({ id, category, title, description, impact }: SavedNote) => put<HabitNote>(endpoints.spiritualNote(id), { category, title, description, impact }),
            onSuccess: () => queryClient.invalidateQueries({ queryKey: spiritualNotesKey }),
      });
};
