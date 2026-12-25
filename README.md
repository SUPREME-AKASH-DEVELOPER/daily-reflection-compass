# Daily Reflection Tree

Nine short questions for the end of the day, asked by a paper fortune teller. Pick a flap, watch it refold, and read your day back at the end.

It runs on a fixed decision tree. There is no AI at runtime and no account, and answers stay in the browser. Made for the DT Fellowship assignment.

![A half-open paper fortune teller beside the words “How was today, really?”](public/og.jpg)

## How it works

The tree has 36 nodes: a start, 9 questions, 4 decisions, 15 reflections, 5 bridges, a summary and an end.

| Axis | Asks | Counts answers that point to |
| --- | --- | --- |
| Agency | What happened, and what did you do about it? | something you did |
| Orientation | What did you give, and what did you hope for? | giving |
| Radius | Who else was in your day? | other people |

Every answer adds a signal such as `axis1:internal`. A decision reads the counts, the first rule that matches wins, and there is always a fallback. The summary shows one line per axis and at most one line about how they fit together.

- [`tree/reflection-tree.json`](tree/reflection-tree.json) is the whole tree, words included.
- [`tree/walk.js`](tree/walk.js) follows it. The site, the terminal version and the tests share this file.
- [`tree/tree-diagram.md`](tree/tree-diagram.md) is the picture, drawn from the JSON.
- [`write-up.md`](write-up.md) explains the choices.

## The site

- **Tonight:** the nine questions, with Back, and it remembers where you stopped.
- **Your evenings:** the ones you chose to keep. Each becomes a small patchwork pattern made from its nine answers.
- **The tree:** every question, rule and reply in plain sight.

## Run it

```sh
npm install
npm run dev      # the site
npm run cli      # the same tree in a terminal
npm test         # walks all 262,144 ways through
npm run diagram  # redraws the picture after changing the tree
```

It's a way to pause, not therapy or a test of character.
