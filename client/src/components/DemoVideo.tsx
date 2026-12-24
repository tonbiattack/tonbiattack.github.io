import { useCallback, useEffect, useRef, useState } from "react";
import type { Demo, DemoLabels } from "@/content/types";
import { ja } from "@/content/ja";

export type { Demo };

const DEFAULT_LABELS: DemoLabels = ja.demoLabels;

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const HOVER = "(hover: hover) and (pointer: fine)";

function media(query: string, fallback: boolean) {
  if (typeof window === "undefined" || !window.matchMedia) return fallback;
  return window.matchMedia(query).matches;
}

/**
 * A short capture of the app in use.
 *
 * Nothing is downloaded until someone asks for it: the video element starts
 * with a poster only, and the source is attached on the first play. Hover
 * starts the clip on a device with a real pointer; touch devices and keyboards
 * use the visible button. Playback stops when the clip leaves the viewport, and
 * a reduced-motion preference keeps the poster until the button is pressed.
 */
export function DemoVideo({
  demo,
  labels = DEFAULT_LABELS,
}: {
  demo?: Demo;
  labels?: DemoLabels;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [reduced, setReduced] = useState(() => media(REDUCED_MOTION, false));
  const [hoverable, setHoverable] = useState(() => media(HOVER, true));

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const reducedQuery = window.matchMedia(REDUCED_MOTION);
    const hoverQuery = window.matchMedia(HOVER);
    const sync = () => {
      setReduced(reducedQuery.matches);
      setHoverable(hoverQuery.matches);
    };
    reducedQuery.addEventListener("change", sync);
    hoverQuery.addEventListener("change", sync);
    return () => {
      reducedQuery.removeEventListener("change", sync);
      hoverQuery.removeEventListener("change", sync);
    };
  }, []);

  const play = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (!loaded) {
      video.src = demo?.src ?? "";
      setLoaded(true);
    }
    void video.play().catch(() => {
      // Autoplay can be refused; the button stays available.
    });
  }, [demo?.src, loaded]);

  const pause = useCallback(() => {
    videoRef.current?.pause();
  }, []);

  const toggle = useCallback(() => {
    if (videoRef.current?.paused === false) pause();
    else play();
  }, [pause, play]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (records) => {
        for (const record of records) {
          if (!record.isIntersecting) video.pause();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  if (!demo) return null;

  const duration = demo.duration ? labels.duration(demo.duration) : "";

  return (
    <figure className="demo">
      <div
        className="demo-frame"
        style={{ aspectRatio: `${demo.width} / ${demo.height}` }}
      >
        <video
          ref={videoRef}
          poster={demo.poster}
          width={demo.width}
          height={demo.height}
          muted
          loop
          playsInline
          preload="none"
          aria-label={`${demo.label}${duration}`}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onPointerEnter={() => {
            if (hoverable && !reduced) play();
          }}
          onPointerLeave={() => {
            if (hoverable && !reduced) pause();
          }}
          onClick={toggle}
        />
        <button
          type="button"
          className="demo-toggle"
          aria-label={playing ? labels.pause : `${labels.play}${duration}`}
          aria-pressed={playing}
          onClick={toggle}
        >
          <span aria-hidden="true">{playing ? labels.pauseShort : labels.playShort}</span>
        </button>
      </div>
      <figcaption>{demo.label}</figcaption>
    </figure>
  );
}
