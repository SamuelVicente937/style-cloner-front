const DEFAULT_API_URL = 'http://localhost:3000';

/** Backend origin, without a trailing slash. */
export const API_URL = (import.meta.env.VITE_API_URL ?? DEFAULT_API_URL).replace(
  /\/+$/,
  '',
);

/** Resolves a backend-relative path (such as `downloadUrl`) against the API origin. */
export function resolveApiUrl(path: string): string {
  return new URL(path, `${API_URL}/`).toString();
}
