"use client";

import { useLayoutEffect, useRef } from "react";
import type { Piece } from "@/lib/work";

/** The full video, with sound, over the page. */
export function Player({ piece, onClose }: { piece: Piece | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  // Opened before the browser paints, so the tap that asked for the video can also start it (see play() in feed.tsx).
  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (piece && !dialog.open) dialog.showModal();
    if (!piece && dialog.open) dialog.close();
    document.documentElement.toggleAttribute("data-locked", Boolean(piece));
    return () => document.documentElement.removeAttribute("data-locked");
  }, [piece]);

  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()} aria-label={piece ? `${piece.category} video` : undefined} className="player">
      {piece && (
        <div className="player-body">
          <button type="button" onClick={onClose} className="btn btn-quiet">
            Close
          </button>
          <video key={piece.slug} src={`/work/${piece.slug}.mp4`} poster={`/work/${piece.slug}.webp`} controls autoPlay playsInline />
        </div>
      )}
    </dialog>
  );
}
