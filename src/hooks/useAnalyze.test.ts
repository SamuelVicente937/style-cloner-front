import { act, renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { analysisFixture } from '../test/fixtures';
import { useAnalyze } from './useAnalyze';

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

describe('useAnalyze', () => {
  it('posts the URL to the analyze endpoint and stores the analysis', async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse(analysisFixture));
    vi.stubGlobal('fetch', fetchMock);
    const { result } = renderHook(() => useAnalyze());

    await act(() => result.current.analyze('https://example.com'));

    expect(fetchMock).toHaveBeenCalledWith(
      'http://localhost:3000/api/analyze',
      expect.objectContaining({
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: 'https://example.com' }),
      }),
    );
    expect(result.current.result).toEqual(analysisFixture);
    expect(result.current.error).toBeNull();
    expect(result.current.loading).toBe(false);
  });

  it('exposes loading while the request is pending', async () => {
    let resolveFetch: (response: Response) => void = () => {};
    vi.stubGlobal(
      'fetch',
      vi.fn(
        () =>
          new Promise<Response>((resolve) => {
            resolveFetch = resolve;
          }),
      ),
    );
    const { result } = renderHook(() => useAnalyze());

    let pending: Promise<void> = Promise.resolve();
    act(() => {
      pending = result.current.analyze('https://example.com');
    });
    expect(result.current.loading).toBe(true);

    await act(async () => {
      resolveFetch(jsonResponse(analysisFixture));
      await pending;
    });
    expect(result.current.loading).toBe(false);
  });

  it('shows the backend error message when the API rejects the request', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        jsonResponse(
          { statusCode: 502, message: 'Groq request failed', error: 'Bad Gateway' },
          502,
        ),
      ),
    );
    const { result } = renderHook(() => useAnalyze());

    await act(() => result.current.analyze('https://example.com'));

    expect(result.current.error).toBe(
      "Couldn't analyze that site: Groq request failed",
    );
    expect(result.current.result).toBeNull();
  });

  it('falls back to the HTTP status when the error body has no message', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(new Response('oops', { status: 500 })),
    );
    const { result } = renderHook(() => useAnalyze());

    await act(() => result.current.analyze('https://example.com'));

    expect(result.current.error).toBe(
      "Couldn't analyze that site: the server responded with status 500.",
    );
  });

  it('explains how to fix an unreachable API', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));
    const { result } = renderHook(() => useAnalyze());

    await act(() => result.current.analyze('https://example.com'));

    expect(result.current.error).toBe(
      "Couldn't reach the Style-Cloner API at http://localhost:3000. Check that the backend is running.",
    );
    expect(result.current.loading).toBe(false);
  });

  it('clears the previous result and error when a new analysis starts', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(jsonResponse(analysisFixture))
      .mockReturnValueOnce(new Promise<Response>(() => {}));
    vi.stubGlobal('fetch', fetchMock);
    const { result } = renderHook(() => useAnalyze());
    await act(() => result.current.analyze('https://example.com'));

    act(() => {
      void result.current.analyze('https://other.example');
    });

    expect(result.current.result).toBeNull();
    expect(result.current.error).toBeNull();
    expect(result.current.loading).toBe(true);
  });

  it('ignores a slower earlier response once a newer analysis was requested', async () => {
    const resolvers: Array<(response: Response) => void> = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(
        () =>
          new Promise<Response>((resolve) => {
            resolvers.push(resolve);
          }),
      ),
    );
    const { result } = renderHook(() => useAnalyze());
    const newer = { ...analysisFixture, url: 'https://newer.example' };

    act(() => {
      void result.current.analyze('https://older.example');
      void result.current.analyze('https://newer.example');
    });
    await act(async () => {
      resolvers[1](jsonResponse(newer));
    });
    await waitFor(() => expect(result.current.result).toEqual(newer));

    await act(async () => {
      resolvers[0](jsonResponse(analysisFixture));
    });

    expect(result.current.result).toEqual(newer);
    expect(result.current.loading).toBe(false);
  });
});
