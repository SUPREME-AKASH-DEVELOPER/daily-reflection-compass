import type { ReactNode } from "react";
import { Link, NavLink, Route, Routes } from "react-router-dom";
import { Meta } from "./ui";
import Tonight from "./views/Tonight";
import Evenings from "./views/Evenings";
import Tree from "./views/Tree";

const item = ({ isActive }: { isActive: boolean }) => `inline-flex min-h-11 items-center font-semibold underline-offset-8 hover:underline ${isActive ? "underline decoration-pink decoration-2" : ""}`;
const Shell = ({ children }: { children: ReactNode }) => (
  <div className="paper p-table flex min-h-screen flex-col" style={{ backgroundSize: "60rem auto, 100% 100%" }}>
    <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-pink focus:px-4 focus:py-2 focus:text-night">Skip to content</a>
    <header className="wrap relative z-10 flex flex-wrap items-center justify-between gap-x-6 py-4">
      <Link to="/" reloadDocument className="flex min-h-11 items-center gap-2.5 font-serif text-[1.35rem] font-semibold"><img src="/icon.svg" alt="" width="36" height="36" className="h-9 w-9" />Daily Reflection</Link>
      <nav aria-label="Main" className="flex gap-x-7"><NavLink to="/evenings" className={item}>Your evenings</NavLink><NavLink to="/tree" className={item}>The tree</NavLink></nav>
    </header>
    <main id="main" className="flex flex-1 flex-col">{children}</main>
    <footer className="wrap relative z-10 mt-12 flex flex-wrap justify-between gap-x-8 gap-y-2 py-7 text-soft"><p>No account, no AI. Your answers stay on this device.</p><p>Made by <a className="font-semibold text-ink underline underline-offset-4" href="https://akash-portfolio-ashy.vercel.app/">Akash Lakhwan</a>. Code on <a className="font-semibold text-ink underline underline-offset-4" href="https://github.com/SUPREME-AKASH-DEVELOPER/daily-reflection-compass">GitHub</a>.</p></footer>
  </div>
);
const Lost = () => <section className="wrap grid flex-1 place-content-center justify-items-start gap-5 py-20"><h1 className="big">Nothing folded here</h1><p className="text-xl text-soft">There is no page at this address.</p><Link className="btn" to="/">Back to tonight</Link></section>;

export const Pages = () => (
  <Shell>
    <Meta />
    <Routes>
      <Route path="/" element={<Tonight />} />
      <Route path="/evenings" element={<Evenings />} />
      <Route path="/tree" element={<Tree />} />
      <Route path="*" element={<Lost />} />
    </Routes>
  </Shell>
);
