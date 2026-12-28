import { useRef, useState } from "react";
import type { Shot } from "../content";

export function Gallery({ shots }: { shots: Shot[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [at, setAt] = useState(0);
  const step = (by: number) => setAt((at + by + shots.length) % shots.length);
  const shot = shots[at];

  return (
    <>
      <div className="gallery" data-count={shots.length}>
        {shots.map((s, i) => (
          <button
            key={s.src}
            aria-label={`Enlarge: ${s.alt}`}
            onClick={() => {
              setAt(i);
              dialog.current?.showModal();
            }}
          >
            <img src={s.src} alt={s.alt} width={s.w} height={s.h} loading="lazy" />
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Screenshot"
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        <img src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} loading="lazy" />
        <div className="lightbox-bar">
          <p>{shot.alt}</p>
          {shots.length > 1 && (
            <>
              <button onClick={() => step(-1)}>Previous</button>
              <button onClick={() => step(1)}>Next</button>
            </>
          )}
          <button onClick={() => dialog.current?.close()}>Close</button>
        </div>
      </dialog>
    </>
  );
}
