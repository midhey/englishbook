import { useEffect, useState } from 'react';
import { tutor } from '../../content/tutor';
import type { OfferKind } from '../config/offers';
import { dayKey } from '../lib/dates';
import { canShowOffer, dismissOffer, hideOffer, leadMessage, markOfferShown, signupUrl, type LeadContext } from '../lib/offers';
import { getState, setState } from '../lib/store';
import { track } from '../lib/track';
import { SKILL_LABELS } from '../lib/labels';
import { Icon } from './Icon';

interface Props {
  kind: OfferKind;
  title: string;
  text: string;
  context: LeadContext;
  /** Можно ли закрыть блок («Не сейчас» / «Больше не показывать») */
  dismissible?: boolean;
  /** Проверять ли частоту показа; для постоянных блоков (страница репетитора) — нет */
  limited?: boolean;
  variant?: 'card' | 'inline';
}

export function TutorOffer({ kind, title, text, context, dismissible = false, limited = false, variant = 'card' }: Props) {
  const [visible] = useState(() => !limited || canShowOffer(getState(), kind, dayKey()));
  const [closed, setClosed] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!visible) return;
    track({ name: 'cta_view', place: context.place });
    if (limited) setState(s => markOfferShown(s, kind, dayKey()));
  }, [visible, limited, kind, context.place]);

  if (!visible || closed) return null;

  const message = leadMessage(context, SKILL_LABELS);
  const copy = async () => {
    track({ name: 'cta_click', place: context.place, target: 'copy' });
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <aside className={`offer offer--${variant}`} aria-label="Занятия с преподавателем">
      <p className="offer__eyebrow">
        <span className="hand">
          Hi, I&apos;m Lera <Icon name="heart" className="icon--heart" />
        </span>
      </p>
      <h2 className="offer__title">{title}</h2>
      <p className="offer__text">{text}</p>
      <div className="offer__actions">
        <a
          className="btn btn--accent"
          href={signupUrl(context)}
          target="_blank"
          rel="noopener"
          onClick={() => {
            track({ name: 'cta_click', place: context.place, target: 'signup' });
            track({ name: 'lead_open', place: context.place });
          }}
        >
          {tutor.cta.primary} →
        </a>
        <a
          className="btn btn--ghost"
          href={tutor.telegramUrl}
          target="_blank"
          rel="noopener"
          onClick={() => track({ name: 'cta_click', place: context.place, target: 'telegram' })}
        >
          {tutor.cta.telegram} ↗
        </a>
        {(context.level || context.topic) && (
          <button type="button" className="btn btn--link" onClick={copy}>
            {copied ? tutor.cta.copied : tutor.cta.copyContext}
          </button>
        )}
      </div>
      <p className="offer__note">{tutor.trial.title}: {tutor.trial.details}</p>
      {dismissible && (
        <div className="offer__dismiss">
          <button
            type="button"
            className="btn btn--link"
            onClick={() => {
              setState(s => dismissOffer(s, kind, dayKey()));
              track({ name: 'cta_dismiss', place: context.place });
              setClosed(true);
            }}
          >
            {tutor.cta.dismiss}
          </button>
          <button
            type="button"
            className="btn btn--link"
            onClick={() => {
              setState(s => hideOffer(s, kind));
              track({ name: 'cta_dismiss', place: context.place });
              setClosed(true);
            }}
          >
            {tutor.cta.hide}
          </button>
        </div>
      )}
    </aside>
  );
}
