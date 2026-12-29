import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { endpoints } from "../api/endpoints";
import { post, request } from "../api/request";
import type { Activity } from "../components/Activities/types";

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
            mutationFn: ({ type, drill, date }: Activity) => post<Activity>(endpoints.basketballActivities, { type, drill, date }),
            onSuccess: () => queryClient.invalidateQueries({ queryKey: basketballActivitiesKey }),
      });
};
