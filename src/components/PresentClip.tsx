import { useEffect, useRef, useState } from "react";
import { presentIntro } from "../data";

export default function PresentClip({
  active,
  src,
  poster,
  h,
  mask,
  rest = 4,
  dip = true,
  onError,
}: {
  active: boolean;
  src: string;
  poster: string;
  h: string;
  mask: string;
  rest?: number;
  dip?: boolean;
  onError: () => void;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const timers = useRef<number[]>([]);
  const fail = useRef(onError);
  fail.current = onError;
  const [faded, setFaded] = useState(false);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };
  const stop = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  const play = () => {
    const v = ref.current;
    if (!v) return;
    setFaded(false);
    const startAt = !presentIntro && src.includes("present") ? 0.65 : 0;
    try {
      if (v.readyState >= 1) v.currentTime = startAt;
    } catch {
      /* ignore seek before metadata */
    }
    void v.play().catch(() => {
      const unlock = () => {
        void v.play().catch(() => {});
      };
      window.addEventListener("touchstart", unlock, { once: true, passive: true });
      window.addEventListener("scroll", unlock, { once: true, passive: true });
    });
  };

  useEffect(() => {
    stop();
    const v = ref.current;
    if (!v) return;
    if (active) play();
    else v.pause();
    return stop;
  }, [active]); // eslint-disable-line react-hooks/exhaustive-deps

  const ended = () => {
    stop();
    later(() => {
      if (dip) {
        setFaded(true);
        later(play, 320);
      } else {
        play();
      }
    }, (rest + Math.random() * 1.2) * 1000);
  };

  return (
    <div
      className={`scene-img relative aspect-[788/698] ${h}`}
      style={{
        WebkitMaskImage: mask,
        maskImage: mask,
        WebkitMaskComposite: "source-in",
        maskComposite: "intersect",
        opacity: faded ? 0 : 1,
        transition: "opacity .35s",
      }}
    >
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        playsInline
        preload="auto"
        onLoadedMetadata={(e) => {
          if (!presentIntro && src.includes("present")) {
            e.currentTarget.currentTime = 0.65;
          }
        }}
        className="absolute inset-0 h-full w-full object-contain"
        onEnded={ended}
        onError={() => fail.current()}
      />
    </div>
  );
}
