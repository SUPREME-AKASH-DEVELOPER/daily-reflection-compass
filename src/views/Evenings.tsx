import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Dialog } from "../ui";
import Pattern from "../Pattern";
import { QUESTIONS, evenings, save, sayDay, walk, type Evening } from "../tree";

export default function Evenings() {
  const [list, setList] = useState<Evening[] | null>(null);
  const [open, setOpen] = useState<Evening | null>(null);
  useEffect(() => setList(evenings().sort((a, b) => b.day.localeCompare(a.day))), []);
  const drop = (day: string) => { const n = list!.filter((e) => e.day !== day); setList(n); save(n); setOpen(null); };
  const share = (i: number) => { const l = list ?? []; return l.filter((e) => walk(e.answers).summary!.lines[i].count >= 2).length; };
  return (
    <section className="wrap overflow-x-clip pt-6 sm:pt-10">
      <h1 className="big">Your evenings</h1>
      {list?.length ? (
        <>
          <p className="mt-5 max-w-[52ch] text-xl text-soft">{list.length === 1 ? "One evening kept so far." : `Of ${list.length} evenings, ${share(0)} felt mostly in your hands, ${share(1)} were mostly about giving, and ${share(2)} reached wider than yourself.`}</p>
          <ul className="mt-12 grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-3 sm:gap-x-9 lg:grid-cols-4">
            {list.map((e, i) => (
              <li key={e.day}><button onClick={() => setOpen(e)} className="group block w-full text-left">
                <span className="paper p-beige lift block p-2.5 transition-transform duration-300 group-hover:-translate-y-1.5 sm:p-3.5" style={{ rotate: `${[-1.6, 1.2, -0.6, 1.8][i % 4]}deg` }}><Pattern answers={e.answers} className="block w-full" /></span>
                <span className="mt-4 block text-lg font-semibold">{sayDay(e.day)}</span>
              </button></li>
            ))}
          </ul>
        </>
      ) : list && (
        <div className="mt-5"><p className="max-w-[46ch] text-xl text-soft">Nothing kept yet. When you finish the nine questions you can keep the evening, and it shows up here as a small paper pattern.</p><Link className="btn mt-7" to="/">Start with today</Link></div>
      )}
      {open && (
        <Dialog title={sayDay(open.day)} onClose={() => setOpen(null)}>
          <p className="font-serif text-xl">{walk(open.answers).summary!.opener}</p>
          <dl className="mt-5">{QUESTIONS.map((q, i) => <div key={q.id} className="border-t border-rule py-3"><dt className="text-soft">{q.text}</dt><dd className="text-lg font-semibold">{q.options[open.answers[i]].text}</dd></div>)}</dl>
          <button className="link mt-3" onClick={() => drop(open.day)}>Delete this evening</button>
        </Dialog>
      )}
    </section>
  );
}
