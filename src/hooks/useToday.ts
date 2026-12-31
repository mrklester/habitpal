import { useEffect, useState } from "react";
import { getToday } from "../utils/days";

/** Today as YYYY-MM-DD. Checked again when the user returns, in case the page was left open overnight. */
export const useToday = () => {
      const [today, setToday] = useState(getToday);

      useEffect(() => {
            const checkDay = () => setToday(getToday());
            document.addEventListener("visibilitychange", checkDay);
            return () => document.removeEventListener("visibilitychange", checkDay);
      }, []);

      return today;
};
