import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { endpoints } from "../api/endpoints";
import { post, put, request } from "../api/request";
import type { Activity, SavedActivity } from "../components/Activities/types";

const basketballActivitiesKey = ["basketball-activities"];

/** Loads the basketball activities from the database, newest first. */
export const useBasketballActivities = () =>
      useQuery({
            queryKey: basketballActivitiesKey,
            queryFn: () => request<Activity[]>(endpoints.basketballActivities),
      });

/** Saves a basketball activity in the database, then reloads the list. */
export const useAddBasketballActivity = () => {
      const queryClient = useQueryClient();

      return useMutation({
            mutationFn: ({ type, drill, date, impact }: Activity) => post<Activity>(endpoints.basketballActivities, { type, drill, date, impact }),
            onSuccess: () => queryClient.invalidateQueries({ queryKey: basketballActivitiesKey }),
      });
};

/** Updates a basketball activity in the database, then reloads the list. */
export const useUpdateBasketballActivity = () => {
      const queryClient = useQueryClient();

      return useMutation({
            mutationFn: ({ id, type, drill, date, impact }: SavedActivity) => put<Activity>(endpoints.basketballActivity(id), { type, drill, date, impact }),
            onSuccess: () => queryClient.invalidateQueries({ queryKey: basketballActivitiesKey }),
      });
};
