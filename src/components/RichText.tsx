import { Fragment, type ReactNode } from 'react';

/** markdown-lite: абзацы через пустую строку, **жирный**, *курсив* (примеры в объяснениях), списки «- ». Без HTML — безопасно. */
function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\*[^*\s][^*]*\*)/g).map((part, i) => {
    if (part.length > 4 && part.startsWith('**') && part.endsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.length > 2 && part.startsWith('*') && part.endsWith('*') && !part.startsWith('**')) return <em key={i}>{part.slice(1, -1)}</em>;
    return <Fragment key={i}>{part}</Fragment>;
  });
}

export function RichText({ text }: { text: string }) {
  const blocks = text.trim().split(/\n\s*\n/);
  return (
    <>
      {blocks.map((block, i) => {
        const lines = block.split('\n').map(l => l.trim());
        if (lines.every(l => /^[-•]\s/.test(l))) {
          return (
            <ul key={i}>
              {lines.map((l, j) => (
                <li key={j}>{inline(l.replace(/^[-•]\s/, ''))}</li>
              ))}
            </ul>
          );
        }
        const listStart = lines.findIndex(l => /^[-•]\s/.test(l));
        if (listStart > 0 && lines.slice(listStart).every(l => /^[-•]\s/.test(l))) {
          return (
            <Fragment key={i}>
              <p>{inline(lines.slice(0, listStart).join(' '))}</p>
              <ul>
                {lines.slice(listStart).map((l, j) => (
                  <li key={j}>{inline(l.replace(/^[-•]\s/, ''))}</li>
                ))}
              </ul>
            </Fragment>
          );
        }
        return <p key={i}>{inline(lines.join(' '))}</p>;
      })}
    </>
  );
}
