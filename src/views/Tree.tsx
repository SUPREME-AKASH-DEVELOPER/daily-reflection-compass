import { Link } from "react-router-dom";
import { NODE, QUESTIONS, TREE } from "../tree";

const AXES = [
  { id: "A1", name: "Agency", signal: "axis1:internal", yes: "something you did", no: "something outside you", paper: "p-purple on-dark", from: "How much of the day felt like yours to change. It borrows from Julian Rotter’s work on locus of control and Carol Dweck’s on mindset." },
  { id: "A2", name: "Orientation", signal: "axis2:contribution", yes: "giving", no: "expecting", paper: "p-pink on-paper", from: "What you put in, next to what you hoped to get back. The idea comes from research on organisational citizenship, the useful things people do that no job description asks for." },
  { id: "A3", name: "Radius", signal: "axis3:outward", yes: "other people", no: "yourself", paper: "p-beige on-paper", from: "How far your attention reached, from yourself to the people your work is for. It’s inspired by Abraham Maslow’s later writing on looking past oneself." },
];
const WHEN = [["_R_HARD", "The day was too much"], ["_R3", "All three"], ["_R2", "Two of three"], ["_R1", "One of three"], ["_R0", "None"]];

/** A small fortune teller with its flaps shaded by where each answer leads. */
const Flaps = ({ hit }: { hit: boolean[] }) => (
  <svg viewBox="0 0 40 40" className="h-14 w-14 shrink-0" aria-hidden="true">{["M0 0h40L20 20z", "M0 0v40l20-20z", "M40 0v40L20 20z", "M0 40h40L20 20z"].map((d, i) => <path key={d} d={d} fill="currentColor" fillOpacity={hit[i] ? 0.95 : 0.22} stroke="currentColor" strokeOpacity="0.5" strokeWidth="0.6" />)}</svg>
);

export default function Tree() {
  return (
    <>
      <section className="wrap overflow-x-clip pt-6 sm:pt-10">
        <h1 className="big">The whole tree</h1>
        <p className="mt-5 max-w-[56ch] text-xl text-soft">Nothing here is generated. These are all nine questions, the rules that choose a reply, and all fifteen replies. The same answers always lead to the same words.</p>
      </section>
      {AXES.map((a) => (
        <section key={a.id} className="wrap overflow-x-clip pt-12">
          <div className={`paper ${a.paper} rounded-[3px] px-5 py-9 shadow-2xl sm:px-12 sm:py-12`}>
            <h2 className="text-4xl sm:text-5xl">{a.name}</h2>
            <p className="mt-3 max-w-[62ch] text-lg text-soft">{a.from}</p>
            <ol className="mt-8 grid gap-8 lg:grid-cols-3">
              {QUESTIONS.filter((q) => q.id.startsWith(a.id)).map((q) => {
                const hit = q.options.map((o) => o.signals.includes(a.signal));
                return (
                  <li key={q.id} className="flex gap-4"><Flaps hit={hit} />
                    <div><h3 className="font-sans text-lg !font-semibold !leading-snug !tracking-normal">{q.text}</h3><ul className="mt-2">{q.options.map((o, i) => <li key={o.text} className={hit[i] ? "font-semibold" : "text-soft"}>{o.text}</li>)}</ul></div>
                  </li>
                );
              })}
            </ol>
            <p className="mt-9 border-t border-ink/25 pt-5 text-lg">Bold answers point to {a.yes}. The rest point to {a.no}. The count picks one reply:</p>
            <dl className="mt-3">
              {WHEN.map(([id, t]) => <div key={id} className="grid gap-x-8 border-t border-ink/20 py-3.5 text-lg md:grid-cols-[12rem_1fr]"><dt className="font-semibold">{t}</dt><dd>{NODE[a.id + id].text}</dd></div>)}
            </dl>
          </div>
        </section>
      ))}
      <section className="wrap grid gap-8 overflow-x-clip pt-20 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <h2 className="text-4xl sm:text-5xl">What it is, and isn’t</h2>
        <div className="grid gap-4 text-lg text-soft">
          <p>The tree has {TREE.nodes.length} nodes and 262,144 ways through it. A test walks every one of them, so nobody gets stuck.</p>
          <p>It’s a way to pause, not a test of your character and not therapy. Nine taps can’t know your life. If a reply doesn’t fit, the reply is wrong, not you.</p>
          <p>If things are heavy, talk to someone you trust or a doctor. In India, Tele-MANAS answers free, day and night, on <a className="font-semibold text-ink underline underline-offset-4" href="tel:14416">14416</a>.</p>
          <p><Link className="btn mt-3" to="/">Answer today’s nine</Link></p>
        </div>
      </section>
    </>
  );
}
