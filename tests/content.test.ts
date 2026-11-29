import { courses, itTracks } from '../content';
import { fullCourses, fullItTracks, unitFiles } from '../content/fullCourse';
import { grammarArticles } from '../content/grammarArticles';
import { placementQuestions } from '../content/placementBank';
import { courseStructureProblems, exerciseProblems, filmUnitProblems, grammarProblems, IT_TRACKS, IT_UNITS_PER_TRACK, itUnitProblems } from '../content/checks';
import { grammarArticleSchema, itTrackMetaSchema, levelCourseSchema, placementQuestionSchema, unitSchema } from '../content/schema';

function issues(result: { success: boolean; error?: { issues: { path: PropertyKey[]; message: string }[] } }) {
  return result.success ? [] : result.error!.issues.map(i => `${i.path.join('.')}: ${i.message}`);
}

/** Уровни, уже переписанные под полный курс: к ним применяются строгие требования к объёму и составу уроков */
const FULL_LEVELS = new Set<string>(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);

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
  it('has all six levels', () => {
    expect(fullCourses.map(c => c.level)).toEqual(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);
  });

  it('outline.generated.ts is up to date (run `npm run outline` after editing content)', () => {
    const expected = fullCourses.map(c => ({
      level: c.level,
      title: c.title,
      description: c.description,
      units: c.units.map(u => ({
        id: u.id,
        title: u.title,
        description: u.description,
        file: unitFiles[u.id],
        lessons: u.lessons.map(l => ({
          id: l.id,
          title: l.title,
          topic: l.topic,
          ...(l.grammarRef ? { grammarRef: l.grammarRef } : {}),
          exercises: l.exercises.length,
          words: l.vocab.length,
        })),
      })),
    }));
    expect(courses).toEqual(expected);
  });

  it('has 48 film lessons, each film used once', () => {
    const films = fullCourses.flatMap(c => c.units.filter(u => u.kind === 'film').flatMap(u => u.lessons));
    expect(films).toHaveLength(48);
    const urls = films.map(l => l.sources![0]!.url);
    expect(new Set(urls).size).toBe(urls.length);
  });

  it('lesson ids are unique across the whole course', () => {
    const ids = fullCourses.flatMap(c => c.units.flatMap(u => u.lessons.map(l => l.id)));
    expect(new Set(ids).size).toBe(ids.length);
  });

  for (const course of fullCourses) {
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

      it('exercises are well-formed and unambiguous', () => {
        expect(course.units.flatMap(exerciseProblems)).toEqual([]);
      });

      it('links only to existing grammar articles', () => {
        const slugs = new Set(grammarArticles.map(a => a.slug));
        for (const lesson of course.units.flatMap(u => u.lessons)) {
          if (lesson.grammarRef) expect(slugs.has(lesson.grammarRef), `${lesson.id} → ${lesson.grammarRef}`).toBe(true);
        }
      });

      it.runIf(FULL_LEVELS.has(course.level))('meets the full-course volume and lesson structure', () => {
        expect(courseStructureProblems(course)).toEqual([]);
      });

      it('ends with a film unit of 8 film lessons', () => {
        expect(filmUnitProblems(course)).toEqual([]);
      });
    });
  }
});

describe('IT tracks', () => {
  const outlineOf = (units: typeof fullItTracks[number]['units']) =>
    units.map(u => ({
      id: u.id,
      title: u.title,
      description: u.description,
      file: unitFiles[u.id],
      lessons: u.lessons.map(l => ({
        id: l.id,
        title: l.title,
        topic: l.topic,
        ...(l.grammarRef ? { grammarRef: l.grammarRef } : {}),
        exercises: l.exercises.length,
        words: l.vocab.length,
      })),
    }));

  it('has the planned tracks in order', () => {
    expect(fullItTracks.map(t => t.id)).toEqual([...IT_TRACKS]);
  });

  it('has 4 units of 3 lessons in every track — 48 lessons', () => {
    for (const t of fullItTracks) expect(t.units.length, t.id).toBe(IT_UNITS_PER_TRACK);
    expect(fullItTracks.flatMap(t => t.units.flatMap(u => u.lessons))).toHaveLength(48);
  });

  it('itOutline.generated.ts is up to date (run `npm run outline` after editing content)', () => {
    expect(itTracks).toEqual(fullItTracks.map(({ units, ...meta }) => ({ ...meta, units: outlineOf(units) })));
  });

  it('lesson ids are unique across the course and IT tracks', () => {
    const ids = [...fullCourses, ...fullItTracks].flatMap(c => c.units.flatMap(u => u.lessons.map(l => l.id)));
    expect(new Set(ids).size).toBe(ids.length);
  });

  for (const track of fullItTracks) {
    describe(track.id, () => {
      it('meta and units match the schema', () => {
        const { units, ...meta } = track;
        expect(issues(itTrackMetaSchema.safeParse(meta))).toEqual([]);
        expect(units.flatMap(u => issues(unitSchema.safeParse(u)).map(m => `${u.id} ${m}`))).toEqual([]);
      });

      it('units meet the lesson structure (ids, exercises, vocab, phrases)', () => {
        expect(track.units.flatMap((u, i) => itUnitProblems(u, track.id, i + 1))).toEqual([]);
      });

      it('exercises are well-formed and unambiguous', () => {
        expect(track.units.flatMap(exerciseProblems)).toEqual([]);
      });

      it('links only to existing grammar articles', () => {
        const slugs = new Set(grammarArticles.map(a => a.slug));
        for (const lesson of track.units.flatMap(u => u.lessons)) {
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

  it('quiz options are unique', () => {
    const bad = grammarArticles.flatMap(grammarProblems);
    expect(bad).toEqual([]);
  });
});
