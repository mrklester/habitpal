import { ApiError } from "./ApiError";
import { API_BASE_URL } from "./endpoints";
import { getToken, logOut } from "./session";

/** Calls the HabitPal API and returns the JSON response. Throws when the request fails. */
export const request = async <T,>(endpoint: string, init?: RequestInit): Promise<T> => {
      const token = getToken();
      const headers = new Headers(init?.headers);
      if (token) headers.set("Authorization", `Bearer ${token}`);

      const response = await fetch(`${API_BASE_URL}${endpoint}`, { ...init, headers });
      // The login expired. Skipped when the user has logged in again since this request started.
      if (response.status === 401 && token && token === getToken()) logOut();
      if (!response.ok) throw new ApiError(endpoint, response.status);
      return response.json() as Promise<T>;
};

const sendJson = <T,>(method: string, endpoint: string, body: unknown) =>
      request<T>(endpoint, {
            method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
      });

/** Creates something, sending the body as JSON. */
export const post = <T,>(endpoint: string, body: unknown) => sendJson<T>("POST", endpoint, body);

/** Updates something, sending the body as JSON. */
export const put = <T,>(endpoint: string, body: unknown) => sendJson<T>("PUT", endpoint, body);
