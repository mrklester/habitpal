import { API_BASE_URL } from "./endpoints";

/** Calls the HabitPal API and returns the JSON response. Throws when the request fails. */
export const request = async <T,>(endpoint: string, init?: RequestInit): Promise<T> => {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, init);
      if (!response.ok) throw new Error(`Request to ${endpoint} failed with status ${response.status}`);
      return response.json() as Promise<T>;
};

/** Sends the body as JSON. */
export const post = <T,>(endpoint: string, body: unknown) =>
      request<T>(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
      });
