import { QUESTIONS } from "./tree";

const C = ["#8f45e2", "#5a209f", "#f0bfcf", "#c9517f"];
const T = ["M0 0h20L0 20z", "M0 0h20v20z", "M20 0v20H0z", "M0 0l20 20H0z"];
/** Nine answers as nine folded squares, like patchwork. The same answers make the same pattern. */
export default function Pattern({ answers, className = "" }: { answers: number[]; className?: string }) {
  return (
    <svg viewBox="0 0 60 60" className={className} role="img" aria-label="A paper pattern made from the nine answers">
      <rect width="60" height="60" fill="#e6d8bf" />
      {QUESTIONS.map((q, i) => {
        const a = answers[i];
        if (a === undefined) return null;
        return <g key={q.id} transform={`translate(${(i % 3) * 20} ${Math.floor(i / 3) * 20})`}><path d={T[(a + i) % 4]} fill={C[a]} /><path d={T[(a + i + 2) % 4]} fill={["#d3bd99", "#f1e7d6"][(a + i) % 2]} /></g>;
      })}
      <path d="M20 0v60M40 0v60M0 20h60M0 40h60" stroke="#1d1420" strokeOpacity="0.18" strokeWidth="0.5" />
    </svg>
  );
}
