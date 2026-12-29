import { useSyncExternalStore } from "react";
import { queryClient } from "./queryClient";

const tokenKey = "habitpal:token";
const listeners = new Set<() => void>();

const notify = () => listeners.forEach((listener) => listener());

const subscribe = (listener: () => void) => {
      listeners.add(listener);
      // Fires when another tab logs in or out.
      window.addEventListener("storage", listener);
      return () => {
            listeners.delete(listener);
            window.removeEventListener("storage", listener);
      };
};

export const getToken = () => localStorage.getItem(tokenKey);

export const logIn = (token: string) => {
      localStorage.setItem(tokenKey, token);
      notify();
};

/** Forgets the login and everything loaded with it. */
export const logOut = () => {
      localStorage.removeItem(tokenKey);
      notify();
      queryClient.clear();
};

export const useIsLoggedIn = () => useSyncExternalStore(subscribe, getToken) !== null;
