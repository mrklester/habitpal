import { useMutation } from "@tanstack/react-query";
import { endpoints } from "../api/endpoints";
import { post } from "../api/request";
import { logIn } from "../api/session";

interface Credentials {
      username: string;
      password: string;
}

/** Checks the username and password, then keeps the user logged in on this device. */
export const useLogin = () =>
      useMutation({
            mutationFn: (credentials: Credentials) => post<{ token: string }>(endpoints.login, credentials),
            onSuccess: ({ token }) => logIn(token),
      });
