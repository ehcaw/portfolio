import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { EntryRow, type Level } from "../components/entry";
import { ThemeButton } from "../components/theme-button";
import { type Entry, headline, intro, links, projects, work } from "../content";
import headshot from "../images/headshot.jpg";

export const Route = createFileRoute("/")({ component: Home });

const entries = [...work, ...projects];
const levels: Level[] = [0, 1, 2];
const all = (level: Level) => Object.fromEntries(entries.map((e) => [e.id, level])) as Record<string, Level>;

/** Reading time at 230 words a minute, counted from the copy so it stays true. */
const times = levels.map((level) => {
  const text = [headline, intro, ...entries.flatMap((e) => [e.name, e.line, level > 0 && e.more, level > 1 && [...e.how, e.stack].join(" ")])];
  const seconds = (text.filter(Boolean).join(" ").split(/\s+/).length / 230) * 60;
  if (seconds < 55) return `${Math.round(seconds / 10) * 10} seconds`;
  const minutes = Math.round(seconds / 60);
  return minutes === 1 ? "1 minute" : `${minutes} minutes`;
});

function Home() {
  const [open, setOpen] = useState(() => all(0));
  const shared = levels.find((l) => entries.every((e) => open[e.id] === l));

  // A link such as /#dashi opens the page with that entry unfolded.
  useEffect(() => {
    const show = () => {
      const id = location.hash.slice(1);
      if (!entries.some((e) => e.id === id)) return;
      setOpen((o) => ({ ...o, [id]: 2 }));
      document.getElementById(id)?.scrollIntoView();
    };
    show();
    addEventListener("hashchange", show);
    return () => removeEventListener("hashchange", show);
  }, []);

  const toggle = (id: string) => {
    const opening = open[id] !== 2;
    setOpen({ ...open, [id]: opening ? 2 : 0 });
    history.replaceState(history.state, "", opening ? `#${id}` : location.pathname);
  };

  const list = (items: Entry[]) => (
    <ul className="entries">
      {items.map((e) => (
        <EntryRow key={e.id} entry={e} level={open[e.id]} onToggle={() => toggle(e.id)} />
      ))}
    </ul>
  );

  return (
    <>
      <header>
        <a className="me" href="/">
          <img src={headshot} alt="" width="900" height="900" />
          Ryan Nguyen
        </a>
        <nav>
          <a href="#work">Work</a>
          <a href="#projects">Projects</a>
          <a href="https://github.com/ehcaw" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </nav>
        <ThemeButton />
        <a className="pill" href={links[0].href}>
          Email me
        </a>
      </header>

      <main>
        <section className="intro">
          <h1>{headline}</h1>
          <p>{intro}</p>
          <fieldset className="length">
            <legend>How long have you got?</legend>
            <div>
              {levels.map((l) => (
                <label key={l}>
                  <input type="radio" name="length" checked={shared === l} onChange={() => setOpen(all(l))} />
                  {times[l]}
                </label>
              ))}
            </div>
          </fieldset>
        </section>

        <section id="work">
          <h2>Work</h2>
          {list(work)}
        </section>

        <section id="projects">
          <h2>Projects</h2>
          {list(projects)}
        </section>

        <section className="hi">
          <h2>Say hi</h2>
          <p>I'm always up for chatting about new technologies, startups, or anything at all.</p>
          <ul>
            {links.map((l) => (
              <li key={l.label}>
                <a className="pill" href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}
