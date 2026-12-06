"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

interface LazyVideoProps {
  src: string;
  poster: string;
  className?: string;
}

/**
 * Vídeo que só começa a baixar quando está perto da tela, e pausa quando sai.
 * Antes o vídeo (63 MB) carregava junto com a página, mesmo sem ninguém rolar até ele.
 */
export default function LazyVideo({ src, poster, className = "" }: LazyVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoad(true);
          if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            el.play().catch(() => {});
          }
        } else {
          el.pause();
        }
      },
      { rootMargin: "250px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const el = ref.current;
    if (!el) return;
    setLoad(true);
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <video
        ref={ref}
        className="h-full w-full object-cover"
        src={load ? src : undefined}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        aria-label="Vídeo de apresentação da estrutura da ASSEIT"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pausar vídeo" : "Reproduzir vídeo"}
        className="absolute bottom-3 right-3 grid h-11 w-11 place-items-center rounded-full bg-navy-950/60 text-white backdrop-blur transition hover:bg-navy-950/80"
      >
        {playing ? <Pause size={18} /> : <Play size={18} className="translate-x-px" />}
      </button>
    </div>
  );
}
