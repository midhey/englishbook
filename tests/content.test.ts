import { courses } from '../content';
import { grammarArticles } from '../content/grammarArticles';
import { placementQuestions } from '../content/placementBank';
import { grammarArticleSchema, levelCourseSchema, placementQuestionSchema } from '../content/schema';

function issues(result: { success: boolean; error?: { issues: { path: PropertyKey[]; message: string }[] } }) {
  return result.success ? [] : result.error!.issues.map(i => `${i.path.join('.')}: ${i.message}`);
}

describe('placement bank', () => {
  it('every question matches the schema', () => {
    const bad = placementQuestions.flatMap(q => issues(placementQuestionSchema.safeParse(q)).map(m => `${q.id} ${m}`));
    expect(bad).toEqual([]);
  });

  it('ids are unique', () => {
    const ids = placementQuestions.map(q => q.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('courses', () => {
  for (const course of courses) {
    describe(course.level, () => {
      it('matches the schema', () => {
        expect(issues(levelCourseSchema.safeParse(course))).toEqual([]);
      });

      it('has unique lesson and unit ids prefixed with the level', () => {
        const prefix = course.level.toLowerCase() + '-';
        const units = course.units.map(u => u.id);
        const lessons = course.units.flatMap(u => u.lessons.map(l => l.id));
        expect(new Set(units).size).toBe(units.length);
        expect(new Set(lessons).size).toBe(lessons.length);
        for (const id of [...units, ...lessons]) expect(id.startsWith(prefix), id).toBe(true);
      });

      it('has unique exercise ids per lesson and gaps with one blank', () => {
        for (const lesson of course.units.flatMap(u => u.lessons)) {
          const ids = lesson.exercises.map(e => e.id);
          expect(new Set(ids).size, lesson.id).toBe(ids.length);
          for (const e of lesson.exercises) {
            if (e.type === 'gap') expect(e.prompt.split('___').length - 1, `${lesson.id}/${e.id}`).toBe(1);
          }
        }
      });

      it('links only to existing grammar articles', () => {
        const slugs = new Set(grammarArticles.map(a => a.slug));
        if (!slugs.size) return;
        for (const lesson of course.units.flatMap(u => u.lessons)) {
          if (lesson.grammarRef) expect(slugs.has(lesson.grammarRef), `${lesson.id} → ${lesson.grammarRef}`).toBe(true);
        }
      });
    });
  }
});

describe('grammar articles', () => {
  it('match the schema and have unique slugs', () => {
    const bad = grammarArticles.flatMap(a => issues(grammarArticleSchema.safeParse(a)).map(m => `${a.slug} ${m}`));
    expect(bad).toEqual([]);
    const slugs = grammarArticles.map(a => a.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('related links point to existing articles', () => {
    const slugs = new Set(grammarArticles.map(a => a.slug));
    for (const a of grammarArticles) for (const r of a.related) expect(slugs.has(r), `${a.slug} → ${r}`).toBe(true);
  });
});
