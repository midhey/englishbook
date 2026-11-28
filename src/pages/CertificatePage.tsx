import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { tutor } from '../../content/tutor';
import { Icon } from '../components/Icon';
import { Stamp } from '../components/Stamp';
import { TutorOffer } from '../components/TutorOffer';
import { LEVEL_NAMES } from '../lib/labels';
import { fillTemplate } from '../lib/offers';
import { nextLevel } from '../lib/placementResult';
import { levelProgress } from '../lib/progress';
import { LEVELS, setState, useAppState, type Level } from '../lib/store';
import { usePageTitle } from '../lib/usePageTitle';
import { NotFound } from './StaticPages';

function formatDate(day: string): string {
  const [y, m, d] = day.split('-').map(Number);
  return new Date(y!, m! - 1, d!).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
}

/** Рисуем сертификат 1200×630 на canvas — для скачивания и шаринга картинкой. */
async function renderCertificate(level: Level, name: string, date: string): Promise<Blob | null> {
  await document.fonts?.ready;
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 630;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.fillStyle = '#f3ece0';
  ctx.fillRect(0, 0, 1200, 630);
  ctx.strokeStyle = '#213d32';
  ctx.lineWidth = 6;
  ctx.strokeRect(30, 30, 1140, 570);
  ctx.lineWidth = 1.5;
  ctx.strokeRect(46, 46, 1108, 538);

  ctx.fillStyle = '#213d32';
  ctx.beginPath();
  ctx.roundRect(80, 80, 64, 64, 12);
  ctx.fill();
  ctx.fillStyle = '#fbf7f0';
  ctx.font = '500 42px "Playfair Display", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('V', 112, 127);
  ctx.textAlign = 'left';
  ctx.fillStyle = '#1e2b25';
  ctx.font = '700 26px Manrope, sans-serif';
  ctx.fillText(`EnglishBook × ${tutor.brand}`, 164, 122);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#5b645e';
  ctx.font = '600 24px Manrope, sans-serif';
  ctx.fillText('СЕРТИФИКАТ', 600, 220);
  ctx.fillStyle = '#1e2b25';
  ctx.font = '500 56px "Playfair Display", Georgia, serif';
  ctx.fillText(name || 'Ученик EnglishBook', 600, 300, 1000);
  ctx.font = '400 26px Manrope, sans-serif';
  ctx.fillStyle = '#5b645e';
  ctx.fillText(`прошёл(а) все уроки уровня ${level} · ${LEVEL_NAMES[level]}`, 600, 352);

  // Штамп уровня — тот же мотив, что и в упражнениях: двойное кольцо «чернилами», чуть повёрнут
  ctx.save();
  ctx.translate(600, 455);
  ctx.rotate(-0.14);
  ctx.strokeStyle = '#213d32';
  ctx.fillStyle = '#213d32';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(0, 0, 62, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 1.75;
  ctx.setLineDash([4, 5]);
  ctx.beginPath();
  ctx.arc(0, 0, 52, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.font = '700 44px Manrope, sans-serif';
  ctx.fillText(level, 0, 16);
  ctx.restore();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#5b645e';
  ctx.font = '400 22px Manrope, sans-serif';
  ctx.fillText(formatDate(date), 90, 560);
  ctx.textAlign = 'right';
  ctx.font = '500 34px Caveat, cursive';
  ctx.fillStyle = '#1e2b25';
  ctx.fillText(tutor.signature, 1070, 560);
  // сердечко — контуром, как иконка heart, а не символом шрифта
  ctx.save();
  ctx.translate(1078, 536);
  ctx.scale(1.25, 1.25);
  ctx.strokeStyle = '#b85418';
  ctx.lineWidth = 1.75;
  ctx.lineJoin = 'round';
  ctx.stroke(new Path2D('M12 19.5s-7-4.3-7-9.3A3.7 3.7 0 0 1 12 8a3.7 3.7 0 0 1 7 2.2c0 5-7 9.3-7 9.3z'));
  ctx.restore();

  return new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
}

export function CertificatePage() {
  const { level: raw = '' } = useParams();
  const level = raw.toUpperCase() as Level;
  const valid = (LEVELS as readonly string[]).includes(level);
  usePageTitle(valid ? `Сертификат ${level}` : 'Сертификат');
  const state = useAppState(s => s);
  const [status, setStatus] = useState('');
  if (!valid) return <NotFound />;

  const date = state.levelsDone[level];
  if (!date) {
    const p = levelProgress(state, level);
    return (
      <div className="container page page--narrow">
        <h1>Сертификат {level} ещё впереди</h1>
        <p>
          Сертификат открывается, когда все уроки уровня пройдены хотя бы на 60%. Сейчас: {p.done} из {p.total}.
        </p>
        <Link className="btn btn--accent" to={`/course#${level.toLowerCase()}`}>
          К урокам {level} →
        </Link>
      </div>
    );
  }

  const fileName = `englishbook-${level.toLowerCase()}-certificate.png`;
  const download = async () => {
    const blob = await renderCertificate(level, state.name.trim(), date);
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    a.click();
    URL.revokeObjectURL(url);
    setStatus('Картинка сохранена.');
  };
  const share = async () => {
    const blob = await renderCertificate(level, state.name.trim(), date);
    const text = `Прошёл(а) уровень ${level} в EnglishBook — бесплатном тренажёре английского.`;
    const url = 'https://english.midhey.ru/';
    try {
      if (blob && navigator.canShare?.({ files: [new File([blob], fileName, { type: 'image/png' })] })) {
        await navigator.share({ files: [new File([blob], fileName, { type: 'image/png' })], text, url });
      } else if (navigator.share) {
        await navigator.share({ text, url });
      } else {
        await navigator.clipboard.writeText(`${text} ${url}`);
        setStatus('Текст со ссылкой скопирован.');
      }
    } catch {
      // пользователь закрыл окно «Поделиться»
    }
  };
  const next = nextLevel(level);

  return (
    <div className="container page">
      <p className="hand">Congratulations</p>
      <h1>Сертификат уровня {level}</h1>
      <div className="certificate" aria-label={`Сертификат: ${state.name || 'ученик'} прошёл уровень ${level}`}>
        <div className="certificate__brand">
          <span className="logo__mark" aria-hidden="true">
            V
          </span>
          EnglishBook × {tutor.brand}
        </div>
        <p className="certificate__kicker">Сертификат</p>
        <p className="certificate__name">{state.name.trim() || 'Ученик EnglishBook'}</p>
        <p className="certificate__text">
          прошёл(а) все уроки уровня {level} · {LEVEL_NAMES[level]}
        </p>
        <div className="certificate__badge">
          <Stamp text={level} tone="score" />
        </div>
        <div className="certificate__foot">
          <span>{formatDate(date)}</span>
          <span className="certificate__sign">
            {tutor.signature} <Icon name="heart" className="icon--heart" />
          </span>
        </div>
      </div>
      <p className="small muted">
        Сертификат подтверждает прохождение уроков в приложении — это не официальный экзаменационный документ.
      </p>
      <div className="form-grid cert-controls">
        <label>
          Имя на сертификате
          <input
            className="text-input"
            value={state.name}
            maxLength={40}
            onChange={e => {
              const name = e.target.value;
              setState(s => ({ ...s, name }));
            }}
          />
        </label>
        <div className="row">
          <button type="button" className="btn btn--accent" onClick={download}>
            Скачать картинку
          </button>
          <button type="button" className="btn btn--ghost" onClick={share}>
            Поделиться
          </button>
          {status && (
            <span role="status" className="small">
              {status}
            </span>
          )}
        </div>
      </div>
      <TutorOffer
        kind="levelDone"
        title={fillTemplate(tutor.offers.levelDone.title, { level })}
        text={fillTemplate(tutor.offers.levelDone.text, { level, next: next ?? 'C2+' })}
        context={{ place: 'certificate', level }}
      />
    </div>
  );
}
