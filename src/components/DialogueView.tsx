import { useState } from 'react';
import type { Dialogue } from '../../content/schema';
import { ListenButton } from './ListenButton';

/** Диалог или текст урока: прослушать целиком или по репликам, перевод — по кнопке */
export function DialogueView({ dialogue }: { dialogue: Dialogue }) {
  const [showRu, setShowRu] = useState(false);
  const whole = dialogue.lines.map(l => l.text).join(' ');
  // Реплики — речевыми пузырями: первый говорящий слева, остальные справа
  const firstSpeaker = dialogue.lines.find(l => l.speaker)?.speaker;
  return (
    <section className="card dialogue" aria-labelledby="dialogue-title">
      <h2 id="dialogue-title" className="card__title" lang="en">
        {dialogue.title}
      </h2>
      {dialogue.context && <p className="muted small">{dialogue.context}</p>}
      <div className="row dialogue__controls">
        <ListenButton text={whole} label="Прослушать целиком" />
        <button type="button" className="btn btn--small btn--link" aria-pressed={showRu} onClick={() => setShowRu(v => !v)}>
          {showRu ? 'Скрыть перевод' : 'Показать перевод'}
        </button>
      </div>
      <ol className="dialogue__lines">
        {dialogue.lines.map((line, i) => (
          <li key={i} className={`dialogue__line${line.speaker ? ' dialogue__line--speech' : ''}${line.speaker && line.speaker !== firstSpeaker ? ' is-reply' : ''}`}>
            <ListenButton text={line.text} compact slow={false} />
            <span>
              {line.speaker && <b className="dialogue__speaker">{line.speaker}: </b>}
              <span lang="en">{line.text}</span>
              {showRu && <span className="muted small dialogue__ru">{line.translation}</span>}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
