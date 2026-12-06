"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Factory,
  Home,
  LogIn,
  Menu,
  Newspaper,
  Phone,
  Waves,
  X,
} from "lucide-react";

const ASSOCIADO_URL =
  "https://csplus.com.br/auth?cliente=d2e82682af0d4084b42697ad294592cd&acesso=associado";

const links = [
  { href: "#home", id: "home", label: "Home", icon: Home },
  { href: "#noticias", id: "noticias", label: "Notícias", icon: Newspaper },
  { href: "#apresentacao", id: "apresentacao", label: "Apresentação", icon: Factory },
  { href: "#modalidades", id: "modalidades", label: "Modalidades", icon: Waves },
  { href: "#contato", id: "contato", label: "Contato", icon: Phone },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  // sombra mais forte depois de rolar
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // destaca o link da seção que está na tela
  useEffect(() => {
    const els = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // ESC fecha o menu mobile
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:px-4">
      <nav
        aria-label="Principal"
        className={`mx-auto max-w-6xl rounded-2xl bg-white/85 ring-1 ring-black/5 backdrop-blur-xl transition-shadow duration-300 ${
          scrolled ? "shadow-lift" : "shadow-soft"
        }`}
      >
        <div className="flex items-center justify-between px-4 py-2 sm:px-5">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3" aria-label="ASSEIT - início">
            <Image
              src="/imagens/logo.png"
              alt="Logo ASSEIT"
              width={34}
              height={48}
              priority
              className="h-12 w-auto"
            />
          </a>

          {/* Menu desktop */}
          <ul className="hidden items-center gap-1 md:flex">
            {links.map(({ href, id, label, icon: Icon }) => (
              <li key={id}>
                <a
                  href={href}
                  aria-current={active === id ? "true" : undefined}
                  className={`flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold transition-colors ${
                    active === id
                      ? "bg-brand-50 text-brand-700"
                      : "text-slate-700 hover:bg-slate-100 hover:text-brand-700"
                  }`}
                >
                  <Icon size={16} aria-hidden /> {label}
                </a>
              </li>
            ))}
            <li className="ml-2">
              <a
                href={ASSOCIADO_URL}
                className="flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-brand-700"
              >
                <LogIn size={16} aria-hidden /> Área do Associado
              </a>
            </li>
          </ul>

          {/* Botão mobile */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="grid h-11 w-11 place-items-center rounded-xl text-navy-900 transition hover:bg-slate-100 md:hidden"
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Menu mobile */}
        {open && (
          <div id="menu-mobile" className="border-t border-slate-200/70 p-3 md:hidden">
            <ul className="flex flex-col gap-1">
              {links.map(({ href, id, label, icon: Icon }) => (
                <li key={id}>
                  <a
                    href={href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center gap-3 rounded-xl px-4 py-3 text-base font-semibold ${
                      active === id ? "bg-brand-50 text-brand-700" : "text-slate-700"
                    }`}
                  >
                    <Icon size={20} aria-hidden /> {label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={ASSOCIADO_URL}
              onClick={() => setOpen(false)}
              className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-navy-900 py-3 font-semibold text-white"
            >
              <LogIn size={18} aria-hidden /> Área do Associado
            </a>
          </div>
        )}
      </nav>

      {/* fecha ao tocar fora */}
      {open && (
        <button
          type="button"
          aria-label="Fechar menu"
          onClick={() => setOpen(false)}
          className="fixed inset-0 -z-10 cursor-default bg-navy-950/30 backdrop-blur-[2px] md:hidden"
        />
      )}
    </header>
  );
}
