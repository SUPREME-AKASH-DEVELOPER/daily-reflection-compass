import type { CSSProperties, ReactNode } from "react";

const PAPER = ["p-purple on-dark", "p-pink on-paper", "p-beige on-paper", "p-rose on-dark"];
const REAR = ["p-pink", "p-beige", "p-purple", "p-beige"];
// Top, left, right, bottom, so reading order matches where the flaps sit.
const TURN = [0, -90, 90, 180];

/** Four paper flaps over a square. "shut" shows them, "turn" stands them up, "open" lays them back. */
export default function Fold({ state, options, onPick, children }: { state: "shut" | "turn" | "open" | "peek"; options?: string[]; onPick?: (i: number) => void; children?: ReactNode }) {
  return (
    <div className="lift">
      <div className={`fold ${state}`}>
        <div className="in paper p-beige on-paper">{state === "open" && children}</div>
        {TURN.map((r, i) => (
          <div key={r} className="side" style={{ "--r": `${r}deg`, "--d": i, "--w": i === 0 || i === 3 ? "46%" : "29%" } as CSSProperties}>
            <div className="flap">
              <span className={`face rear paper ${REAR[i]}`} />
              {options ? <button className={`face paper ${PAPER[i]}`} onClick={() => onPick?.(i)} disabled={state !== "shut"} data-flap><span className="t">{options[i]}</span></button> : <span className={`face paper ${PAPER[i]}`} />}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
