/** Thrown when the API answers with an error status. */
export class ApiError extends Error {
      readonly status: number;

      constructor(endpoint: string, status: number) {
            super(`Request to ${endpoint} failed with status ${status}`);
            this.status = status;
      }
}
