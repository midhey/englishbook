import { useEffect, useState } from 'react';
import { isTtsSupported, speak, stopSpeaking } from '../lib/speech';
import { Icon } from './Icon';

interface Props {
  text: string;
  label?: string;
  /** Показать кнопку «медленно» */
  slow?: boolean;
  compact?: boolean;
}

export function ListenButton({ text, label = 'Прослушать', slow = true, compact = false }: Props) {
  const [playing, setPlaying] = useState(false);
  useEffect(() => () => stopSpeaking(), []);

  if (!isTtsSupported()) {
    return (
      <p className="tts-fallback small" role="note">
        Браузер не умеет озвучивать текст. Текст: <q lang="en">{text}</q>
      </p>
    );
  }

  const play = async (rate: number) => {
    setPlaying(true);
    await speak(text, rate);
    setPlaying(false);
  };

  return (
    <span className="listen">
      <button
        type="button"
        className={`btn ${compact ? 'btn--small btn--ghost btn--icon' : 'btn--ghost'}${playing ? ' is-playing' : ''}`}
        onClick={() => play(0.92)}
        aria-label={compact ? `${label}: ${text}` : undefined}
      >
        <Icon name={playing ? 'speaker' : 'play'} />
        {compact ? null : label}
      </button>
      {slow && (
        <button type="button" className="btn btn--small btn--link" onClick={() => play(0.65)}>
          <Icon name="slow" /> медленно
        </button>
      )}
    </span>
  );
}
