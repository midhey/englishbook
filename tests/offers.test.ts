import { offerConfig } from '../src/config/offers';
import { addDays } from '../src/lib/dates';
import { canShowOffer, dismissOffer, hideOffer, leadMessage, markOfferShown, signupUrl } from '../src/lib/offers';
import { initialState } from '../src/lib/store';

const today = '2026-11-28';

describe('offer frequency', () => {
  it('shows a fresh offer', () => {
    expect(canShowOffer(initialState(), 'struggle', today)).toBe(true);
  });

  it('respects struggle cooldown', () => {
    const s = markOfferShown(initialState(), 'struggle', today);
    expect(canShowOffer(s, 'struggle', addDays(today, 1))).toBe(false);
    expect(canShowOffer(s, 'struggle', addDays(today, offerConfig.struggleCooldownDays))).toBe(true);
  });

  it('respects dismiss and hide', () => {
    const d = dismissOffer(initialState(), 'placementResult', today);
    expect(canShowOffer(d, 'placementResult', addDays(today, 1))).toBe(false);
    expect(canShowOffer(d, 'placementResult', addDays(today, offerConfig.dismissCooldownDays))).toBe(true);
    const h = hideOffer(initialState(), 'speaking');
    expect(canShowOffer(h, 'speaking', addDays(today, 365))).toBe(false);
  });
});

describe('lead context', () => {
  it('builds signup url without personal data', () => {
    const url = new URL(signupUrl({ place: 'placement', level: 'B1', focus: ['listening', 'grammar'] }));
    expect(url.origin + url.pathname).toBe('https://vallexeng.ru/zapis/');
    expect(url.searchParams.get('level')).toBe('B1');
    expect(url.searchParams.get('focus')).toBe('listening,grammar');
    expect(url.searchParams.get('from')).toBe('englishbook-placement');
  });

  it('builds a readable message', () => {
    expect(leadMessage({ place: 'x', level: 'A2', focus: ['reading'] }, { reading: 'чтение' })).toBe(
      'Привет! Хочу на пробный урок. Тест в EnglishBook показал уровень A2. Хочу подтянуть: чтение.',
    );
  });
});
