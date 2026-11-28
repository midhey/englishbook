import { fullCourses } from '../content/fullCourse';
import { offerConfig } from '../src/config/offers';
import { completeLesson, findLesson, nextLessonFor, registerAttempt } from '../src/lib/course';
import { isLevelComplete } from '../src/lib/progress';
import { initialState } from '../src/lib/store';

const today = '2026-11-28';
const a1 = fullCourses.find(c => c.level === 'A1')!;
const firstLesson = a1.units[0]!.lessons[0]!;

describe('course flow', () => {
  it('finds lessons with neighbours', () => {
    const ref = findLesson(firstLesson.id)!;
    expect(ref.course.level).toBe('A1');
    expect(ref.prev).toBeNull();
    expect(ref.next).not.toBeNull();
    expect(findLesson('nope')).toBeNull();
  });

  it('completing a lesson saves score, xp and vocab cards', () => {
    const { state, xp, newWords } = completeLesson(initialState(), firstLesson, 8, 10, today);
    expect(state.lessons[firstLesson.id]).toEqual({ completedAt: today, score: 0.8 });
    expect(xp).toBeGreaterThan(0);
    expect(state.xp).toBe(xp);
    expect(newWords).toBe(firstLesson.vocab.length);
    expect(Object.keys(state.vocab)).toHaveLength(newWords);
    expect(state.achievements['first-lesson']).toBe(today);
  });

  it('keeps the best score and does not duplicate words', () => {
    let { state } = completeLesson(initialState(), firstLesson, 9, 10, today);
    const again = completeLesson(state, firstLesson, 5, 10, today);
    state = again.state;
    expect(state.lessons[firstLesson.id]!.score).toBe(0.9);
    expect(again.newWords).toBe(0);
  });

  it('a low score does not count towards the level', () => {
    const { state } = completeLesson(initialState(), firstLesson, 2, 10, today);
    expect(nextLessonFor(state, 'A1')!.id).toBe(firstLesson.id);
  });

  it('completes a level when all lessons pass', () => {
    let state = initialState();
    let done: string[] = [];
    for (const lesson of a1.units.flatMap(u => u.lessons)) {
      const r = completeLesson(state, lesson, lesson.exercises.length, lesson.exercises.length, today);
      state = r.state;
      done = done.concat(r.newlyDoneLevels);
    }
    expect(isLevelComplete(state, 'A1')).toBe(true);
    expect(done).toEqual(['A1']);
    expect(state.levelsDone.A1).toBe(today);
  });

  it('flags a struggle after N errors in a row and resets on success', () => {
    let state = initialState();
    let struggling = false;
    for (let i = 0; i < offerConfig.struggleErrorsInRow; i++) ({ state, struggling } = registerAttempt(state, 'Past Simple', false));
    expect(struggling).toBe(true);
    ({ state, struggling } = registerAttempt(state, 'Past Simple', true));
    expect(struggling).toBe(false);
    expect(state.topicErrors['Past Simple']).toBe(0);
  });
});
