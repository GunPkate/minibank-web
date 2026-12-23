import { ApiError } from "./client";

const failures: Record<string, string> = {
  INSUFFICIENT_FUNDS: "Not enough money in the account",
  ACCOUNT_FROZEN: "The account is frozen",
  ACCOUNT_NOT_FOUND: "No account with that number",
  ACCOUNT_SERVICE_CIRCUIT_OPEN:
    "Service briefly unavailable, try again in a minute",
  ACCOUNT_SERVICE_UNAVAILABLE:
    "Service briefly unavailable, try again in a minute",
};

/** Why a transfer failed, in plain words. Never shows the code itself. */
export function failureReason(code: string | undefined) {
  return (code && failures[code]) || "The bank could not complete it";
}

/** What to tell the customer about a failed request (FR-40). */
export function errorMessage(error: unknown) {
  if (error instanceof ApiError) {
    if (error.status === 401)
      return "Your session has expired. Sign in again to continue.";
    if (error.status === 403) return "You can't do this with this account.";
    if (error.code === "REQUEST_IN_PROGRESS")
      return "This transfer is already being processed. Check your transfers in a moment.";
    if (error.code === "IDEMPOTENCY_KEY_REUSED")
      return "This transfer can't be sent again. Start a new transfer.";
  }
  return "Something went wrong on our side. Your money is safe. Try again in a minute.";
}
