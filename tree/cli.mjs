#!/usr/bin/env node
// The same tree in a terminal: npm run cli
import { readFileSync } from "node:fs";
import { createInterface } from "node:readline/promises";
import { walk } from "./walk.js";

const tree = JSON.parse(readFileSync(new URL("./reflection-tree.json", import.meta.url), "utf8"));
const rl = createInterface({ input: process.stdin });
const lines = rl[Symbol.asyncIterator]();
const answers = [];
for (;;) {
  const step = walk(tree, answers);
  if (step.summary) {
    const s = step.summary;
    console.log(`\n${step.reflections.at(-1).text}\n\n${s.opener}\n`);
    for (const l of s.lines) console.log(`${l.name}: ${l.text} (${l.count} of 3)`);
    if (s.insight) console.log(`\n${s.insight}`);
    console.log(`\n${step.said.at(-1).text}`);
    break;
  }
  for (const n of step.said) console.log(`\n${n.text}`);
  console.log(`\n${step.question.text}`);
  step.question.options.forEach((o, i) => console.log(`  ${i + 1}. ${o.text}`));
  let pick;
  while (!(pick >= 1 && pick <= step.question.options.length)) {
    process.stdout.write("Pick 1 to 4: ");
    const { value, done } = await lines.next();
    if (done) process.exit(0);
    pick = Number(value);
  }
  answers.push(pick - 1);
}
rl.close();
