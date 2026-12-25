import { GUIDE, GuideEntry } from '../data/guide';
import { LESSONS, PHASES } from '../data/lessons';
import { Game, Lesson, Phase } from '../data/types';
import { Lang } from '../lib/state';
import { AR_GUIDE } from './ar/guide';
import { AR_LESSONS, AR_PHASES, GameText } from './ar/lessons';

function localizeGame(g: Game, t: GameText): Game {
  if (g.type === 'order' && 'prompts' in t) {
    return { ...g, title: t.title, rounds: g.rounds.map((r, i) => ({ ...r, prompt: t.prompts[i] ?? r.prompt })) };
  }
  if (g.type === 'quiz' && 'rounds' in t) {
    return {
      ...g,
      title: t.title,
      rounds: g.rounds.map((r, i) => {
        const tr = t.rounds[i];
        if (!tr) return r;
        return {
          ...r,
          prompt: tr.prompt,
          options: r.options.map((o, j) => {
            const [label, hint] = tr.options[j] ?? [];
            return { ...o, label: label ?? o.label, hint: o.hint ? (hint ?? o.hint) : undefined };
          }),
        };
      }),
    };
  }
  if (g.type === 'match' && 'pairs' in t) {
    return {
      ...g,
      title: t.title,
      prompt: t.prompt,
      pairs: g.pairs.map((p, i) => {
        const [left, right] = t.pairs[i] ?? [p.left, p.right];
        return { ...p, left, right };
      }),
    };
  }
  return g;
}

/** The lesson with its words in the chosen language. Pictures, answers and order never change. */
export function localizeLesson(l: Lesson, lang: Lang): Lesson {
  if (lang === 'en') return l;
  const t = AR_LESSONS[l.id];
  if (!t) return l;
  return {
    ...l,
    title: t.title,
    intro: { ...l.intro, sentence: t.sentence },
    steps: l.steps.map((s, i) => ({ ...s, caption: t.captions[i] ?? s.caption })),
    tryIt: l.tryIt ? { mistakes: l.tryIt.mistakes.map((m, i) => (t.mistakes?.[i] ? { title: t.mistakes[i][0], fix: t.mistakes[i][1] } : m)) } : undefined,
    game: localizeGame(l.game, t.game),
  };
}

const cache: Partial<Record<Lang, { lessons: Lesson[]; phases: Phase[]; guide: GuideEntry[] }>> = {};

/** All lessons, phases and Stitch Guide entries in one language (built once, then reused). */
export function contentFor(lang: Lang) {
  if (!cache[lang]) {
    cache[lang] = {
      lessons: LESSONS.map((l) => localizeLesson(l, lang)),
      phases: lang === 'en' ? PHASES : PHASES.map((p) => ({ ...p, ...AR_PHASES[p.id] })),
      guide: lang === 'en' ? GUIDE : GUIDE.map((e) => ({ ...e, ...AR_GUIDE[e.id], keepTerms: e.keepTerms })),
    };
  }
  return cache[lang]!;
}

/** Caption for an illustration id in one language, for screen readers and labels. */
export function captionIn(art: string, lang: Lang): string {
  for (const l of contentFor(lang).lessons) {
    const s = l.steps.find((x) => x.art === art);
    if (s) return s.caption;
  }
  return '';
}
