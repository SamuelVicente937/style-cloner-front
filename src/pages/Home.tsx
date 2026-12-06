import { useState } from 'react';
import { useAnalyze } from '../hooks/useAnalyze';
import { UrlInput } from '../components/UrlInput';
import { PalettePreview } from '../components/PalettePreview';
import { TypographyPreview } from '../components/TypographyPreview';
import { OutputTabs } from '../components/OutputTabs';
import { DownloadButton } from '../components/DownloadButton';

export function Home() {
  const { analyze, result, loading, error } = useAnalyze();
  const [requestedUrl, setRequestedUrl] = useState('');

  const handleSubmit = (url: string) => {
    setRequestedUrl(url);
    void analyze(url);
  };

  return (
    <main className="page">
      <header className="intro">
        <p className="wordmark">Style-Cloner</p>
        <h1>Lift the look of any website.</h1>
        <p className="lede">
          Paste a URL. Style-Cloner reads the page’s colors, type, spacing and shadows, and
          hands them back as ready-to-use CSS variables.
        </p>
        <UrlInput onSubmit={handleSubmit} loading={loading} />
      </header>

      <div className="feedback" aria-live="polite">
        {loading && (
          <p className="progress">
            Reading styles from {requestedUrl}. This can take up to a minute.
          </p>
        )}
      </div>
      {error && (
        <p role="alert" className="error-banner">
          {error}
        </p>
      )}

      {result && (
        <article className="results">
          <p className="results-source">
            Styles from <span className="results-url">{result.url}</span>
          </p>
          <PalettePreview palette={result.palette} />
          <TypographyPreview typography={result.typography} />
          <OutputTabs analysis={result} />
          <DownloadButton url={result.downloadUrl} />
        </article>
      )}
    </main>
  );
}
