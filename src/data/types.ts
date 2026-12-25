export type PhaseId = 1 | 2 | 3 | 4 | 5;

export type Step = {
  /** Illustration id from the registry. */
  art: string;
  /** One caption of 12 words or fewer (US terms; converted for UK at display time). */
  caption: string;
  /** Optional pattern line shown above the caption, decoded piece by piece. */
  pattern?: string;
};

export type Mistake = { title: string; fix: string };

export type QuizOption = { label?: string; art?: string; correct?: boolean; hint?: string };
export type QuizRound = { prompt: string; art?: string; options: QuizOption[] };

export type Game =
  | { type: 'order'; title: string; rounds: { prompt: string; arts: string[] }[] }
  | { type: 'quiz'; title: string; kind: 'name' | 'spot' | 'next'; rounds: QuizRound[] }
  | { type: 'match'; title: string; prompt: string; pairs: { left: string; leftArt?: string; right: string; rightArt?: string }[] };

export type Lesson = {
  id: string;
  number: number;
  phase: PhaseId;
  title: string;
  /** Short abbreviation shown on the trail stop, if any. */
  abbr?: string;
  intro: { art: string; sentence: string };
  steps: Step[];
  /** Hands-on practice prompt; omitted for lessons without a stitch. */
  tryIt?: { mistakes: Mistake[] };
  game: Game;
  /** Earlier lessons whose skills help here (links, never locks). */
  needs?: string[];
  /** Do not convert terms to UK (used by the US vs UK lesson itself). */
  keepTerms?: boolean;
};

export type Phase = { id: PhaseId; title: string; blurb: string };
