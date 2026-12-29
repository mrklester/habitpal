const baseUrl = import.meta.env.VITE_API_URL ?? "http://localhost:5080";

/** Calls the HabitPal API and returns the JSON response. Throws when the request fails. */
export const request = async <T,>(path: string, init?: RequestInit): Promise<T> => {
      const response = await fetch(`${baseUrl}/api/${path}`, init);
      if (!response.ok) throw new Error(`Request to ${path} failed with status ${response.status}`);
      return response.json() as Promise<T>;
};
