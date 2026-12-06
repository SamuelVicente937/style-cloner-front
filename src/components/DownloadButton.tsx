import { resolveApiUrl } from '../config';

interface DownloadButtonProps {
  /** Backend-relative archive path, as returned in `Analysis.downloadUrl`. */
  url: string;
}

const ARCHIVE_NAME = 'style-tokens.zip';

export function DownloadButton({ url }: DownloadButtonProps) {
  return (
    <div className="download">
      <a className="download-link" href={resolveApiUrl(url)} download={ARCHIVE_NAME}>
        Download {ARCHIVE_NAME}
      </a>
      <p className="download-note">
        The download link expires 15 minutes after the analysis.
      </p>
    </div>
  );
}
