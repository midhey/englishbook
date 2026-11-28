export const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const;
export type Level = (typeof LEVELS)[number];
export const SKILLS = ['grammar', 'vocabulary', 'reading', 'listening'] as const;
export type Skill = (typeof SKILLS)[number];
