import { authClient } from "./auth-client";

export async function apiFetch(path, options = {}) {
  let token = null;
  try {
    const { data } = await authClient.token();
    token = data?.token;
  } catch {}

  return fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
}