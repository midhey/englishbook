import { cardId, dueQueue, GRADES, isDue, newCard, review } from '../src/lib/srs';

const today = '2026-11-28';
const card = () => newCard({ id: 'apple', word: 'apple', translation: 'яблоко', source: 'user' }, today);

describe('SM-2', () => {
  it('new card is due today', () => {
    expect(isDue(card(), today)).toBe(true);
  });

  it('follows the classic interval ladder 1 → 6 → 6*EF', () => {
    let c = review(card(), GRADES.good, today);
    expect(c.interval).toBe(1);
    expect(c.due).toBe('2026-11-29');
    c = review(c, GRADES.good, c.due);
    expect(c.interval).toBe(6);
    const ef = c.ef;
    c = review(c, GRADES.good, c.due);
    expect(c.interval).toBe(Math.round(6 * ef));
  });

  it('gives a known word a longer first interval', () => {
    expect(review(card(), GRADES.easy, today).interval).toBe(4);
    expect(review(card(), GRADES.hard, today).interval).toBe(1);
  });

  it('keeps EF for "good" and lowers it for "hard"', () => {
    expect(review(card(), GRADES.good, today).ef).toBe(2.5);
    expect(review(card(), GRADES.hard, today).ef).toBeCloseTo(2.36);
    expect(review(card(), GRADES.easy, today).ef).toBeCloseTo(2.6);
  });

  it('resets on failure and never drops EF below 1.3', () => {
    let c = card();
    for (let i = 0; i < 10; i++) c = review(c, GRADES.again, today);
    expect(c.reps).toBe(0);
    expect(c.interval).toBe(1);
    expect(c.lapses).toBe(10);
    expect(c.ef).toBe(1.3);
  });

  it('builds a daily queue: due first, then limited new cards', () => {
    const learned = { ...review(card(), GRADES.good, '2026-11-20'), id: 'old' };
    const future = { ...review(review(card(), GRADES.good, today), GRADES.good, today), id: 'future' };
    const fresh = Array.from({ length: 20 }, (_, i) => ({ ...card(), id: `n${i}` }));
    const q = dueQueue([future, ...fresh, learned], today, 5);
    expect(q[0]!.id).toBe('old');
    expect(q).toHaveLength(6);
    expect(q.some(c => c.id === 'future')).toBe(false);
  });

  it('makes stable ids', () => {
    expect(cardId('  Look forward to ')).toBe('look-forward-to');
  });
});
