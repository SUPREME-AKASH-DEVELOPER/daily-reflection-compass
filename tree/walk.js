// Walks the reflection tree. The website, the terminal version and the tests all use this one file.

const fits = (when, signals) => Object.entries(when).every(([s, { min = 0, max = Infinity }]) => (signals[s] ?? 0) >= min && (signals[s] ?? 0) <= max);

/**
 * Follows the tree with the answers given so far and stops at the next question, or at the end.
 * The same answers always give the same result.
 */
export function walk(tree, answers) {
  const node = Object.fromEntries(tree.nodes.map((n) => [n.id, n]));
  const signals = {}, trail = [], said = [], reflections = [];
  let at = node[tree.start], used = 0, opener = null, summary = null;
  for (;;) {
    trail.push(at.id);
    if (at.type === "end") return { question: null, said, reflections, summary, signals, trail };
    if (at.type === "question") {
      if (used === answers.length) return { question: at, said, reflections, summary, signals, trail };
      const option = at.options[answers[used++]];
      if (!option) throw new Error(`There is no option ${answers[used - 1]} at ${at.id}`);
      for (const s of option.signals) signals[s] = (signals[s] ?? 0) + 1;
      said.length = 0;
      at = node[at.next];
    } else if (at.type === "decision") {
      const rule = at.rules.find((r) => fits(r.when, signals)); // first match wins
      if (at.sets) opener = rule ? rule.value : at.value;
      at = node[rule ? rule.next : at.default];
    } else if (at.type === "summary") {
      summary = {
        tone: opener,
        opener: at.openers[opener],
        lines: at.lines.map((l) => ({ name: l.name, count: signals[l.signal] ?? 0, text: (signals[l.signal] ?? 0) >= 2 ? l.high : l.low })),
        insight: at.insights.find((i) => fits(i.when, signals))?.text ?? null,
      };
      at = node[at.next];
    } else {
      said.push(at);
      if (at.type === "reflection") reflections.push(at);
      at = node[at.next];
    }
  }
}
