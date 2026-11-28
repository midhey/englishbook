import { offerConfig, type OfferKind } from '../config/offers';
import { tutor } from '../../content/tutor';
import { addDays, daysBetween } from './dates';
import type { AppState } from './store';

/** Можно ли сейчас показать предложение. Чистая функция — правила частоты в одном месте. */
export function canShowOffer(state: AppState, kind: OfferKind, today: string): boolean {
  if (state.offers.hidden.includes(kind)) return false;
  const until = state.offers.dismissedUntil[kind];
  if (until && daysBetween(today, until) > 0) return false;
  const last = state.offers.lastShown[kind];
  const cooldown =
    kind === 'struggle' ? offerConfig.struggleCooldownDays : kind === 'speaking' ? offerConfig.speakingCooldownDays : 0;
  if (cooldown && last && daysBetween(last, today) < cooldown) return false;
  return true;
}

export function markOfferShown(state: AppState, kind: OfferKind, today: string): AppState {
  if (state.offers.lastShown[kind] === today) return state;
  return { ...state, offers: { ...state.offers, lastShown: { ...state.offers.lastShown, [kind]: today } } };
}

export function dismissOffer(state: AppState, kind: OfferKind, today: string): AppState {
  return {
    ...state,
    offers: {
      ...state.offers,
      dismissedUntil: { ...state.offers.dismissedUntil, [kind]: addDays(today, offerConfig.dismissCooldownDays) },
    },
  };
}

export function hideOffer(state: AppState, kind: OfferKind): AppState {
  if (state.offers.hidden.includes(kind)) return state;
  return { ...state, offers: { ...state.offers, hidden: [...state.offers.hidden, kind] } };
}

export interface LeadContext {
  level?: string;
  focus?: string[];
  topic?: string;
  place: string;
}

/** Ссылка на запись на лендинге. Параметры безопасны (без личных данных) и пригодятся, если лендинг научится их читать. */
export function signupUrl(ctx: LeadContext): string {
  const url = new URL(tutor.signupUrl);
  if (ctx.level) url.searchParams.set('level', ctx.level);
  if (ctx.focus?.length) url.searchParams.set('focus', ctx.focus.join(','));
  if (ctx.topic) url.searchParams.set('topic', ctx.topic);
  url.searchParams.set('from', `englishbook-${ctx.place}`);
  return url.toString();
}

/** Текст, который пользователь копирует в заявку или Telegram, чтобы репетитор сразу видел контекст. */
export function leadMessage(ctx: LeadContext, focusLabels: Record<string, string> = {}): string {
  const parts = ['Привет! Хочу на пробный урок.'];
  if (ctx.level) parts.push(`Тест в EnglishBook показал уровень ${ctx.level}.`);
  if (ctx.focus?.length) parts.push(`Хочу подтянуть: ${ctx.focus.map(f => focusLabels[f] ?? f).join(', ')}.`);
  if (ctx.topic) parts.push(`Сложно даётся тема: ${ctx.topic}.`);
  return parts.join(' ');
}

export function fillTemplate(text: string, vars: Record<string, string | undefined>): string {
  return text.replace(/\{(\w+)\}/g, (_, key: string) => vars[key] ?? '');
}
