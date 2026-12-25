// Draws tree-diagram.md from reflection-tree.json, so the picture can't drift from the data.
import { readFileSync, writeFileSync } from "node:fs";
const { nodes } = JSON.parse(readFileSync(new URL("./reflection-tree.json", import.meta.url), "utf8"));
const clean = (t) => t.replace(/"/g, "'");
const short = (t) => clean(t.length > 46 ? t.slice(0, t.lastIndexOf(" ", 46)) + "…" : t);
const count = (when) => Object.entries(when).map(([s, r]) => `${s.split(":").pop()} ${r.min ? `${r.min}+` : `0-${r.max}`}`).join(", ");
const box = { start: (n) => `(["Start"])`, question: (n) => `["${clean(n.text)}"]`, decision: (n) => `{"${n.id}"}`, reflection: (n) => `("${short(n.text)}")`, bridge: (n) => `>"${clean(n.text)}"]`, summary: () => `[["Summary"]]`, end: () => `(["Good night"])` };
const lines = nodes.map((n) => `  ${n.id}${box[n.type](n)}`);
for (const n of nodes) {
  if (n.type === "decision" && n.sets) lines.push(`  ${n.id} -->|"picks the opening line"| ${n.default}`);
  else if (n.type === "decision") { n.rules.forEach((r) => lines.push(`  ${n.id} -->|"${count(r.when)}"| ${r.next}`)); lines.push(`  ${n.id} -->|"otherwise"| ${n.default}`); }
  else if (n.next) lines.push(`  ${n.id} --> ${n.next}`);
}
writeFileSync(new URL("./tree-diagram.md", import.meta.url), `# The tree\n\nDrawn from \`reflection-tree.json\` by \`npm run diagram\`.\n\n\`\`\`mermaid\nflowchart TD\n${lines.join("\n")}\n\`\`\`\n`);
