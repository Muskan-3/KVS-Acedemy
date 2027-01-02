"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Google map that loads only when the visitor scrolls near it: it downloads
 * about 450 KB of scripts. The box keeps its size, so nothing moves.
 */
export function LazyMap({ src, title }: { src: string; title: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    if (!box.current) return;
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), {
      rootMargin: "300px",
    });
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  const map = (
    <iframe title={title} src={src} referrerPolicy="no-referrer-when-downgrade" className="block size-full" />
  );
  return (
    <div ref={box} className="h-80 w-full bg-sand-100 sm:h-96">
      {near ? map : <noscript>{map}</noscript>}
    </div>
  );
}
