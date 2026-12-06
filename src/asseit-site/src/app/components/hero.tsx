"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, ChevronDown, Smartphone } from "lucide-react";
import Button from "./button";

import hero1 from "@/assets/hero/hero1.jpg";
import hero2 from "@/assets/hero/hero2.jpg";
import hero3 from "@/assets/hero/hero3.jpg";
import hero4 from "@/assets/hero/hero4.jpg";
import hero5 from "@/assets/hero/hero5.jpg";

const slides = [hero1, hero2, hero3, hero4, hero5];
const INTERVAL = 8000;
const APP_URL =
  "https://play.google.com/store/apps/details?id=com.clubsystem.asseit&pcampaignid=web_share";

export default function Hero() {
  const [index, setIndex] = useState(0);
  // Só montamos (e portanto só baixamos) as fotos que vão aparecer em breve.
  const [mounted, setMounted] = useState<number[]>([0]);
  const [visible, setVisible] = useState(true);

  // avança sozinho (respeita "reduzir movimento" e pausa em aba oculta)
  useEffect(() => {
    if (!visible) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setIndex((p) => (p + 1) % slides.length), INTERVAL);
    return () => clearInterval(t);
  }, [visible]);

  useEffect(() => {
    const onVis = () => setVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  // pré-carrega a PRÓXIMA foto (depois que a primeira já apareceu)
  useEffect(() => {
    const next = (index + 1) % slides.length;
    const t = setTimeout(
      () => setMounted((m) => Array.from(new Set([...m, index, next]))),
      index === 0 ? 2500 : 0,
    );
    return () => clearTimeout(t);
  }, [index]);

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[640px] items-center overflow-hidden rounded-b-[2rem] bg-navy-950 sm:rounded-b-[3rem] h-[100svh] max-h-[900px]"
    >
      {/* Fotos de fundo */}
      <div className="absolute inset-0 -z-10" aria-hidden>
        {slides.map((img, i) =>
          mounted.includes(i) ? (
            <Image
              key={i}
              src={img}
              alt=""
              fill
              priority={i === 0}
              sizes="100vw"
              quality={70}
              placeholder="blur"
              className={`object-cover ${i === index ? "scale-100 opacity-100" : "scale-105 opacity-0"}`}
              style={{
                transition: "opacity 1.2s ease, transform 9s ease-out",
              }}
            />
          ) : null,
        )}
        {/* escurece p/ o texto ficar legível */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/85 via-navy-950/50 to-navy-950/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-navy-950/30" />
      </div>

      {/* Conteúdo */}
      <div className="mx-auto w-full max-w-6xl px-5 pb-24 pt-28 sm:px-6">
        <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-white ring-1 ring-white/25 backdrop-blur">
          <span className="h-2 w-2 rounded-full bg-yellow-400" aria-hidden />
          Timóteo · Vale do Aço
        </p>
        <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight text-white drop-shadow-lg sm:text-5xl md:text-6xl">
          Associação das Empresas{" "}
          <span className="text-yellow-400">Industriais de Timóteo</span>
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-100 sm:text-lg">
          Unindo forças para o desenvolvimento industrial e comunitário de Timóteo.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button href={APP_URL} external variant="sun">
            <Smartphone size={18} aria-hidden /> Aplicativo ASSEIT
          </Button>
          <Button href="#apresentacao" variant="secondary">
            Conheça a estrutura <ArrowRight size={18} aria-hidden />
          </Button>
        </div>
      </div>

      {/* Indicadores */}
      <div className="absolute bottom-7 left-1/2 flex -translate-x-1/2 items-center gap-2 md:left-auto md:right-8 md:translate-x-0">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => {
              setMounted((m) => Array.from(new Set([...m, i])));
              setIndex(i);
            }}
            aria-label={`Mostrar foto ${i + 1} de ${slides.length}`}
            aria-current={i === index}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === index ? "w-8 bg-yellow-400" : "w-2 bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>

      <a
        href="#noticias"
        aria-label="Rolar para baixo"
        className="absolute bottom-6 left-6 hidden animate-bounce text-white/80 hover:text-white md:block"
      >
        <ChevronDown size={28} />
      </a>
    </section>
  );
}
