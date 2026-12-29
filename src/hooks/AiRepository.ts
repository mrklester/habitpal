import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { endpoints } from "../api/endpoints";
import { post, request } from "../api/request";
import type { HabitNote } from "../components/Notes/types";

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
            mutationFn: ({ title, description }: HabitNote) => post<HabitNote>(endpoints.aiHabitNotes, { title, description }),
            onSuccess: () => queryClient.invalidateQueries({ queryKey: aiNotesKey }),
      });
};
