import { addXp, liveStreak, todayXp, unlockAchievements } from '../src/lib/progress';
import { initialState } from '../src/lib/store';

describe('xp and streak', () => {
  it('starts a streak and counts consecutive days', () => {
    let s = addXp(initialState(), 5, '2026-11-28');
    expect(s.streak.current).toBe(1);
    s = addXp(s, 5, '2026-11-28');
    expect(s.streak.current).toBe(1);
    expect(todayXp(s, '2026-11-28')).toBe(10);
    s = addXp(s, 5, '2026-11-29');
    expect(s.streak.current).toBe(2);
    expect(s.xp).toBe(15);
  });

  it('resets after a missed day but keeps the best', () => {
    let s = addXp(initialState(), 1, '2026-11-01');
    s = addXp(s, 1, '2026-11-02');
    s = addXp(s, 1, '2026-11-03');
    expect(liveStreak(s, '2026-11-04')).toBe(3);
    expect(liveStreak(s, '2026-11-05')).toBe(0);
    s = addXp(s, 1, '2026-11-06');
    expect(s.streak.current).toBe(1);
    expect(s.streak.best).toBe(3);
  });

  it('unlocks achievements once', () => {
    const s = { ...initialState(), placement: { level: 'B1' as const, skills: {}, takenAt: '2026-11-28' } };
    const first = unlockAchievements(s, '2026-11-28');
    expect(first.unlocked.map(a => a.id)).toContain('placement');
    expect(unlockAchievements(first.state, '2026-11-29').unlocked).toHaveLength(0);
  });
});
