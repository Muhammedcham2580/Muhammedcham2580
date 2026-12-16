"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { GALLERY } from "@/lib/site";

export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (dir: number) => setOpen((i) => (i === null ? i : (i + dir + GALLERY.length) % GALLERY.length)),
    []
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    // Load the neighbouring photos in advance so next/previous is instant
    [1, -1].forEach((d) => {
      const img = new window.Image();
      img.src = GALLERY[(open + d + GALLERY.length) % GALLERY.length].src;
    });
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close, step]);

  const current = open === null ? null : GALLERY[open];

  return (
    <>
      <div className="gallery">
        {GALLERY.map((g, i) => (
          <button
            key={g.src}
            type="button"
            className={`gallery-item reveal${g.size ? ` ${g.size}` : ""}`}
            onClick={() => setOpen(i)}
            aria-label={`View photo: ${g.label}`}
          >
            <Image src={g.src} alt={g.label} fill sizes="(max-width: 900px) 50vw, 25vw" />
            <span className="gallery-caption">{g.label}</span>
          </button>
        ))}
      </div>

      {current && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={current.label} onClick={close}>
          <button type="button" className="lb-close" onClick={close} aria-label="Close">×</button>
          <button
            type="button"
            className="lb-nav lb-prev"
            onClick={(e) => { e.stopPropagation(); step(-1); }}
            aria-label="Previous photo"
          >‹</button>
          <figure onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={current.src} src={current.src} alt={current.label} />
            <figcaption>{current.label} · {open! + 1} / {GALLERY.length}</figcaption>
          </figure>
          <button
            type="button"
            className="lb-nav lb-next"
            onClick={(e) => { e.stopPropagation(); step(1); }}
            aria-label="Next photo"
          >›</button>
        </div>
      )}
    </>
  );
}
