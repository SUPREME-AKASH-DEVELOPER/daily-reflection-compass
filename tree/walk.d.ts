export interface Option { text: string; signals: string[] }
export interface Node { id: string; type: "start" | "question" | "decision" | "reflection" | "bridge" | "summary" | "end"; text: string; next?: string; options: Option[]; rules: { when: Record<string, { min?: number; max?: number }>; next: string; value?: string }[]; default: string }
export interface Summary { tone: string; opener: string; lines: { name: string; count: number; text: string }[]; insight: string | null }
export interface Tree { name: string; start: string; nodes: Node[] }
export interface Step { question: Node | null; said: Node[]; reflections: Node[]; summary: Summary | null; signals: Record<string, number>; trail: string[] }
export function walk(tree: Tree, answers: number[]): Step;
