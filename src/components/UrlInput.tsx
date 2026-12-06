import { useId, useState, type FormEvent } from 'react';

interface UrlInputProps {
  onSubmit: (url: string) => void;
  loading: boolean;
}

const INVALID_URL_MESSAGE = 'Enter a website address, like https://example.com.';

/** Returns a normalized http(s) URL, or null when the value is not one. */
function normalizeUrl(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return null;

  const hasScheme = /^[a-z][a-z\d+.-]*:\/\//i.test(trimmed);
  const candidate = hasScheme ? trimmed : `https://${trimmed}`;

  try {
    const url = new URL(candidate);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
    if (!url.hostname.includes('.') && url.hostname !== 'localhost') return null;
    return hasScheme ? trimmed : candidate;
  } catch {
    return null;
  }
}

export function UrlInput({ onSubmit, loading }: UrlInputProps) {
  const [value, setValue] = useState('');
  const [invalid, setInvalid] = useState(false);
  const inputId = useId();
  const errorId = useId();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const url = normalizeUrl(value);
    if (!url) {
      setInvalid(true);
      return;
    }
    onSubmit(url);
  };

  return (
    <form className="url-form" onSubmit={handleSubmit} noValidate>
      <label className="url-label" htmlFor={inputId}>
        Website URL
      </label>
      <div className="url-row">
        <input
          id={inputId}
          className="url-input"
          type="url"
          inputMode="url"
          autoComplete="url"
          spellCheck={false}
          placeholder="https://example.com"
          value={value}
          disabled={loading}
          aria-invalid={invalid}
          aria-describedby={invalid ? errorId : undefined}
          onChange={(event) => {
            setValue(event.target.value);
            setInvalid(false);
          }}
        />
        <button className="url-submit" type="submit" disabled={loading}>
          {loading ? 'Cloning styles…' : 'Clone styles'}
        </button>
      </div>
      {invalid && (
        <p id={errorId} className="field-error">
          {INVALID_URL_MESSAGE}
        </p>
      )}
    </form>
  );
}
