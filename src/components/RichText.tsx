import { Fragment, type ReactNode } from 'react';

/** markdown-lite: абзацы через пустую строку, **жирный**, списки «- ». Без HTML — безопасно. */
function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> : <Fragment key={i}>{part}</Fragment>,
  );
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
