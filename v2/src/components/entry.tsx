import type { Entry } from "../content";
import { Gallery } from "./gallery";

/** 0 is the sentence, 1 adds the paragraph, 2 adds everything else */
export type Level = 0 | 1 | 2;

export function EntryRow({ entry, level, onToggle }: { entry: Entry; level: Level; onToggle: () => void }) {
  const { id, name, when, line, more, how, stack, shots, github } = entry;
  return (
    <li id={id} className="entry" data-level={level}>
      <h3>
        <button aria-expanded={level === 2} aria-controls={`${id}-full`} onClick={onToggle}>
          <span className="name">
            {name}
            {when && <small>{when}</small>}
          </span>
          <span className="line">{line}</span>
        </button>
      </h3>
      <div className="fold" data-open={level >= 1} inert={level < 1}>
        <div>
          <p className="more">{more}</p>
        </div>
      </div>
      <div className="fold" id={`${id}-full`} data-open={level === 2} inert={level < 2}>
        <div>
          <ul className="how">
            {how.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
          <p className="stack">
            {stack}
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
