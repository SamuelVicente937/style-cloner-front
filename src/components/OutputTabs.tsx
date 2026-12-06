import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { renderTokensCss, renderTokensJson } from '../lib/tokens';
import type { Analysis } from '../types/analysis.types';

interface OutputTabsProps {
  analysis: Analysis;
}

const FILES = {
  CSS: 'tokens.css',
  JSON: 'tokens.json',
} as const;

type TokenFile = (typeof FILES)[keyof typeof FILES];

const FILE_ORDER: TokenFile[] = [FILES.CSS, FILES.JSON];

const CSS_DECLARATION = /^(\s*)(--[\w-]+)(: )(.*)(;)$/;
const CSS_COMMENT = /^(\s*)(\/\*.*\*\/)$/;
const JSON_PROPERTY = /^(\s*)("(?:[^"\\]|\\.)*")(: )(.*)$/;

/** Lightweight highlighting: wraps names, values and comments; text stays identical. */
function highlightLine(line: string): ReactNode {
  const comment = CSS_COMMENT.exec(line);
  if (comment) {
    return (
      <>
        {comment[1]}
        <span className="tok-comment">{comment[2]}</span>
      </>
    );
  }

  const declaration = CSS_DECLARATION.exec(line) ?? JSON_PROPERTY.exec(line);
  if (declaration) {
    const [, indent, name, separator, value, end = ''] = declaration;
    return (
      <>
        {indent}
        <span className="tok-name">{name}</span>
        {separator}
        <span className="tok-value">{value}</span>
        {end}
      </>
    );
  }

  return line;
}

function CodeBlock({ code }: { code: string }) {
  const lines = code.split('\n');
  return (
    <pre className="code-block">
      <code>
        {lines.map((line, index) => (
          <span key={index}>
            {highlightLine(line)}
            {index < lines.length - 1 ? '\n' : ''}
          </span>
        ))}
      </code>
    </pre>
  );
}

export function OutputTabs({ analysis }: OutputTabsProps) {
  const [selected, setSelected] = useState<TokenFile>(FILES.CSS);
  const [copyStatus, setCopyStatus] = useState('');
  const tabRefs = useRef(new Map<TokenFile, HTMLButtonElement>());
  const baseId = useId();
  const headingId = `${baseId}-heading`;

  const contents: Record<TokenFile, string> = {
    [FILES.CSS]: renderTokensCss(analysis),
    [FILES.JSON]: renderTokensJson(analysis),
  };

  const select = (file: TokenFile) => {
    setSelected(file);
    setCopyStatus('');
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (step === undefined) return;
    event.preventDefault();
    const index = FILE_ORDER.indexOf(selected);
    const next = FILE_ORDER[(index + step + FILE_ORDER.length) % FILE_ORDER.length];
    select(next);
    tabRefs.current.get(next)?.focus();
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contents[selected]);
      setCopyStatus(`Copied ${selected}`);
    } catch {
      setCopyStatus("Couldn't copy. Select the code and copy it manually.");
    }
  };

  return (
    <section className="result-section" aria-labelledby={headingId}>
      <h2 id={headingId}>Generated files</h2>
      <div className="tabs-bar">
        <div
          className="tabs"
          role="tablist"
          aria-labelledby={headingId}
          onKeyDown={handleKeyDown}
        >
          {FILE_ORDER.map((file) => (
            <button
              key={file}
              ref={(node) => {
                if (node) tabRefs.current.set(file, node);
                else tabRefs.current.delete(file);
              }}
              id={`${baseId}-tab-${file}`}
              className="tab"
              type="button"
              role="tab"
              aria-selected={selected === file}
              aria-controls={`${baseId}-panel`}
              tabIndex={selected === file ? 0 : -1}
              onClick={() => select(file)}
            >
              {file}
            </button>
          ))}
        </div>
        <button className="copy-button" type="button" onClick={copy}>
          Copy {selected}
        </button>
      </div>
      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${selected}`}
        tabIndex={0}
      >
        <CodeBlock code={contents[selected]} />
      </div>
      <p className="copy-status" role="status">
        {copyStatus}
      </p>
    </section>
  );
}
