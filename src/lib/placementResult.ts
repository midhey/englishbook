import { LEVELS, SKILLS, type Level, type Skill } from './store';

export function levelIndex(level: Level): number {
  return LEVELS.indexOf(level);
}

export function nextLevel(level: Level): Level | null {
  return LEVELS[levelIndex(level) + 1] ?? null;
}

/** Навыки, которые отстают от общего уровня; если все ровные — самые слабые из имеющихся. */
export function weakSkills(level: Level, skills: Record<string, Level>): Skill[] {
  const present = SKILLS.filter(s => skills[s]);
  if (!present.length) return [];
  const below = present.filter(s => levelIndex(skills[s]!) < levelIndex(level));
  if (below.length) return below;
  const min = Math.min(...present.map(s => levelIndex(skills[s]!)));
  const weakest = present.filter(s => levelIndex(skills[s]!) === min);
  return weakest.length === present.length ? [] : weakest;
}
