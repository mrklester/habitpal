/** Base address of the HabitPal API. Set VITE_API_URL to use a different server. */
export const API_BASE_URL = `${import.meta.env.VITE_API_URL ?? "http://localhost:5080"}/api`;

/** Every API path the app uses, relative to the base address. */
export const endpoints = {
      aiHabitNotes: "/ai-habit-notes",
      modelingActivities: "/modeling-activities",
};
