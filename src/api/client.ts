/** A failed request. `status` is 0 when the server could not be reached. */
export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string | undefined,
    readonly correlationId: string,
  ) {
    super(`Request failed (${status})`);
  }
}

interface RequestOptions {
  method?: "GET" | "POST";
  body?: unknown;
  idempotencyKey?: string;
}

export async function request<T>(
  path: string,
  { method = "GET", body, idempotencyKey }: RequestOptions = {},
): Promise<{ data: T; correlationId: string }> {
  const correlationId = crypto.randomUUID();
  const headers: Record<string, string> = { "X-Correlation-Id": correlationId };
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (idempotencyKey) headers["Idempotency-Key"] = idempotencyKey;

  let response: Response;
  let json: unknown;
  try {
    response = await fetch(path, {
      method,
      headers,
      credentials: "same-origin",
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    json = await response.json().catch(() => undefined);
  } catch {
    throw new ApiError(0, undefined, correlationId);
  }
  if (!response.ok || json === undefined) {
    const code = (json as { code?: string } | undefined)?.code;
    throw new ApiError(response.ok ? 0 : response.status, code, correlationId);
  }
  return { data: json as T, correlationId };
}
