import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { endpoints } from "../api/endpoints";
import { post, put, request } from "../api/request";
import type { Activity, SavedActivity } from "../components/Activities/types";
import type { HabitNote, SavedNote } from "../components/Notes/types";

// For habits that share the same tables, such as Elder and Motor. The slug says which habit.
const habitNotesKey = (slug: string) => ["habit-notes", slug];
const habitActivitiesKey = (slug: string) => ["habit-activities", slug];

/** Loads the habit's notes from the database, newest first. */
export const useHabitNotes = (slug: string) =>
      useQuery({
            queryKey: habitNotesKey(slug),
            queryFn: () => request<HabitNote[]>(endpoints.habitNotes(slug)),
      });

/** Saves a note for the habit in the database, then reloads the list. */
export const useAddHabitNote = (slug: string) => {
      const queryClient = useQueryClient();

      return useMutation({
            mutationFn: ({ category, title, description, impact }: HabitNote) => post<HabitNote>(endpoints.habitNotes(slug), { category, title, description, impact }),
            onSuccess: () => queryClient.invalidateQueries({ queryKey: habitNotesKey(slug) }),
      });
};

/** Updates a note of the habit in the database, then reloads the list. */
export const useUpdateHabitNote = (slug: string) => {
      const queryClient = useQueryClient();

      return useMutation({
            mutationFn: ({ id, category, title, description, impact }: SavedNote) => put<HabitNote>(endpoints.habitNote(slug, id), { category, title, description, impact }),
            onSuccess: () => queryClient.invalidateQueries({ queryKey: habitNotesKey(slug) }),
      });
};

/** Loads the habit's activities from the database, newest first. */
export const useHabitActivities = (slug: string) =>
      useQuery({
            queryKey: habitActivitiesKey(slug),
            queryFn: () => request<Activity[]>(endpoints.habitActivities(slug)),
      });

/** Saves an activity for the habit in the database, then reloads the list. */
export const useAddHabitActivity = (slug: string) => {
      const queryClient = useQueryClient();

      return useMutation({
            mutationFn: ({ type, drill, date, impact }: Activity) => post<Activity>(endpoints.habitActivities(slug), { type, drill, date, impact }),
            onSuccess: () => queryClient.invalidateQueries({ queryKey: habitActivitiesKey(slug) }),
      });
};

/** Updates an activity of the habit in the database, then reloads the list. */
export const useUpdateHabitActivity = (slug: string) => {
      const queryClient = useQueryClient();

      return useMutation({
            mutationFn: ({ id, type, drill, date, impact }: SavedActivity) => put<Activity>(endpoints.habitActivity(slug, id), { type, drill, date, impact }),
            onSuccess: () => queryClient.invalidateQueries({ queryKey: habitActivitiesKey(slug) }),
      });
};
