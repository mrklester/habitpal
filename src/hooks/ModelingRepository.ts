import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { endpoints } from "../api/endpoints";
import { post, put, request } from "../api/request";
import type { Activity, SavedActivity } from "../components/Activities/types";

const modelingActivitiesKey = ["modeling-activities"];

/** Loads the modeling activities from the database, newest first. */
export const useModelingActivities = () =>
      useQuery({
            queryKey: modelingActivitiesKey,
            queryFn: () => request<Activity[]>(endpoints.modelingActivities),
      });

/** Saves a modeling activity in the database, then reloads the list. */
export const useAddModelingActivity = () => {
      const queryClient = useQueryClient();

      return useMutation({
            mutationFn: ({ type, drill, date, impact }: Activity) => post<Activity>(endpoints.modelingActivities, { type, drill, date, impact }),
            onSuccess: () => queryClient.invalidateQueries({ queryKey: modelingActivitiesKey }),
      });
};

/** Updates a modeling activity in the database, then reloads the list. */
export const useUpdateModelingActivity = () => {
      const queryClient = useQueryClient();

      return useMutation({
            mutationFn: ({ id, type, drill, date, impact }: SavedActivity) => put<Activity>(endpoints.modelingActivity(id), { type, drill, date, impact }),
            onSuccess: () => queryClient.invalidateQueries({ queryKey: modelingActivitiesKey }),
      });
};
