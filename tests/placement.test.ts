import { difficulty, estimate, finalResult, isFinished, levelFromTheta, nextQuestion, pCorrect, PLACEMENT, type BankItem, type Response } from '../src/lib/placement';
import { LEVELS, SKILLS } from '../src/lib/store';

/** Детерминированный ГПСЧ (mulberry32) */
function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const bank: BankItem[] = LEVELS.flatMap(level =>
  SKILLS.flatMap(skill => [1, 2, 3, 4].map(n => ({ id: `${level}-${skill}-${n}`, level, skill }))),
);

function simulate(trueTheta: number, seed: number) {
  const random = rng(seed);
  const responses: Response[] = [];
  for (;;) {
    const q = nextQuestion(bank, responses, random);
    if (!q) break;
    responses.push({ ...q, correct: random() < pCorrect(trueTheta, difficulty(q.level)) });
  }
  return responses;
}

describe('placement engine', () => {
  it('maps theta to levels', () => {
    expect(levelFromTheta(-1)).toBe('A1');
    expect(levelFromTheta(0.6)).toBe('A1');
    expect(levelFromTheta(1.6)).toBe('A2');
    expect(levelFromTheta(2.7)).toBe('B1');
    expect(levelFromTheta(9)).toBe('C2');
  });

  it('starts near A2/B1 and moves up after correct answers', () => {
    const first = nextQuestion(bank, [], () => 0)!;
    expect(['A2', 'B1']).toContain(first.level);
    const after = estimate([{ ...first, correct: true }]).theta;
    expect(after).toBeGreaterThan(estimate([]).theta);
  });

  it('always asks between MIN and MAX questions with balanced skills', () => {
    for (let seed = 1; seed <= 40; seed++) {
      const theta = (seed % 6) + 0.9;
      const responses = simulate(theta, seed);
      expect(responses.length).toBeGreaterThanOrEqual(PLACEMENT.MIN);
      expect(responses.length).toBeLessThanOrEqual(PLACEMENT.MAX);
      const counts = SKILLS.map(s => responses.filter(r => r.skill === s).length);
      expect(Math.max(...counts) - Math.min(...counts)).toBeLessThanOrEqual(1);
      expect(new Set(responses.map(r => r.id)).size).toBe(responses.length);
      expect(isFinished(responses)).toBe(true);
    }
  });

  it('recovers the true level within one step for simulated learners', () => {
    let exact = 0;
    let close = 0;
    let runs = 0;
    LEVELS.forEach((level, i) => {
      for (let seed = 1; seed <= 25; seed++) {
        const responses = simulate(i + 1, seed * 31 + i);
        const got = LEVELS.indexOf(finalResult(responses).level);
        runs++;
        if (got === i) exact++;
        if (Math.abs(got - i) <= 1) close++;
        void level;
      }
    });
    expect(close / runs).toBeGreaterThan(0.93);
    expect(exact / runs).toBeGreaterThan(0.55);
  });

  it('gives an all-correct learner C2 and an all-wrong learner A1', () => {
    const allRight: Response[] = [];
    const allWrong: Response[] = [];
    for (;;) {
      const q = nextQuestion(bank, allRight, () => 0);
      if (!q) break;
      allRight.push({ ...q, correct: true });
    }
    for (;;) {
      const q = nextQuestion(bank, allWrong, () => 0);
      if (!q) break;
      allWrong.push({ ...q, correct: false });
    }
    expect(finalResult(allRight).level).toBe('C2');
    expect(finalResult(allWrong).level).toBe('A1');
  });

  it('reports per-skill levels', () => {
    const responses = simulate(3, 7);
    const result = finalResult(responses);
    for (const s of SKILLS) expect(LEVELS).toContain(result.skills[s]);
    expect(result.total).toBe(responses.length);
  });
});
