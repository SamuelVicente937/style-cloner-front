import { useRef, useState } from 'react';
import { API_URL, resolveApiUrl } from '../config';
import type { Analysis } from '../types/analysis.types';

async function readErrorMessage(response: Response): Promise<string> {
  try {
    const body: unknown = await response.json();
    if (typeof body === 'object' && body !== null && 'message' in body) {
      const { message } = body;
      if (typeof message === 'string' && message.length > 0) return message;
      if (Array.isArray(message) && message.length > 0) return message.join(', ');
    }
  } catch {
    // Non-JSON error bodies fall back to the status code below.
  }
  return `the server responded with status ${response.status}.`;
}

export function useAnalyze() {
  const [result, setResult] = useState<Analysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const latestRequest = useRef(0);

  const analyze = async (url: string): Promise<void> => {
    const requestId = ++latestRequest.current;
    const isCurrent = () => requestId === latestRequest.current;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      let response: Response;
      try {
        response = await fetch(resolveApiUrl('/api/analyze'), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ url }),
        });
      } catch {
        if (isCurrent()) {
          setError(
            `Couldn't reach the Style-Cloner API at ${API_URL}. Check that the backend is running.`,
          );
        }
        return;
      }

      if (!response.ok) {
        const message = await readErrorMessage(response);
        if (isCurrent()) setError(`Couldn't analyze that site: ${message}`);
        return;
      }

      const analysis = (await response.json()) as Analysis;
      if (isCurrent()) setResult(analysis);
    } catch {
      if (isCurrent()) {
        setError("Couldn't analyze that site: the server sent an unreadable response.");
      }
    } finally {
      if (isCurrent()) setLoading(false);
    }
  };

  return { analyze, result, loading, error };
}
