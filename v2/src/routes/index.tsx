import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { EntryRow } from "../components/entry";
import { LinkIcon } from "../components/link-icon";
import { ThemeButton } from "../components/theme-button";
import { type Entry, headline, intro, links, projects, work } from "../content";
import headshot from "../images/headshot.jpg";

export const Route = createFileRoute("/")({ component: Home });

const entries = [...work, ...projects];

function Home() {
  const [open, setOpen] = useState<Record<string, boolean>>({});

  // A link such as /#dashi opens the page with that entry unfolded.
  useEffect(() => {
    const show = () => {
      const id = location.hash.slice(1);
      if (!entries.some((e) => e.id === id)) return;
      // Unfold fully before scrolling, or the page can be too short to reach the entry.
      requestAnimationFrame(() => {
        flushSync(() => setOpen((o) => ({ ...o, [id]: true })));
        const entry = document.getElementById(id);
        entry?.getAnimations({ subtree: true }).forEach((a) => a.finish());
        entry?.scrollIntoView();
      });
    };
    show();
    addEventListener("hashchange", show);
    return () => removeEventListener("hashchange", show);
  }, []);

  const toggle = (id: string) => {
    const opening = !open[id];
    setOpen({ ...open, [id]: opening });
    // The router wraps history.replaceState and scrolls on hash changes. Call the browser's own.
    History.prototype.replaceState.call(history, history.state, "", opening ? `#${id}` : location.pathname);
  };

  const list = (items: Entry[]) => (
    <ul className="entries">
      {items.map((e) => (
        <EntryRow key={e.id} entry={e} open={!!open[e.id]} onToggle={() => toggle(e.id)} />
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
        </nav>
        <ThemeButton />
      </header>

      <main>
        <section className="intro">
          <h1>{headline}</h1>
          <p>{intro}</p>
        </section>

        <section id="work">
          <h2>Work</h2>
          {list(work)}
        </section>

        <section id="projects">
          <h2>Projects</h2>
          {list(projects)}
        </section>
      </main>

      <footer>
        {links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            aria-label={l.label}
            title={l.label}
            target={l.href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
          >
            <LinkIcon name={l.label} />
          </a>
        ))}
      </footer>
    </>
  );
}
