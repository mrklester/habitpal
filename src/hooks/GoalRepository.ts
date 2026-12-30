import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { endpoints } from "../api/endpoints";
import { put, request } from "../api/request";

interface HabitGoal {
      habitSlug: string;
      goal: string;
}

const habitGoalsKey = ["habit-goals"];

/** Loads the goals of all habits. Habits without a goal are left out. */
export const useHabitGoals = () =>
      useQuery({
            queryKey: habitGoalsKey,
            queryFn: () => request<HabitGoal[]>(endpoints.habitGoals),
      });

/** Sets the habit's goal in the database, replacing the old one, then reloads the goals. */
export const useSaveHabitGoal = (slug: string) => {
      const queryClient = useQueryClient();

      return useMutation({
            mutationFn: (goal: string) => put<HabitGoal>(endpoints.habitGoal(slug), { goal }),
            onSuccess: () => queryClient.invalidateQueries({ queryKey: habitGoalsKey }),
      });
};
