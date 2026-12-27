import React from 'react';

/**
 * Highlights exact clue phrases inside a sentence or paragraph.
 * Supports multiple non-overlapping phrases with clean amber/indigo emphasis.
 */
export function renderHighlightedText(
  text: string,
  phrases: string[],
  enabled: boolean,
  variant: 'clue' | 'evidence' = 'clue'
): React.ReactNode {
  if (!enabled || !phrases || phrases.length === 0) {
    return text;
  }

  const validPhrases = phrases.filter((p) => p.trim().length > 0);
  if (validPhrases.length === 0) return text;

  // Escape regex characters and sort longest first
  const escaped = validPhrases
    .map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .sort((a, b) => b.length - a.length);

  const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
  const parts = text.split(regex);

  const className =
    variant === 'clue'
      ? 'highlight-clue'
      : 'highlight-evidence';

  return parts.map((part, idx) => {
    const isMatch = validPhrases.some(
      (p) => p.toLowerCase() === part.toLowerCase()
    );
    if (isMatch) {
      return (
        <mark key={idx} className={className}>
          {part}
        </mark>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

/**
 * Renders Part 6 passage text with clickable/highlighted [131] blank badges
 * AND optional clue phrase highlights.
 */
export function renderPart6Body(
  body: string,
  activeBlankNumber: number,
  cluePhrases: string[],
  showClues: boolean,
  answers: Record<number, string>,
  onSelectBlank: (blankNum: number) => void
): React.ReactNode {
  const tokenRegex = /(\[\d{3}\])/g;
  const segments = body.split(tokenRegex);

  return segments.map((seg, idx) => {
    const match = seg.match(/^\[(\d{3})\]$/);
    if (match) {
      const num = parseInt(match[1], 10);
      const isActive = num === activeBlankNumber;
      const chosen = answers[num];
      return (
        <button
          key={idx}
          type="button"
          onClick={() => onSelectBlank(num)}
          className={`p6-blank-badge ${isActive ? 'active' : ''} ${chosen ? 'answered' : ''}`}
        >
          {num}
          {chosen ? ` (${chosen})` : ''}
        </button>
      );
    }
    return (
      <React.Fragment key={idx}>
        {renderHighlightedText(seg, cluePhrases, showClues, 'clue')}
      </React.Fragment>
    );
  });
}
