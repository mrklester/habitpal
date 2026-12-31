import { useTodayItems } from "../../hooks/TodayRepository";
import { useToday } from "../../hooks/useToday";

/** The slugs of the habits with a note or activity today, or undefined when that isn't known. */
export const useDoneHabits = () => {
      const { data } = useTodayItems(useToday());

      return data && new Set([...data.activities, ...data.notes].map((item) => item.habitSlug));
};
