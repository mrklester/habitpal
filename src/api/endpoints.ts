/** Base address of the HabitPal API. Set VITE_API_URL to use a different server. */
export const API_BASE_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5080"}/api`;

/** Every API path the app uses, relative to the base address. */
export const endpoints = {
      login: "/auth/login",
      aiHabitNotes: "/ai/notes",
      aiHabitNote: (id: number) => `/ai/notes/${id}`,
      basketballActivities: "/basketball/activities",
      modelingActivities: "/modeling/activities",
      books: "/reading/books",
      bookNotes: (bookId: number) => `/reading/books/${bookId}/notes`,
      spiritualNotes: "/spiritual/notes",
};
