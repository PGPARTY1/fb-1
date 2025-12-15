const fallbackBaseUrl = 'http://localhost:4000';

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || fallbackBaseUrl;

export async function postJson<TResponse>(
  path: string,
  body: unknown
): Promise<TResponse> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const errorBody = await res.json().catch(() => ({}));
    const message =
      errorBody?.message || 'Something went wrong. Please try again.';
    throw new Error(message);
  }

  return res.json();
}

