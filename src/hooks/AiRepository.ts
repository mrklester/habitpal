import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { endpoints } from "../api/endpoints";
import { post, put, request } from "../api/request";
import type { HabitNote, SavedNote } from "../components/Notes/types";

const aiNotesKey = ["ai-notes"];

/** Loads the AI notes from the database, newest first.reload */
export const useAiNotes = () =>
      useQuery({
            queryKey: aiNotesKey,
            queryFn: () => request<HabitNote[]>(endpoints.aiHabitNotes),
      });

/** Saves an AI note in the database, then reloads the list. */
export const useAddAiNote = () => {
      const queryClient = useQueryClient();

      return useMutation({
            mutationFn: ({ title, description, impact }: HabitNote) => post<HabitNote>(endpoints.aiHabitNotes, { title, description, impact }),
            onSuccess: () => queryClient.invalidateQueries({ queryKey: aiNotesKey }),
      });
};

/** Updates an AI note in the database, then reloads the list. */
export const useUpdateAiNote = () => {
      const queryClient = useQueryClient();

      return useMutation({
            mutationFn: ({ id, title, description, impact }: SavedNote) => put<HabitNote>(endpoints.aiHabitNote(id), { title, description, impact }),
            onSuccess: () => queryClient.invalidateQueries({ queryKey: aiNotesKey }),
      });
};
