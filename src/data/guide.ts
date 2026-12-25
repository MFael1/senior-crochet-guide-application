export type GuideGroup = 'Stitches' | 'Abbreviations' | 'Chart symbols';

export type GuideEntry = {
  id: string;
  group: GuideGroup;
  /** Name in US terms (converted for UK at display time). */
  title: string;
  /** Abbreviation or symbol name, US terms. */
  abbr?: string;
  art: string;
  /** Plain-language explanation (US terms). */
  text: string;
  /** Short how-to lines (US terms). */
  how?: string[];
  lesson?: string;
  keepTerms?: boolean;
};

export const GUIDE: GuideEntry[] = [
  // Stitches
  { id: 'chain', group: 'Stitches', title: 'Chain', abbr: 'ch', art: 'abbr-ch', lesson: 'chain', text: 'The starting row of most projects, and the space-maker between stitches.', how: ['Yarn over.', 'Pull through the loop on the hook.'] },
  { id: 'slst', group: 'Stitches', title: 'Slip stitch', abbr: 'sl st', art: 'abbr-slst', lesson: 'slst', text: 'A flat stitch for joining rings and moving along the work.', how: ['Insert the hook into the stitch.', 'Yarn over.', 'Pull through the stitch and the loop on the hook.'] },
  { id: 'sc', group: 'Stitches', title: 'Single crochet', abbr: 'sc', art: 'abbr-sc', lesson: 'sc', text: 'A short, sturdy stitch. Turn rows with chain 1.', how: ['Insert the hook into the stitch.', 'Yarn over, pull up a loop (2 loops).', 'Yarn over, pull through both loops.'] },
  { id: 'hdc', group: 'Stitches', title: 'Half double crochet', abbr: 'hdc', art: 'abbr-hdc', lesson: 'hdc', text: 'A medium-height stitch. Turn rows with chain 2.', how: ['Yarn over, insert the hook.', 'Yarn over, pull up a loop (3 loops).', 'Yarn over, pull through all 3.'] },
  { id: 'dc', group: 'Stitches', title: 'Double crochet', abbr: 'dc', art: 'abbr-dc', lesson: 'dc', text: 'A tall stitch with a slanted bar. Turn rows with chain 3.', how: ['Yarn over, insert the hook.', 'Yarn over, pull up a loop (3 loops).', 'Yarn over, pull through 2.', 'Yarn over, pull through the last 2.'] },
  { id: 'inc', group: 'Stitches', title: 'Increase', abbr: 'inc', art: 'abbr-inc', lesson: 'inc', text: 'Two stitches in the same stitch. Adds one stitch.', how: ['Work a stitch.', 'Work another stitch into the same place.'] },
  { id: 'dec', group: 'Stitches', title: 'Decrease (single crochet 2 together)', abbr: 'sc2tog', art: 'abbr-dec', lesson: 'dec', text: 'Joins two stitches into one. Takes away one stitch.', how: ['Pull up a loop in the next stitch (2 loops).', 'Pull up a loop in the following stitch (3 loops).', 'Yarn over, pull through all 3.'] },
  { id: 'ring', group: 'Stitches', title: 'Magic ring', abbr: 'MR', art: 'ring-7', lesson: 'ring', text: 'An adjustable loop to start round pieces with no hole.', how: ['Wrap the yarn into a ring.', 'Insert the hook, pull up a loop, chain 1.', 'Work stitches into the ring.', 'Pull the tail to close.'] },
  { id: 'fasten', group: 'Stitches', title: 'Fasten off', art: 'fasten-2', lesson: 'fasten', text: 'Finishing so the work cannot unravel.', how: ['Cut the yarn, leaving a tail.', 'Pull the tail through the last loop.', 'Weave it in with a tapestry needle.'] },
  { id: 'turning', group: 'Stitches', title: 'Turning chain', art: 'sc-9', lesson: 'sc', text: 'Chains made at the start of a row to reach the right height: sc = 1, hdc = 2, dc = 3.' },
  // Abbreviations
  { id: 'a-st', group: 'Abbreviations', title: 'Stitch / stitches', abbr: 'st / sts', art: 'sc-10', lesson: 'abbr', text: 'One stitch, or several stitches.' },
  { id: 'a-rnd', group: 'Abbreviations', title: 'Round', abbr: 'rnd', art: 'pat-2', lesson: 'patterns', text: 'One trip around a circle or tube.' },
  { id: 'a-row', group: 'Abbreviations', title: 'Row', abbr: 'row', art: 'sc-8', lesson: 'patterns', text: 'One trip across flat work, from one side to the other.' },
  { id: 'a-rep', group: 'Abbreviations', title: 'Repeat', abbr: 'rep', art: 'pat-3', lesson: 'patterns', text: 'Do the same steps again, as many times as stated.' },
  { id: 'a-star', group: 'Abbreviations', title: 'Repeat marks', abbr: '* *', art: 'pat-3', lesson: 'patterns', text: 'Work the part between the stars as many times as the pattern says.' },
  { id: 'a-count', group: 'Abbreviations', title: 'Stitch count', abbr: '( )', art: 'pat-4', lesson: 'patterns', text: 'A number in brackets at the end of a line is how many stitches you should have.' },
  { id: 'a-sp', group: 'Abbreviations', title: 'Space', abbr: 'sp', art: 'granny-5', lesson: 'granny', text: 'A gap between stitches, often made by chains. Work into the gap, not a stitch.' },
  { id: 'a-tog', group: 'Abbreviations', title: 'Together', abbr: 'tog', art: 'abbr-dec', lesson: 'dec', text: 'Stitches worked together into one, as in sc2tog.' },
  { id: 'a-yo', group: 'Abbreviations', title: 'Yarn over', abbr: 'yo', art: 'chain-1', lesson: 'chain', text: 'Wrap the yarn over the hook from back to front.' },
  { id: 'a-mr', group: 'Abbreviations', title: 'Magic ring', abbr: 'MR', art: 'ring-6', lesson: 'ring', text: 'Start a round piece in an adjustable ring.' },
  // Chart symbols
  { id: 's-ch', group: 'Chart symbols', title: 'Chain', abbr: 'oval', art: 'sym-ch', lesson: 'symbols', text: 'A small oval.' },
  { id: 's-slst', group: 'Chart symbols', title: 'Slip stitch', abbr: 'filled dot', art: 'sym-slst', lesson: 'symbols', text: 'A small filled dot.' },
  { id: 's-sc', group: 'Chart symbols', title: 'Single crochet', abbr: 'x or +', art: 'sym-sc', lesson: 'symbols', text: 'An x or a plus sign.' },
  { id: 's-hdc', group: 'Chart symbols', title: 'Half double crochet', abbr: 'T', art: 'sym-hdc', lesson: 'symbols', text: 'A plain T.' },
  { id: 's-dc', group: 'Chart symbols', title: 'Double crochet', abbr: 'T with one slash', art: 'sym-dc', lesson: 'symbols', text: 'A T with one slash across the stem.' },
];

/** Glossary used to decode pattern lines in lessons: token (US) -> meaning (US). */
export const DECODE: Record<string, { meaning: string; art?: string }> = {
  rnd: { meaning: 'round: one trip around the circle', art: 'pat-2' },
  rnds: { meaning: 'rounds', art: 'pat-2' },
  row: { meaning: 'one trip across flat work', art: 'sc-8' },
  ch: { meaning: 'chain', art: 'abbr-ch' },
  'sl st': { meaning: 'slip stitch', art: 'abbr-slst' },
  sc: { meaning: 'single crochet', art: 'abbr-sc' },
  hdc: { meaning: 'half double crochet', art: 'abbr-hdc' },
  dc: { meaning: 'double crochet', art: 'abbr-dc' },
  inc: { meaning: 'increase: 2 stitches in one stitch', art: 'abbr-inc' },
  dec: { meaning: 'decrease: 2 stitches worked into one', art: 'abbr-dec' },
  st: { meaning: 'stitch', art: 'sc-10' },
  sts: { meaning: 'stitches', art: 'sc-10' },
  'magic ring': { meaning: 'an adjustable starting ring', art: 'ring-6' },
  ring: { meaning: 'the magic ring', art: 'ring-6' },
  turn: { meaning: 'turn the work over to start the next row', art: 'sc-9' },
  each: { meaning: 'one in every stitch' },
  around: { meaning: 'all the way around the circle' },
  across: { meaning: 'all the way to the end of the row' },
  times: { meaning: 'how many times to repeat' },
  rep: { meaning: 'repeat', art: 'pat-3' },
  corner: { meaning: 'a chain-2 gap at a corner of the square', art: 'granny-5' },
  space: { meaning: 'a gap between groups of stitches', art: 'granny-6' },
  '*': { meaning: 'repeat mark: repeat the part between the stars', art: 'pat-3' },
  from: { meaning: 'counting from' },
  hook: { meaning: 'the loop on your hook does not count', art: 'sc-1' },
  top: { meaning: 'the top of the stitch' },
};
