/** Base address of the HabitPal API. Set VITE_API_URL to use a different server. */
export const API_BASE_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5080"}/api`;

/** Every API path the app uses, relative to the base address. */
export const endpoints = {
      login: "/auth/login",
      aiHabitNotes: "/ai/notes",
      aiHabitNote: (id: number) => `/ai/notes/${id}`,
      basketballActivities: "/basketball/activities",
      basketballActivity: (id: number) => `/basketball/activities/${id}`,
      modelingActivities: "/modeling/activities",
      modelingActivity: (id: number) => `/modeling/activities/${id}`,
      books: "/reading/books",
      bookNotes: (bookId: number) => `/reading/books/${bookId}/notes`,
      bookNote: (bookId: number, id: number) => `/reading/books/${bookId}/notes/${id}`,
      habitGoals: "/goals",
      habitGoal: (slug: string) => `/goals/${slug}`,
      habitNotes: (slug: string) => `/habits/${slug}/notes`,
      habitNote: (slug: string, id: number) => `/habits/${slug}/notes/${id}`,
      habitActivities: (slug: string) => `/habits/${slug}/activities`,
      habitActivity: (slug: string, id: number) => `/habits/${slug}/activities/${id}`,
      spiritualNotes: "/spiritual/notes",
      spiritualNote: (id: number) => `/spiritual/notes/${id}`,
      today: (date: string, from: string, to: string) => `/today?${new URLSearchParams({ date, from, to })}`,
};
