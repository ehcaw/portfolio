import type { Entry } from "../content";
import { Gallery } from "./gallery";

export function EntryRow({ entry, open, onToggle }: { entry: Entry; open: boolean; onToggle: () => void }) {
  const { id, name, when, line, more, stack, shots, site, github } = entry;
  return (
    <li id={id} className="entry" data-open={open}>
      <h3>
        <button aria-expanded={open} aria-controls={`${id}-full`} onClick={onToggle}>
          <span className="name">
            {name}
            {when && <small>{when}</small>}
          </span>
          <span className="line">{line}</span>
        </button>
      </h3>
      <div className="fold" id={`${id}-full`} inert={!open}>
        <div>
          <p className="more">{more}</p>
          <p className="stack">
            {stack}
            {site && (
              <a href={site} target="_blank" rel="noreferrer">
                {new URL(site).hostname}
              </a>
            )}
            {github && (
              <a href={github} target="_blank" rel="noreferrer">
                Source on GitHub
              </a>
            )}
          </p>
          {shots && <Gallery shots={shots} />}
        </div>
      </div>
    </li>
  );
}
