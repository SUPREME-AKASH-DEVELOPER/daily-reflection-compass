import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Fold from "../Fold";
import Pattern from "../Pattern";
import { NODE, QUESTIONS, evenings, save, today, walk } from "../tree";

type Stage = "start" | "shut" | "turn" | "open" | "summary";
const LIVE = "reflection:tonight";

export default function Tonight() {
  const [answers, setAnswers] = useState<number[]>([]);
  const [stage, setStage] = useState<Stage>("start");
  const [left, setLeft] = useState(0);
  const title = useRef<HTMLHeadingElement>(null);
  const timer = useRef(0);
  const busy = useRef(false);
  useEffect(() => {
    try { const a = JSON.parse(sessionStorage.getItem(LIVE) ?? "[]"); if (Array.isArray(a) && a.length && a.length < 9) setLeft(a.length); } catch { /* start fresh */ }
    return () => clearTimeout(timer.current);
  }, []);
  const hold = (a: number[]) => { setAnswers(a); try { sessionStorage.setItem(LIVE, JSON.stringify(a)); } catch { /* fine without it */ } };
  const focus = () => setTimeout(() => title.current?.focus({ preventScroll: true }), 30);
  const step = walk(answers);
  const n = answers.length;

  /** Stand the flaps up, change what's written on them, and fold them back. */
  const turn = (then: () => void) => {
    if (busy.current) return;
    busy.current = true;
    setStage("turn");
    timer.current = window.setTimeout(() => { busy.current = false; then(); focus(); }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 30 : 620);
  };
  const pick = (i: number) => turn(() => {
    const a = [...answers, i];
    hold(a);
    setStage(walk(a).said.length ? "open" : "shut");
  });
  const back = () => turn(() => { hold(answers.slice(0, -1)); setStage("shut"); });
  const on = () => turn(() => setStage(step.question ? "shut" : "summary"));
  const begin = (a: number[]) => { hold(a); setLeft(0); setStage("shut"); scrollTo({ top: 0 }); focus(); };

  if (stage === "start") return (
    <section className="wrap grid flex-1 items-center gap-y-16 overflow-x-clip pb-10 pt-6 lg:grid-cols-[1.05fr_1fr] lg:gap-x-14">
      <div>
        <h1 className="big">How was today, really?</h1>
        <p className="mt-6 max-w-[40ch] text-xl text-soft">{NODE.START.text}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
          <button className="btn text-lg" onClick={() => begin([])}>Unfold today</button>
          {left > 0 && <button className="link" onClick={() => { try { begin(JSON.parse(sessionStorage.getItem(LIVE)!)); } catch { begin([]); } }}>Carry on from question {left + 1}</button>}
        </div>
      </div>
      <div aria-hidden="true" className="-rotate-[8deg] py-10 lg:py-20"><Fold state="peek" /></div>
    </section>
  );
  if (stage === "summary" && step.summary) return <Read answers={answers} title={title} onAgain={() => { hold([]); setStage("start"); scrollTo({ top: 0 }); }} />;

  const q = step.question ?? QUESTIONS[8];
  const said = step.said, reply = said.find((x) => x.type === "reflection"), bridge = said.find((x) => x.type === "bridge");
  const reading = stage === "open" && reply;
  return (
    <section className="stage relative flex flex-1 flex-col items-center overflow-x-clip px-5 pb-[calc(var(--s)/2-3.5rem)] pt-2 sm:pt-6">
      <div className={`ask flex min-h-[8.6rem] w-full max-w-[46rem] flex-col items-center justify-end pb-8 text-center transition-opacity duration-300 sm:min-h-[11rem] ${stage === "shut" ? "" : "opacity-0"}`}>
        {!reading && <h1 ref={title} tabIndex={-1} className="text-[clamp(1.6rem,4.4vw,2.9rem)]">{q.text}</h1>}
      </div>
      <Fold state={stage === "summary" ? "turn" : stage} options={(reading ? undefined : q.options.map((o) => o.text))} onPick={pick}>
        {reading && (
          <div className="appear">
            <h1 ref={title} tabIndex={-1} className="font-serif text-[clamp(1.06rem,4.9cqw,1.5rem)] !font-medium !leading-[1.36] !tracking-normal">{reply.text}</h1>
            <p className="mt-[4cqh] text-[clamp(0.95rem,3.4cqw,1.05rem)] text-soft">{bridge?.text}</p>
            <button className="btn mt-[3cqh] justify-self-center" onClick={on}>{step.question ? "Go on" : "Read it back"}</button>
          </div>
        )}
      </Fold>
      <div className="where relative z-10 mt-9 flex min-h-11 items-center gap-4 whitespace-nowrap sm:gap-6">
        {!reading && <>
          <span className="flex gap-1 sm:gap-1.5" aria-hidden="true">{QUESTIONS.map((x, i) => <svg key={x.id} viewBox="0 0 12 12" className="h-3.5 w-3.5"><path d={i % 2 ? "M0 12h12L6 0z" : "M0 0h12L6 12z"} fill={i < n ? "#f0bfcf" : i === n ? "#8f45e2" : "#4b4751"} /></svg>)}</span>
          <span className="font-medium">Question {Math.min(n + 1, 9)} of 9</span>
          {n > 0 && <button className="link" onClick={back}>Back</button>}
        </>}
      </div>
    </section>
  );
}

function Read({ answers, title, onAgain }: { answers: number[]; title: React.RefObject<HTMLHeadingElement>; onAgain: () => void }) {
  const { summary, said, reflections } = walk(answers);
  const [kept, setKept] = useState<"" | "yes" | "no">("");
  const s = summary!;
  const keep = () => {
    const day = today();
    const ok = save([{ day, answers }, ...evenings().filter((e) => e.day !== day)]);
    setKept(ok ? "yes" : "no");
    if (ok) try { sessionStorage.removeItem(LIVE); } catch { /* nothing to tidy */ }
  };
  return (
    <section className="wrap overflow-x-clip pb-6 pt-4 sm:pt-8">
      <div className="paper p-beige on-paper appear relative mx-auto max-w-[62rem] rounded-[3px] px-5 pb-10 pt-12 shadow-2xl sm:px-14 sm:pb-14 sm:pt-16">
        <span aria-hidden="true" className="tape paper p-pink -top-4 left-1/2 -translate-x-1/2 -rotate-2" />
        <div className="grid gap-9 md:grid-cols-[1fr_15rem] md:gap-14">
          <div>
            <h1 ref={title} tabIndex={-1} className="text-[clamp(2rem,5vw,3.5rem)]">{s.opener}</h1>
            <dl className="mt-8">
              {s.lines.map((l) => (
                <div key={l.name} className="grid grid-cols-[1fr_auto] items-center gap-x-4 border-t border-rule py-3.5 text-lg sm:grid-cols-[8.5rem_1fr_auto]">
                  <dt className="font-semibold">{l.name}</dt>
                  <dd className="col-span-2 row-start-2 sm:col-span-1 sm:row-start-auto">{l.text}</dd>
                  <dd className="flex gap-1.5" aria-label={`${l.count} of 3`}>{[0, 1, 2].map((i) => <svg key={i} viewBox="0 0 12 12" className="h-4 w-4" aria-hidden="true"><path d="M0 0h12L6 12z" fill={i < l.count ? "#5a209f" : "#c4b08a"} /></svg>)}</dd>
                </div>
              ))}
            </dl>
          </div>
          <figure className="w-44 md:w-auto"><div className="rotate-2 bg-[#fbf5ea] p-3 shadow-lg"><Pattern answers={answers} className="block w-full" /></div><figcaption className="mt-4 text-soft">Your nine answers, folded into a pattern</figcaption></figure>
        </div>
        {s.insight && <p className="mt-8 max-w-[54ch] font-serif text-2xl leading-snug">{s.insight}</p>}
        <details className="mt-7 border-t border-rule pt-3"><summary className="link !inline-block cursor-pointer py-2.5">Read the three replies again</summary><ul className="mt-2 grid max-w-[62ch] gap-3 text-lg">{reflections.map((r) => <li key={r.id}>{r.text}</li>)}</ul></details>
        {s.tone === "heavy" && <p className="paper p-pink mt-7 rounded-[3px] px-5 py-4 text-lg">If most evenings feel like this, talk to someone you trust or a doctor. In India, Tele-MANAS answers free, day and night, on <a className="font-semibold underline underline-offset-4" href="tel:14416">14416</a>.</p>}
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3" aria-live="polite">
          {kept === "yes" ? <p className="text-lg font-semibold">Kept. <Link className="link" to="/evenings">See your evenings</Link></p> : <button className="btn" onClick={keep}>Keep this evening</button>}
          <button className="link" onClick={onAgain}>{kept === "yes" ? "Close" : "Let it go"}</button>
          {kept === "no" && <p className="font-semibold text-[#8f1c48]">This browser won’t let me save anything. A private window does that.</p>}
        </div>
      </div>
      <p className="mt-8 text-center text-lg text-soft">{said[said.length - 1].text} {NODE.END.text}</p>
    </section>
  );
}
