/**
 * Адаптивный тест уровня.
 *
 * Модель — 3PL IRT с фиксированными параметрами: сложность вопроса уровня i равна i + 0.5
 * (A1 = 0.5 … C2 = 5.5), крутизна A, вероятность угадать C (4 варианта ответа).
 * Способность θ оценивается как среднее апостериорного распределения (EAP) на сетке.
 * Следующий вопрос — того навыка, по которому задано меньше всего вопросов, и той сложности,
 * что ближе всего к текущей оценке θ (там вопрос даёт больше всего информации).
 * Тест заканчивается, когда оценка стабилизировалась (SE < STOP_SE) после MIN вопросов, или на MAX.
 */
import { LEVELS, SKILLS, type Level, type Skill } from './store';

export interface BankItem {
  id: string;
  level: Level;
  skill: Skill;
}

export interface Response {
  id: string;
  level: Level;
  skill: Skill;
  correct: boolean;
}

export const PLACEMENT = {
  A: 1.7,
  C: 0.2,
  MIN: 15,
  MAX: 25,
  STOP_SE: 0.45,
  PRIOR_MEAN: 1.5,
  PRIOR_SD: 1.6,
} as const;

const GRID: number[] = Array.from({ length: 181 }, (_, i) => -1.5 + i * 0.05);

export function difficulty(level: Level): number {
  return LEVELS.indexOf(level) + 0.5;
}

export function pCorrect(theta: number, b: number): number {
  return PLACEMENT.C + (1 - PLACEMENT.C) / (1 + Math.exp(-PLACEMENT.A * (theta - b)));
}

export function estimate(responses: readonly Response[], priorMean: number = PLACEMENT.PRIOR_MEAN, priorSd: number = PLACEMENT.PRIOR_SD) {
  const logPost = GRID.map(theta => {
    let lp = -((theta - priorMean) ** 2) / (2 * priorSd ** 2);
    for (const r of responses) {
      const p = pCorrect(theta, difficulty(r.level));
      lp += Math.log(r.correct ? p : 1 - p);
    }
    return lp;
  });
  const max = Math.max(...logPost);
  const w = logPost.map(lp => Math.exp(lp - max));
  const total = w.reduce((a, b) => a + b, 0);
  const theta = GRID.reduce((acc, t, i) => acc + t * w[i]!, 0) / total;
  const variance = GRID.reduce((acc, t, i) => acc + (t - theta) ** 2 * w[i]!, 0) / total;
  return { theta, se: Math.sqrt(variance) };
}

export function levelFromTheta(theta: number): Level {
  const i = Math.min(LEVELS.length - 1, Math.max(0, Math.floor(theta - 0.5)));
  return LEVELS[i]!;
}

export function isFinished(responses: readonly Response[]): boolean {
  if (responses.length >= PLACEMENT.MAX) return true;
  if (responses.length < PLACEMENT.MIN) return false;
  return estimate(responses).se < PLACEMENT.STOP_SE;
}

/** Выбор следующего вопроса. rng — для разнообразия среди равноценных вопросов (в тестах детерминированный). */
export function nextQuestion<T extends BankItem>(bank: readonly T[], responses: readonly Response[], rng: () => number = Math.random): T | null {
  if (isFinished(responses)) return null;
  const used = new Set(responses.map(r => r.id));
  const available = bank.filter(q => !used.has(q.id));
  if (!available.length) return null;
  const { theta } = estimate(responses);

  const asked = (s: Skill) => responses.filter(r => r.skill === s).length;
  const skills = [...SKILLS].filter(s => available.some(q => q.skill === s));
  const minAsked = Math.min(...skills.map(asked));
  const candidatesSkills = skills.filter(s => asked(s) === minAsked);
  // при равенстве — первый по кругу после навыка последнего вопроса, чтобы навыки чередовались
  const last = responses.at(-1)?.skill;
  const order = last ? [...SKILLS.slice(SKILLS.indexOf(last) + 1), ...SKILLS.slice(0, SKILLS.indexOf(last) + 1)] : [...SKILLS];
  const skill = order.find(s => candidatesSkills.includes(s))!;

  const pool = available.filter(q => q.skill === skill);
  const distance = (q: T) => Math.abs(difficulty(q.level) - theta);
  const best = Math.min(...pool.map(distance));
  const top = pool.filter(q => distance(q) - best < 1e-9);
  return top[Math.floor(rng() * top.length)] ?? null;
}

export interface PlacementOutcome {
  level: Level;
  theta: number;
  skills: Record<Skill, Level>;
  correct: number;
  total: number;
}

export function finalResult(responses: readonly Response[]): PlacementOutcome {
  const { theta } = estimate(responses);
  const skills = {} as Record<Skill, Level>;
  for (const s of SKILLS) {
    const own = responses.filter(r => r.skill === s);
    skills[s] = own.length ? levelFromTheta(estimate(own, theta, 1).theta) : levelFromTheta(theta);
  }
  return {
    level: levelFromTheta(theta),
    theta,
    skills,
    correct: responses.filter(r => r.correct).length,
    total: responses.length,
  };
}
