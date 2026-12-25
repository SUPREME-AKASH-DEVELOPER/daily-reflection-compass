import raw from "../tree/reflection-tree.json";
import { walk as go, type Tree } from "../tree/walk.js";

export const TREE = raw as unknown as Tree;
export const NODE = Object.fromEntries(TREE.nodes.map((n) => [n.id, n]));
export const QUESTIONS = TREE.nodes.filter((n) => n.type === "question");
export const walk = (answers: number[]) => go(TREE, answers);

export interface Evening { day: string; answers: number[] }
const KEY = "reflection:evenings";
export function evenings(): Evening[] {
  try {
    const list = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(list) ? list.filter((e) => e?.answers?.length === 9) : [];
  } catch { return []; }
}
export function save(list: Evening[]) {
  try { localStorage.setItem(KEY, JSON.stringify(list)); return true; } catch { return false; }
}
/** Up to 4 am still counts as the evening before. */
export const today = (d = new Date()) => { const x = new Date(d.getTime() - 4 * 36e5); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`; };
export const sayDay = (day: string) => new Date(`${day}T12:00`).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });
