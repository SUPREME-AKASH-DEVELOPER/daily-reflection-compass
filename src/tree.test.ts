import { describe, expect, it } from "vitest";
import raw from "../tree/reflection-tree.json";
import { walk, type Tree } from "../tree/walk.js";

const tree = raw as unknown as Tree;

describe("the tree", () => {
  it("has the 36 nodes the design asks for", () => {
    const n: Record<string, number> = {};
    tree.nodes.forEach((x) => (n[x.type] = (n[x.type] ?? 0) + 1));
    expect(n).toEqual({ start: 1, question: 9, decision: 4, reflection: 15, bridge: 5, summary: 1, end: 1 });
  });
  it("finishes on all 262,144 ways to answer, and every node gets used", () => {
    const seen = new Set<string>(), tones = new Set<string>();
    for (let k = 0; k < 4 ** 9; k++) {
      const a = Array.from({ length: 9 }, (_, i) => Math.floor(k / 4 ** i) % 4);
      const s = walk(tree, a);
      if (s.question || !s.summary?.opener || s.reflections.length !== 3) throw new Error(`Stuck on ${a}`);
      s.trail.forEach((t) => seen.add(t));
      tones.add(s.summary.tone);
    }
    expect(seen.size).toBe(36);
    expect(tones.size).toBe(4);
  }, 60000);
  it("always gives the same result for the same answers", () => {
    const a = [0, 2, 1, 3, 1, 0, 2, 2, 1];
    expect(walk(tree, a)).toEqual(walk(tree, a));
  });
  it("answers a stuck day with care, whatever came before", () => {
    expect(walk(tree, [0, 0, 3]).reflections[0].id).toBe("A1_R_HARD");
    expect(walk(tree, [0, 0, 3, 3, 0, 0, 1, 2, 2]).summary?.tone).toBe("heavy");
  });
  it("keeps every option short enough for a flap", () => tree.nodes.flatMap((n) => n.options ?? []).forEach((o) => expect(o.text.length).toBeLessThanOrEqual(28)));
});
