import { useEffect, useRef } from 'react';
import useReducedMotion from '../lib/useReducedMotion';

/**
 * A silent, looping video that behaves like a moving image in the gallery.
 * It only plays while it is on screen (and pauses when scrolled away), so it
 * costs nothing elsewhere on the page. With prefers-reduced-motion it never
 * autoplays: the poster frame shows, with controls to play it on request.
 */
export default function LoopVideo({ image }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const v = ref.current;
    if (!v || reduced) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.35 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduced]);

  const { video, poster, w, h, alt } = image;
  return (
    <div className="loopvideo" style={{ '--ar': `${w} / ${h}`, maxWidth: `${w}px` }}>
      <video
        ref={ref}
        src={video}
        poster={poster}
        width={w}
        height={h}
        muted
        loop
        playsInline
        preload="metadata"
        controls={reduced}
        aria-label={alt}
      />
    </div>
  );
}
