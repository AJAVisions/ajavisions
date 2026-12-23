"use client";

import { useLayoutEffect, useRef } from "react";
import { lockScroll } from "@/lib/scroll";
import type { Piece } from "@/lib/work";

/** The full video, with sound, over the page. */
export function Player({ piece, onClose }: { piece: Piece | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  // Opened before the browser paints, so the tap that asked for the video can also start it (see play() in showcase.tsx).
  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (piece && !dialog.open) dialog.showModal();
    if (!piece && dialog.open) dialog.close();
    lockScroll(Boolean(piece));
    return () => lockScroll(false);
  }, [piece]);

  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()} aria-label={piece ? `${piece.category} video` : undefined} className="player">
      {piece && (
        <div className="flex flex-col items-end gap-3">
          <button type="button" onClick={onClose} className="btn btn-quiet min-h-11 bg-background px-5">
            Close
          </button>
          <video
            key={piece.slug}
            src={`/work/${piece.slug}.mp4`}
            poster={`/work/${piece.slug}.webp`}
            controls
            autoPlay
            playsInline
            className={`rounded-2xl bg-black ${piece.wide ? "aspect-video w-[min(92vw,70rem,140svh)]" : "aspect-[9/16] w-[min(88vw,45svh,29rem)]"}`}
          />
        </div>
      )}
    </dialog>
  );
}
