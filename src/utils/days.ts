/** The day in the user's time zone, as YYYY-MM-DD. */
const toDay = (date: Date) => date.toLocaleDateString("en-CA");

export const getToday = () => toDay(new Date());

const getYesterday = () => {
      const date = new Date();
      date.setDate(date.getDate() - 1);
      return toDay(date);
};

/** The user's day for an ISO date and time, or undefined when it's missing or invalid. */
export const getDay = (dateTime?: string) => {
      const date = new Date(dateTime ?? "");
      return Number.isNaN(date.getTime()) ? undefined : toDay(date);
};

/** "Today", "Yesterday" or a date like "December 28, 2026". Days that aren't known are "Earlier". */
export const formatDay = (day?: string) => {
      if (!day) return "Earlier";
      if (day === getToday()) return "Today";
      if (day === getYesterday()) return "Yesterday";
      return new Date(`${day}T00:00`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
};
