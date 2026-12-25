import { Lesson, Phase } from './types';

export const PHASES: Phase[] = [
  { id: 1, title: 'Get Set', blurb: 'Hooks, yarn, tools and how to hold them.' },
  { id: 2, title: 'First Loops', blurb: 'Your first knot, chain and stitches.' },
  { id: 3, title: 'Grow and Shape', blurb: 'Taller stitches, shaping and finishing.' },
  { id: 4, title: 'Read Patterns', blurb: 'Abbreviations, written patterns and charts.' },
  { id: 5, title: 'Make Something', blurb: 'Four small, real projects.' },
];

export const LESSONS: Lesson[] = [
  /* ---------------------------- Phase 1: Get Set ---------------------------- */
  {
    id: 'hooks',
    number: 1,
    phase: 1,
    title: 'Hooks',
    intro: { art: 'hooks-2', sentence: 'The hook is your only real tool. Its size shapes every stitch.' },
    steps: [
      { art: 'hooks-1', caption: 'A hook has a head, throat, shaft and a flat thumb rest.' },
      { art: 'hooks-2', caption: 'Hooks come in sizes. These are 3, 4 and 5 mm.' },
      { art: 'hooks-3', caption: 'A small hook makes small, tight stitches and thin fabric.' },
      { art: 'hooks-4', caption: 'A big hook makes bigger, looser stitches and thicker fabric.' },
      { art: 'hooks-5', caption: 'Pick a hook about as thick as your yarn.' },
      { art: 'hooks-6', caption: 'Start with a 5 mm hook. Its stitches are easy to see.' },
    ],
    game: {
      type: 'quiz',
      title: 'Which hook?',
      kind: 'spot',
      rounds: [
        {
          prompt: 'Which hook makes bigger, looser stitches?',
          options: [
            { art: 'hook-3mm', label: '3 mm', hint: 'A thinner hook makes smaller, tighter stitches. Try the thicker one.' },
            { art: 'hook-5mm', label: '5 mm', correct: true },
          ],
        },
        {
          prompt: 'Which part catches the yarn?',
          options: [
            { art: 'hook-part-throat', label: 'Throat', correct: true },
            { art: 'hook-part-thumb', label: 'Thumb rest', hint: 'The thumb rest is where you hold the hook. Look near the tip.' },
          ],
        },
        {
          prompt: 'Which swatch was made with the smaller hook?',
          options: [
            { art: 'hooks-3', label: 'Small stitches', correct: true },
            { art: 'hooks-4', label: 'Big stitches', hint: 'Bigger stitches come from a bigger hook. Look for the tighter fabric.' },
          ],
        },
      ],
    },
  },
  {
    id: 'yarn',
    number: 2,
    phase: 1,
    title: 'Yarn',
    intro: { art: 'yarn-intro', sentence: 'Yarn comes in many fibers and thicknesses. Choosing well makes learning easier.' },
    steps: [
      { art: 'yarn-1', caption: 'Cotton is smooth and firm. Great for coasters and cloths.' },
      { art: 'yarn-2', caption: 'Wool is soft, warm and a little stretchy.' },
      { art: 'yarn-3', caption: 'Acrylic is low cost, easy to wash, and very colorful.' },
      { art: 'yarn-4', caption: 'Yarn weights go from thin thread to thick chunky yarn.' },
      { art: 'yarn-5', caption: 'Start with smooth, light-colored medium yarn. Stitches are easy to see.' },
    ],
    game: {
      type: 'quiz',
      title: 'Pick the yarn',
      kind: 'spot',
      rounds: [
        {
          prompt: 'Which yarn is best for your very first stitches?',
          options: [
            { art: 'yarn-pick-thread', label: 'Thin thread', hint: 'Very thin yarn hides the stitches. Look for a medium one.' },
            { art: 'yarn-pick-medium', label: 'Smooth medium', correct: true },
            { art: 'yarn-pick-fuzzy', label: 'Fuzzy, dark', hint: 'Fuzzy, dark yarn makes stitches hard to see.' },
          ],
        },
        {
          prompt: 'Which yarn is soft, warm and a little stretchy?',
          options: [
            { art: 'yarn-1', label: 'Cotton', hint: 'Cotton is firm and smooth, not stretchy.' },
            { art: 'yarn-2', label: 'Wool', correct: true },
          ],
        },
        {
          prompt: 'Which yarn is the thickest?',
          options: [
            { art: 'yarn-pick-thread', label: 'Thread', hint: 'Thread is the thinnest of all.' },
            { art: 'yarn-pick-chunky', label: 'Chunky', correct: true },
          ],
        },
      ],
    },
  },
  {
    id: 'tools',
    number: 3,
    phase: 1,
    title: 'Accessories',
    intro: { art: 'tools-5', sentence: 'Three small tools make crochet easier: scissors, a needle and markers.' },
    steps: [
      { art: 'tools-1', caption: 'Small, sharp scissors cut your yarn cleanly.' },
      { art: 'tools-2', caption: 'A tapestry needle has a big eye and a blunt tip.' },
      { art: 'tools-3', caption: 'Stitch markers clip on to mark a stitch or round.' },
      { art: 'tools-4', caption: 'Clip a marker in the first stitch so you never lose it.' },
      { art: 'tools-5', caption: 'Keep your hook, yarn and tools together in one bag.' },
    ],
    game: {
      type: 'quiz',
      title: 'Name the tool',
      kind: 'name',
      rounds: [
        {
          prompt: 'What weaves in the yarn ends?',
          options: [
            { art: 'tools-2', label: 'Tapestry needle', correct: true },
            { art: 'tools-3', label: 'Stitch marker', hint: 'Markers mark a stitch. Look for the tool with a big eye.' },
          ],
        },
        {
          prompt: 'What marks the first stitch of a round?',
          options: [
            { art: 'tools-1', label: 'Scissors', hint: 'Scissors cut yarn. Look for the little clip.' },
            { art: 'tools-3', label: 'Stitch marker', correct: true },
          ],
        },
        {
          prompt: 'What cuts the yarn?',
          options: [
            { art: 'tools-2', label: 'Tapestry needle', hint: 'The needle sews. Look for blades.' },
            { art: 'tools-1', label: 'Scissors', correct: true },
          ],
        },
      ],
    },
  },
  {
    id: 'holding',
    number: 4,
    phase: 1,
    title: 'Holding the hook and yarn',
    intro: { art: 'hold-5', sentence: 'A relaxed grip makes even stitches and keeps your hands comfortable.' },
    steps: [
      { art: 'hold-1', caption: 'Pencil grip: hold the hook like a pencil, near the thumb rest.' },
      { art: 'hold-2', caption: 'Knife grip: hold it like a knife, hand over the top.' },
      { art: 'hold-3', caption: 'Lay the yarn over the pointer finger of your other hand.' },
      { art: 'hold-4', caption: 'Wrap it loosely around your little finger to control the yarn.' },
      { art: 'hold-5', caption: 'Pinch the work below the hook. Keep both hands relaxed.' },
    ],
    tryIt: {
      mistakes: [
        { title: 'My hand gets tired or sore', fix: 'Loosen your grip. Hold the hook lightly, as if holding a pen to sign your name. Rest every 15 minutes.' },
        { title: 'The yarn is floppy and loose', fix: 'Wrap the yarn once around your little finger. It should slide through your fingers with a light drag.' },
        { title: 'The yarn is too tight to move', fix: 'Unwrap a turn from your little finger, or let it run over your fingers without wrapping.' },
      ],
    },
    game: {
      type: 'quiz',
      title: 'Spot the grip',
      kind: 'spot',
      rounds: [
        {
          prompt: 'Which picture shows the knife grip?',
          options: [
            { art: 'hold-1', label: 'Picture A', hint: 'This hand holds the hook like a pencil. Look for the hand over the top.' },
            { art: 'hold-2', label: 'Picture B', correct: true },
          ],
        },
        {
          prompt: 'Which picture shows the pencil grip?',
          options: [
            { art: 'hold-1', label: 'Picture A', correct: true },
            { art: 'hold-2', label: 'Picture B', hint: 'Here the hand is over the hook, like a knife.' },
          ],
        },
        {
          prompt: 'Which finger does the yarn run over?',
          options: [
            { art: 'hold-3', label: 'Pointer finger', correct: true },
            { art: 'hold-thumb', label: 'Thumb', hint: 'The thumb pinches the work. The yarn runs over the pointer finger.' },
          ],
        },
      ],
    },
  },

  /* ---------------------------- Phase 2: First Loops ---------------------------- */
  {
    id: 'chain',
    number: 5,
    phase: 2,
    title: 'Slip knot and chain',
    abbr: 'ch',
    needs: ['holding'],
    intro: { art: 'chain-3', sentence: 'Almost every project starts with a slip knot and a row of chains.' },
    steps: [
      { art: 'slipknot-1', caption: 'You need a hook and a ball of yarn.' },
      { art: 'slipknot-2', caption: 'Lay the yarn over the hook, with the tail in front.' },
      { art: 'slipknot-3', caption: 'Turn the hook to wrap a loop. The yarn crosses below.' },
      { art: 'slipknot-4', caption: 'Yarn over: wrap the ball yarn over the hook, back to front.' },
      { art: 'slipknot-5', caption: 'Pull that yarn through the loop on the hook.' },
      { art: 'slipknot-6', caption: 'Gently pull the tail. Your slip knot is done.' },
      { art: 'chain-1', caption: 'To chain, yarn over so the throat catches the yarn.' },
      { art: 'chain-2', caption: 'Pull it through the loop on your hook. One chain made!' },
      { art: 'chain-3', caption: "Repeat. Each V is one chain. Never count the hook's loop." },
    ],
    tryIt: {
      mistakes: [
        { title: 'My chains are too tight', fix: 'Pull each new loop up onto the thick shaft of the hook, not the thin tip. Relax your yarn hand.' },
        { title: 'The loop slides off the hook', fix: 'Keep the throat of the hook facing down as you pull through. Turn it back up to catch the next yarn over.' },
        { title: 'The slip knot falls apart', fix: 'Make sure you pull the ball yarn through the loop, not the tail. Then pull the tail to tighten.' },
      ],
    },
    game: {
      type: 'order',
      title: 'Put the steps in order',
      rounds: [
        { prompt: 'Tap the slip knot steps in order, first to last.', arts: ['slipknot-2', 'slipknot-3', 'slipknot-4', 'slipknot-6'] },
        { prompt: 'Now tap the chain steps in order.', arts: ['slipknot-6', 'chain-1', 'chain-2', 'chain-3'] },
      ],
    },
  },
  {
    id: 'slst',
    number: 6,
    phase: 2,
    title: 'Slip stitch',
    abbr: 'sl st',
    needs: ['chain'],
    intro: { art: 'slst-6', sentence: 'The slip stitch joins chains into rings and moves you along the work.' },
    steps: [
      { art: 'slst-1', caption: 'Insert the hook into the next stitch.' },
      { art: 'slst-2', caption: 'Yarn over.' },
      { art: 'slst-3', caption: 'Pull through the stitch and the loop on the hook, together.' },
      { art: 'slst-4', caption: 'One flat slip stitch made. One loop stays on the hook.' },
      { art: 'slst-5', caption: 'To make a ring, slip stitch into the first chain.' },
      { art: 'slst-6', caption: 'The chain is now a closed circle.' },
      { art: 'slst-7', caption: 'Slip stitches move you along without adding height.' },
    ],
    tryIt: {
      mistakes: [
        { title: 'I have 2 loops left on the hook', fix: 'Pull the yarn over through the stitch and straight on through the loop, in one smooth movement.' },
        { title: 'My slip stitches are very tight', fix: 'Pull each loop up a little taller before you pull through. Use a larger hook if needed.' },
        { title: 'My ring is twisted', fix: 'Before you join, lay the chain flat so all the Vs face up, then slip stitch into the first chain.' },
      ],
    },
    game: {
      type: 'quiz',
      title: 'Choose the next step',
      kind: 'next',
      rounds: [
        {
          prompt: 'The hook is in the stitch. What comes next?',
          art: 'slst-1',
          options: [
            { label: 'Yarn over', correct: true },
            { label: 'Pull through', hint: 'There is nothing to pull yet. First catch the yarn.' },
          ],
        },
        {
          prompt: 'You did a yarn over. What now?',
          art: 'slst-2',
          options: [
            { label: 'Pull through the stitch only', hint: 'For a slip stitch, go through the stitch and the loop at once.' },
            { label: 'Pull through the stitch and the loop', correct: true },
          ],
        },
        {
          prompt: 'How do you close a chain into a ring?',
          art: 'slst-5',
          options: [
            { label: 'Slip stitch into the first chain', correct: true },
            { label: 'Tie a knot', hint: 'No knots needed. A slip stitch joins the ends.' },
          ],
        },
      ],
    },
  },
  {
    id: 'sc',
    number: 7,
    phase: 2,
    title: 'Single crochet',
    abbr: 'sc',
    needs: ['chain'],
    intro: { art: 'sc-10', sentence: 'Single crochet is the short, sturdy stitch used in most beginner projects.' },
    steps: [
      { art: 'sc-1', caption: 'Make a chain. Find the second chain from the hook.' },
      { art: 'sc-2', caption: 'Insert the hook into that chain.' },
      { art: 'sc-3', caption: 'Yarn over.' },
      { art: 'sc-4', caption: 'Pull up a loop. Now 2 loops are on the hook.' },
      { art: 'sc-5', caption: 'Yarn over again.' },
      { art: 'sc-6', caption: 'Pull through both loops.' },
      { art: 'sc-7', caption: 'One single crochet made! Work the next chain the same way.' },
      { art: 'sc-8', caption: 'Work one single crochet in each chain to the end.' },
      { art: 'sc-9', caption: 'Chain 1, then turn the work over like a page.' },
      { art: 'sc-10', caption: 'Count the V tops. This row has 6 stitches.' },
    ],
    tryIt: {
      mistakes: [
        { title: 'My row gets shorter or longer', fix: 'Count the V tops at the end of every row. Work into each stitch once, including the last one.' },
        { title: 'I cannot find where to put the hook', fix: 'Look for the V on top of each stitch. Push the hook under both strands of the V.' },
        { title: 'The edges are wavy', fix: 'Remember: chain 1 to turn, and do not work into that chain. Start in the first stitch.' },
      ],
    },
    game: {
      type: 'order',
      title: 'Put the steps in order',
      rounds: [{ prompt: 'Tap the single crochet steps in order.', arts: ['sc-2', 'sc-3', 'sc-4', 'sc-6', 'sc-7'] }],
    },
  },

  /* ---------------------------- Phase 3: Grow and Shape ---------------------------- */
  {
    id: 'hdc',
    number: 8,
    phase: 3,
    title: 'Half double crochet',
    abbr: 'hdc',
    needs: ['sc'],
    intro: { art: 'swatch-hdc', sentence: 'A medium-height stitch that grows fabric quickly and feels soft.' },
    steps: [
      { art: 'hdc-1', caption: 'Yarn over first, so 2 loops are on the hook.' },
      { art: 'hdc-2', caption: 'Insert the hook into the next stitch.' },
      { art: 'hdc-3', caption: 'Yarn over.' },
      { art: 'hdc-4', caption: 'Pull up a loop. Now 3 loops are on the hook.' },
      { art: 'hdc-5', caption: 'Yarn over again.' },
      { art: 'hdc-6', caption: 'Pull through all 3 loops at once.' },
      { art: 'hdc-7', caption: 'One half double crochet made. It is taller than single crochet.' },
      { art: 'hdc-8', caption: 'At the start of each row, chain 2 to turn.' },
    ],
    tryIt: {
      mistakes: [
        { title: 'I cannot pull through 3 loops', fix: 'Pull the loops up loosely and point the throat down. Pull steadily; the loops will slide off together.' },
        { title: 'My stitch looks like single crochet', fix: 'Remember to yarn over before you insert the hook. You should have 3 loops before the last pull.' },
      ],
    },
    game: {
      type: 'quiz',
      title: 'Name the stitch',
      kind: 'name',
      rounds: [
        {
          prompt: 'Which stitch is this?',
          art: 'swatch-hdc',
          options: [
            { label: 'Single crochet', hint: 'Single crochet is shorter. This one has a bar near the top.' },
            { label: 'Half double crochet', correct: true },
          ],
        },
        {
          prompt: 'Which stitch is this?',
          art: 'swatch-sc',
          options: [
            { label: 'Single crochet', correct: true },
            { label: 'Half double crochet', hint: 'Half double is taller. This short stitch looks like a little x.' },
          ],
        },
        {
          prompt: 'How many loops before the last pull of a half double?',
          art: 'hdc-5',
          options: [{ label: '2', hint: 'Count again: the yarn over, the new loop and the first loop.' }, { label: '3', correct: true }],
        },
      ],
    },
  },
  {
    id: 'dc',
    number: 9,
    phase: 3,
    title: 'Double crochet',
    abbr: 'dc',
    needs: ['hdc'],
    intro: { art: 'swatch-dc', sentence: 'A tall stitch for airy fabric, scarves and granny squares.' },
    steps: [
      { art: 'dc-1', caption: 'Yarn over first, so 2 loops are on the hook.' },
      { art: 'dc-2', caption: 'Insert the hook into the next stitch.' },
      { art: 'dc-3', caption: 'Yarn over.' },
      { art: 'dc-4', caption: 'Pull up a loop. Now 3 loops are on the hook.' },
      { art: 'dc-5', caption: 'Yarn over and pull through 2 loops.' },
      { art: 'dc-6', caption: 'Yarn over and pull through the last 2 loops.' },
      { art: 'dc-7', caption: 'One double crochet made: a tall stitch with a slanted bar.' },
      { art: 'dc-8', caption: 'At the start of each row, chain 3 to turn.' },
    ],
    tryIt: {
      mistakes: [
        { title: 'I pulled through all 3 loops at once', fix: 'That makes a half double crochet. For double crochet, pull through 2, yarn over, then the last 2.' },
        { title: 'My stitches lean or look loose', fix: 'Keep the first loop pulled up to about the height of the chain 3. Pull gently, not hard.' },
      ],
    },
    game: {
      type: 'quiz',
      title: 'Name the stitch',
      kind: 'name',
      rounds: [
        {
          prompt: 'Which stitch is this?',
          art: 'swatch-dc',
          options: [
            { label: 'Half double crochet', hint: 'This one is taller, with a slanted bar across the middle.' },
            { label: 'Double crochet', correct: true },
          ],
        },
        {
          prompt: 'How many chains turn a row of double crochet?',
          art: 'dc-8',
          options: [{ label: '1', hint: '1 chain is for single crochet. Double crochet is taller.' }, { label: '2', hint: '2 chains is for half double crochet.' }, { label: '3', correct: true }],
        },
        {
          prompt: 'After the first pull through 2, what next?',
          art: 'dc-6',
          options: [
            { label: 'Yarn over, pull through the last 2', correct: true },
            { label: 'Insert into the next stitch', hint: 'There are still 2 loops on the hook. Finish them first.' },
          ],
        },
      ],
    },
  },
  {
    id: 'inc',
    number: 10,
    phase: 3,
    title: 'Increase',
    abbr: 'inc',
    needs: ['sc'],
    intro: { art: 'inc-4', sentence: 'Increases make your work wider, like growing a flat circle.' },
    steps: [
      { art: 'inc-1', caption: 'Work one single crochet into a stitch.' },
      { art: 'inc-2', caption: 'Insert the hook into that same stitch again.' },
      { art: 'inc-3', caption: 'Finish the stitch. Two stitches now sit in one.' },
      { art: 'inc-4', caption: 'Each increase adds one stitch, so the work grows wider.' },
    ],
    tryIt: {
      mistakes: [
        { title: 'I lost count of my stitches', fix: 'Count the V tops after each row or round. An increase shows as two Vs coming from one stitch below.' },
        { title: 'My work is ruffling', fix: 'You may have increased too often. Check the pattern: increase only where it says inc.' },
      ],
    },
    game: {
      type: 'quiz',
      title: 'Spot the increase',
      kind: 'spot',
      rounds: [
        {
          prompt: 'Which picture shows an increase?',
          options: [
            { art: 'mini-even', label: 'A', hint: 'Here each stitch sits on one stitch. Look for two from one.' },
            { art: 'mini-inc', label: 'B', correct: true },
            { art: 'mini-dec', label: 'C', hint: 'This joins two stitches into one: that is a decrease.' },
          ],
        },
        {
          prompt: 'A row has 5 stitches. You increase once. How many now?',
          art: 'inc-4',
          options: [{ label: '5', hint: 'An increase adds a stitch.' }, { label: '6', correct: true }, { label: '10', hint: 'Only the increase stitch doubles.' }],
        },
      ],
    },
  },
  {
    id: 'dec',
    number: 11,
    phase: 3,
    title: 'Decrease',
    abbr: 'dec',
    needs: ['sc'],
    intro: { art: 'dec-5', sentence: 'Decreases make your work narrower, like closing up a ball.' },
    steps: [
      { art: 'dec-1', caption: 'Pull up a loop in the next stitch: 2 loops on hook.' },
      { art: 'dec-2', caption: 'Insert the hook into the following stitch.' },
      { art: 'dec-3', caption: 'Pull up another loop. Now 3 loops are on the hook.' },
      { art: 'dec-4', caption: 'Yarn over and pull through all 3 loops.' },
      { art: 'dec-5', caption: 'Two stitches became one. The work gets narrower.' },
    ],
    tryIt: {
      mistakes: [
        { title: 'I made a stitch in each one instead', fix: 'Do not finish the first stitch. Leave its loop on the hook and go straight into the next stitch.' },
        { title: 'There is a hole', fix: 'Pull the loops snugly before the last yarn over, and keep your tension even.' },
      ],
    },
    game: {
      type: 'quiz',
      title: 'Spot the decrease',
      kind: 'spot',
      rounds: [
        {
          prompt: 'Which picture shows a decrease?',
          options: [
            { art: 'mini-inc', label: 'A', hint: 'This one grows: two from one. Look for two joining into one.' },
            { art: 'mini-dec', label: 'B', correct: true },
          ],
        },
        {
          prompt: 'How many loops are on the hook before the last pull?',
          art: 'dec-3',
          options: [{ label: '2', hint: 'One loop from each stitch, plus the first loop.' }, { label: '3', correct: true }],
        },
      ],
    },
  },
  {
    id: 'ring',
    number: 12,
    phase: 3,
    title: 'Magic ring',
    abbr: 'MR',
    needs: ['sc'],
    intro: { art: 'ring-7', sentence: 'A magic ring starts round pieces with no hole in the middle.' },
    steps: [
      { art: 'ring-1', caption: 'Wrap the yarn into a ring, the tail crossing behind.' },
      { art: 'ring-2', caption: 'Insert the hook into the ring and yarn over.' },
      { art: 'ring-3', caption: 'Pull up a loop.' },
      { art: 'ring-4', caption: 'Chain 1. This chain does not count as a stitch.' },
      { art: 'ring-5', caption: 'Insert into the ring and make a single crochet.' },
      { art: 'ring-6', caption: 'Work 6 single crochet into the ring.' },
      { art: 'ring-7', caption: 'Pull the tail to close the ring tight.' },
    ],
    tryIt: {
      mistakes: [
        { title: 'The ring will not close', fix: 'Pull the tail, not the working yarn. Make sure every stitch went over both strands of the ring.' },
        { title: 'The ring came undone', fix: 'Do not cut the tail short. Weave it in firmly, changing direction once.' },
      ],
    },
    game: {
      type: 'order',
      title: 'Put the steps in order',
      rounds: [{ prompt: 'Tap the magic ring steps in order.', arts: ['ring-1', 'ring-3', 'ring-4', 'ring-6', 'ring-7'] }],
    },
  },
  {
    id: 'fasten',
    number: 13,
    phase: 3,
    title: 'Fastening off and weaving in ends',
    needs: ['sc'],
    intro: { art: 'fasten-6', sentence: 'Finish your work neatly so it never unravels.' },
    steps: [
      { art: 'fasten-1', caption: 'Cut the yarn, leaving a tail as long as your hand.' },
      { art: 'fasten-2', caption: 'Pull the tail all the way through the last loop.' },
      { art: 'fasten-3', caption: 'Tug the tail to make a small, tight knot.' },
      { art: 'fasten-4', caption: 'Thread the tail through the tapestry needle.' },
      { art: 'fasten-5', caption: 'Weave the needle in and out of nearby stitches.' },
      { art: 'fasten-6', caption: 'Change direction once, then trim the end close to the work.' },
    ],
    tryIt: {
      mistakes: [
        { title: 'The tail is too short to thread', fix: 'Next time leave at least 15 cm (6 inches). For now, push the needle in first, then thread it.' },
        { title: 'The end pokes out after washing', fix: 'Weave through at least 5 stitches and change direction once before trimming.' },
      ],
    },
    game: {
      type: 'order',
      title: 'Put the steps in order',
      rounds: [{ prompt: 'Tap the finishing steps in order.', arts: ['fasten-1', 'fasten-2', 'fasten-4', 'fasten-5', 'fasten-6'] }],
    },
  },

  /* ---------------------------- Phase 4: Read Patterns ---------------------------- */
  {
    id: 'abbr',
    number: 14,
    phase: 4,
    title: 'Abbreviations',
    intro: { art: 'abbr-sc', sentence: 'Patterns use short codes for stitches. Learn them once, use them forever.' },
    steps: [
      { art: 'abbr-ch', caption: 'ch means chain.' },
      { art: 'abbr-slst', caption: 'sl st means slip stitch.' },
      { art: 'abbr-sc', caption: 'sc means single crochet.' },
      { art: 'abbr-hdc', caption: 'hdc means half double crochet.' },
      { art: 'abbr-dc', caption: 'dc means double crochet.' },
      { art: 'abbr-inc', caption: 'inc means increase: 2 stitches in one stitch.' },
      { art: 'abbr-dec', caption: 'dec means decrease: 2 stitches worked together into one.' },
      { art: 'abbr-st', caption: 'st means stitch. rnd means round. rep means repeat.' },
    ],
    game: {
      type: 'match',
      title: 'Match the code',
      prompt: 'Tap a code, then tap its picture.',
      pairs: [
        { left: 'ch', right: 'chain', rightArt: 'abbr-ch' },
        { left: 'sc', right: 'single crochet', rightArt: 'abbr-sc' },
        { left: 'dc', right: 'double crochet', rightArt: 'abbr-dc' },
        { left: 'inc', right: 'increase', rightArt: 'abbr-inc' },
      ],
    },
  },
  {
    id: 'patterns',
    number: 15,
    phase: 4,
    title: 'Written patterns',
    needs: ['abbr', 'ring'],
    intro: { art: 'pat-4', sentence: 'A pattern is a recipe. Read one line at a time, piece by piece.' },
    steps: [
      { art: 'pat-1', pattern: 'Rnd 1: 6 sc in magic ring (6)', caption: 'Tap each piece to decode it. This makes 6 stitches.' },
      { art: 'pat-2', pattern: 'Rnd 2: inc in each st around (12)', caption: 'Increase in every stitch. Now there are 12.' },
      { art: 'pat-3', pattern: 'Rnd 3: *sc 1, inc* 6 times (18)', caption: 'Repeat the part between the stars 6 times.' },
      { art: 'pat-4', pattern: 'Rnd 4: *sc 2, inc* 6 times (24)', caption: 'The number in brackets is your stitch count. Check it!' },
      { art: 'pat-5', pattern: 'Row 2: ch 1, turn, sc in each st (6)', caption: 'Rows go back and forth. Rounds go around in circles.' },
    ],
    game: {
      type: 'quiz',
      title: 'Read the pattern',
      kind: 'next',
      rounds: [
        {
          prompt: 'Rnd 2: inc in each st around. Round 1 had 6. How many now?',
          art: 'pat-2',
          options: [{ label: '6', hint: 'An increase makes 2 from 1, in every stitch.' }, { label: '12', correct: true }, { label: '18', hint: 'That comes one round later.' }],
        },
        {
          prompt: 'In "*sc 1, inc* 6 times", what do the stars mean?',
          art: 'pat-3',
          options: [
            { label: 'Repeat the part between them', correct: true },
            { label: 'Skip this part', hint: 'Stars mark a part to repeat.' },
          ],
        },
        {
          prompt: 'What does (24) at the end of a line tell you?',
          art: 'pat-4',
          options: [
            { label: 'Stitches at the end of the round', correct: true },
            { label: 'Minutes it takes', hint: 'Numbers in brackets are stitch counts.' },
          ],
        },
      ],
    },
  },
  {
    id: 'symbols',
    number: 16,
    phase: 4,
    title: 'Chart symbols',
    needs: ['abbr'],
    intro: { art: 'sym-chart', sentence: 'Charts draw each stitch as a symbol, so you can read them in any language.' },
    steps: [
      { art: 'sym-ch', caption: 'A small oval is a chain.' },
      { art: 'sym-slst', caption: 'A filled dot is a slip stitch.' },
      { art: 'sym-sc', caption: 'An x or a + is a single crochet.' },
      { art: 'sym-hdc', caption: 'A plain T is a half double crochet.' },
      { art: 'sym-dc', caption: 'A T with one slash is a double crochet.' },
      { art: 'sym-chart', caption: 'Read round charts from the center outward.' },
    ],
    game: {
      type: 'match',
      title: 'Match symbol to stitch',
      prompt: 'Tap a symbol, then tap the stitch it stands for.',
      pairs: [
        { left: 'oval', leftArt: 'symbol-ch', right: 'chain', rightArt: 'abbr-ch' },
        { left: 'dot', leftArt: 'symbol-slst', right: 'slip stitch', rightArt: 'abbr-slst' },
        { left: 'x', leftArt: 'symbol-sc', right: 'single crochet', rightArt: 'abbr-sc' },
        { left: 'T', leftArt: 'symbol-hdc', right: 'half double crochet', rightArt: 'abbr-hdc' },
        { left: 'T with slash', leftArt: 'symbol-dc', right: 'double crochet', rightArt: 'abbr-dc' },
      ],
    },
  },
  {
    id: 'ukus',
    number: 17,
    phase: 4,
    title: 'US vs UK terms',
    keepTerms: true,
    needs: ['abbr'],
    intro: { art: 'ukus-4', sentence: 'The same stitch has a different name in US and UK patterns.' },
    steps: [
      { art: 'ukus-1', caption: 'US single crochet (sc) is UK double crochet (dc).' },
      { art: 'ukus-2', caption: 'US half double crochet (hdc) is UK half treble (htr).' },
      { art: 'ukus-3', caption: 'US double crochet (dc) is UK treble (tr).' },
      { art: 'ukus-4', caption: 'Same name, different stitch! Check which terms a pattern uses.' },
      { art: 'ukus-5', caption: 'You can switch US or UK terms in Settings.' },
    ],
    game: {
      type: 'match',
      title: 'Match US to UK',
      prompt: 'Tap a US term, then its UK name.',
      pairs: [
        { left: 'US sc', right: 'UK dc' },
        { left: 'US hdc', right: 'UK htr' },
        { left: 'US dc', right: 'UK tr' },
        { left: 'US ch', right: 'UK ch' },
      ],
    },
  },

  /* ---------------------------- Phase 5: Make Something ---------------------------- */
  {
    id: 'gallery',
    number: 18,
    phase: 5,
    title: 'Style gallery',
    intro: { art: 'gal-granny', sentence: 'See what you can make with the stitches you know.' },
    steps: [
      { art: 'gal-amigurumi', caption: 'Amigurumi: small stuffed toys, made in spiral rounds of single crochet.' },
      { art: 'gal-wear', caption: 'Wearables: scarves, hats and shawls.' },
      { art: 'gal-home', caption: 'Home decor: blankets, baskets and coasters.' },
      { art: 'gal-granny', caption: 'Granny squares: little squares joined into blankets and bags.' },
    ],
    game: {
      type: 'quiz',
      title: 'Name the style',
      kind: 'name',
      rounds: [
        {
          prompt: 'What style is this?',
          art: 'gal-amigurumi',
          options: [{ label: 'Amigurumi', correct: true }, { label: 'Granny square', hint: 'Granny squares are flat. This one is stuffed and round.' }],
        },
        {
          prompt: 'What style is this?',
          art: 'gal-granny',
          options: [{ label: 'Wearable', hint: 'Look at the square shape with groups of stitches.' }, { label: 'Granny square', correct: true }],
        },
        {
          prompt: 'What style is this?',
          art: 'gal-wear',
          options: [{ label: 'Wearable', correct: true }, { label: 'Home decor', hint: 'You wear this one around your neck.' }],
        },
      ],
    },
  },
  {
    id: 'coaster',
    number: 19,
    phase: 5,
    title: 'Coaster',
    needs: ['ring', 'inc', 'slst', 'fasten'],
    intro: { art: 'coaster-7', sentence: 'A round cotton coaster for your cup, about 10 cm across.' },
    steps: [
      { art: 'coaster-1', caption: 'You need cotton yarn, a 5 mm hook and a marker.' },
      { art: 'coaster-2', pattern: 'Rnd 1: 6 sc in magic ring (6)', caption: 'Round 1: 6 single crochet in a magic ring.' },
      { art: 'coaster-3', caption: 'Clip a marker in the first stitch of each round.' },
      { art: 'coaster-4', pattern: 'Rnd 2: inc in each st around (12)', caption: 'Round 2: increase in every stitch. Count 12.' },
      { art: 'coaster-5', pattern: 'Rnd 3: *sc 1, inc* 6 times (18)', caption: 'Round 3: one single crochet, then increase. Count 18.' },
      { art: 'coaster-6', pattern: 'Rnd 4: *sc 2, inc* 6 times (24)', caption: 'Round 4: two single crochet, then increase. Count 24.' },
      { art: 'coaster-7', caption: 'Slip stitch into the next stitch, fasten off, weave in ends.' },
    ],
    tryIt: {
      mistakes: [
        { title: 'It curls up like a bowl', fix: 'You have too few stitches. Count each round: 6, 12, 18, 24. Add any missed increases.' },
        { title: 'It ruffles like a frill', fix: 'You have too many stitches. Only increase where the pattern says inc.' },
        { title: 'I lost the start of the round', fix: 'Move the stitch marker up into the first stitch of every new round.' },
      ],
    },
    game: {
      type: 'quiz',
      title: 'Check your counts',
      kind: 'next',
      rounds: [
        { prompt: 'Round 1 has 6 stitches. How many after round 2?', art: 'coaster-4', options: [{ label: '12', correct: true }, { label: '8', hint: 'Round 2 increases in every stitch: 6 × 2.' }] },
        { prompt: 'Round 3 adds 6 more. How many stitches?', art: 'coaster-5', options: [{ label: '18', correct: true }, { label: '24', hint: 'That is round 4. Add 6 to 12.' }] },
        { prompt: 'How many stitches in round 4?', art: 'coaster-6', options: [{ label: '20', hint: 'Each round adds 6. 18 + 6 = ?' }, { label: '24', correct: true }] },
      ],
    },
  },
  {
    id: 'scarf',
    number: 20,
    phase: 5,
    title: 'Simple scarf',
    needs: ['hdc', 'fasten'],
    intro: { art: 'scarf-7', sentence: 'A soft, warm scarf made of straight rows of half double crochet.' },
    steps: [
      { art: 'scarf-1', caption: 'You need 300 g of medium yarn and a 5 mm hook.' },
      { art: 'scarf-2', pattern: 'Ch 22', caption: 'Chain 22, loosely.' },
      { art: 'scarf-3', pattern: 'Row 1: hdc in 3rd ch from hook', caption: 'Row 1: half double crochet in the 3rd chain from the hook.' },
      { art: 'scarf-4', pattern: 'hdc in each ch across (20)', caption: 'Then one in each chain across. Count 20 stitches.' },
      { art: 'scarf-5', pattern: 'Row 2: ch 2, turn, hdc in each st (20)', caption: 'Row 2: chain 2, turn, one in each stitch. Count 20.' },
      { art: 'scarf-6', caption: 'Repeat row 2 until the scarf is as long as you like.' },
      { art: 'scarf-7', caption: 'Fasten off and weave in both ends.' },
    ],
    tryIt: {
      mistakes: [
        { title: 'My scarf gets wider or narrower', fix: 'Count 20 stitches at the end of every row. The turning chain 2 does not count as a stitch.' },
        { title: 'The first row is tight and curls', fix: 'Make the starting chain loosely, or use a hook one size bigger just for the chain.' },
        { title: 'I ran out of yarn mid-row', fix: 'Join new yarn at the start of a row: work the last pull through with the new yarn, then weave in both tails.' },
      ],
    },
    game: {
      type: 'quiz',
      title: 'Scarf check',
      kind: 'next',
      rounds: [
        { prompt: 'You chained 22 and started in the 3rd chain. How many stitches?', art: 'scarf-4', options: [{ label: '22', hint: 'The first 2 chains are skipped.' }, { label: '20', correct: true }] },
        { prompt: 'How do you start every row after the first?', art: 'scarf-5', options: [{ label: 'Chain 2, turn', correct: true }, { label: 'Chain 3, turn', hint: 'Chain 3 is for double crochet. Half double uses chain 2.' }] },
      ],
    },
  },
  {
    id: 'granny',
    number: 21,
    phase: 5,
    title: 'Granny square',
    needs: ['dc', 'ring', 'slst'],
    intro: { art: 'granny-7', sentence: 'The classic square of double crochet groups. Join many to make a blanket.' },
    steps: [
      { art: 'granny-1', caption: 'You need two colors of medium yarn and a 5 mm hook.' },
      { art: 'granny-2', pattern: 'Rnd 1: ch 3, 2 dc in ring', caption: 'Magic ring. Chain 3, then 2 double crochet into the ring.' },
      { art: 'granny-3', pattern: 'ch 2, 3 dc in ring', caption: 'Chain 2, then 3 double crochet in the ring. One corner made.' },
      { art: 'granny-4', pattern: 'rep 2 more times, ch 2, sl st to top of ch 3 (12)', caption: 'Make 4 groups in all, then slip stitch to close.' },
      { art: 'granny-5', pattern: 'Rnd 2: (3 dc, ch 2, 3 dc) in each corner (24)', caption: 'Round 2: in each corner, 3 dc, chain 2, 3 dc.' },
      { art: 'granny-6', pattern: 'Rnd 3: corners as before, 3 dc in each side space (36)', caption: 'Round 3: corners as before, plus 3 dc in each side gap.' },
      { art: 'granny-7', caption: 'Fasten off. Join many squares to make a blanket.' },
    ],
    tryIt: {
      mistakes: [
        { title: 'My square is not square', fix: 'Check each corner has 3 dc, chain 2, 3 dc. Count 12, then 24, then 36 double crochet.' },
        { title: 'I am not sure where to put the hook', fix: 'Granny groups go into the gaps (spaces) between groups, not into the stitches themselves.' },
      ],
    },
    game: {
      type: 'quiz',
      title: 'Granny check',
      kind: 'next',
      rounds: [
        { prompt: 'Round 1 has 4 groups of 3. How many double crochet?', art: 'granny-4', options: [{ label: '12', correct: true }, { label: '9', hint: '4 groups × 3 stitches.' }] },
        { prompt: 'What goes in each corner from round 2?', art: 'granny-5', options: [{ label: '3 dc, ch 2, 3 dc', correct: true }, { label: '6 dc', hint: 'Corners need a chain 2 between the groups to turn.' }] },
        { prompt: 'How many double crochet in round 3?', art: 'granny-6', options: [{ label: '30', hint: 'Each round adds 12. 24 + 12 = ?' }, { label: '36', correct: true }] },
      ],
    },
  },
  {
    id: 'ball',
    number: 22,
    phase: 5,
    title: 'Amigurumi ball keychain',
    needs: ['ring', 'inc', 'dec', 'fasten'],
    intro: { art: 'ball-8', sentence: 'A little stuffed ball on a key ring: your first amigurumi.' },
    steps: [
      { art: 'ball-1', caption: 'You need yarn, a 4 mm hook, stuffing and a key ring.' },
      { art: 'ball-2', pattern: 'Rnd 1: 6 sc in magic ring (6). Rnd 2: inc in each st (12). Rnd 3: *sc 1, inc* 6 times (18)', caption: 'Rounds 1 to 3: a flat circle of 6, 12, then 18.' },
      { art: 'ball-3', pattern: 'Rnds 4 to 6: sc in each st (18)', caption: 'Rounds 4 to 6: 18 single crochet each. The sides curve up.' },
      { art: 'ball-4', pattern: 'Rnd 7: *sc 1, dec* 6 times (12)', caption: 'Round 7: one single crochet, then decrease. Count 12.' },
      { art: 'ball-5', caption: 'Stuff the ball firmly before the hole gets small.' },
      { art: 'ball-6', pattern: 'Rnd 8: dec 6 times (6)', caption: 'Round 8: decrease 6 times. Count 6.' },
      { art: 'ball-7', caption: 'Thread the tail through the last 6 stitches. Pull to close.' },
      { art: 'ball-8', caption: 'Sew on the key ring. Your keychain is done!' },
    ],
    tryIt: {
      mistakes: [
        { title: 'Stuffing shows between stitches', fix: 'Use a smaller hook (4 mm or 3.5 mm) for tighter stitches, and do not overstuff.' },
        { title: 'The ball is lumpy', fix: 'Add stuffing in small pieces, pushing each to the edges before adding more.' },
        { title: 'The ball is pointy at one end', fix: 'Check your counts: 6, 12, 18, then three rounds of 18, then 12 and 6.' },
      ],
    },
    game: {
      type: 'quiz',
      title: 'Ball check',
      kind: 'next',
      rounds: [
        { prompt: 'What makes the sides curve up in rounds 4 to 6?', art: 'ball-3', options: [{ label: 'No increases', correct: true }, { label: 'More increases', hint: 'More increases would keep it flat. Same count makes the sides rise.' }] },
        { prompt: 'Round 7: *sc 1, dec* 6 times from 18. How many?', art: 'ball-4', options: [{ label: '12', correct: true }, { label: '6', hint: 'Each repeat uses 3 stitches and makes 2. 6 × 2 = ?' }] },
        { prompt: 'When should you stuff the ball?', art: 'ball-5', options: [{ label: 'Before the hole gets small', correct: true }, { label: 'After closing it', hint: 'Once closed, you cannot get stuffing in!' }] },
      ],
    },
  },
];

export const lessonById = (id: string) => LESSONS.find((l) => l.id === id);
export const lessonsInPhase = (phase: number) => LESSONS.filter((l) => l.phase === phase);
