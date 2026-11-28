import type { PlacementQuestion } from './schema';

/** Банк теста уровня: все файлы content/placement/*.ts (`export default` массив вопросов). */
const modules = import.meta.glob<{ default: PlacementQuestion[] }>('./placement/*.ts', { eager: true });
export const placementQuestions: PlacementQuestion[] = Object.values(modules).flatMap(m => m.default);
