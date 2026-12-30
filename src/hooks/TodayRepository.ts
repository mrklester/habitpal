import { useQuery } from "@tanstack/react-query";
import { endpoints } from "../api/endpoints";
import { request } from "../api/request";
import type { TodayItems } from "../features/Today/types";
import { getDayRange } from "../utils/days";

/** Loads the notes and activities of all habits for one day, given as YYYY-MM-DD. */
export const useTodayItems = (day: string) =>
      useQuery({
            queryKey: ["today", day],
            queryFn: () => {
                  const { from, to } = getDayRange(day);
                  return request<TodayItems>(endpoints.today(day, from, to));
            },
      });
