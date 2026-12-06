import { CalendarDays, Dumbbell, Droplets, Trophy, Waves } from "lucide-react";
import Hero from "./components/hero";
import NoticiasSection from "./noticias/noticias";
import Empresas from "./empresas/empresas";
import Modalidades from "./modalidades/modalidades";
import Contato from "./contato/contato";

const destaques = [
  { icon: Waves, label: "Natação" },
  { icon: Droplets, label: "Hidroginástica" },
  { icon: Dumbbell, label: "Academia" },
  { icon: Trophy, label: "Quadras e campo society" },
  { icon: CalendarDays, label: "Espaço para eventos" },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Faixa de destaques sobreposta ao hero */}
      <div className="relative z-10 -mt-10 px-4 sm:px-6">
        <ul className="mx-auto grid max-w-5xl grid-cols-2 gap-3 md:grid-cols-5">
          {destaques.map(({ icon: Icon, label }, i) => (
            <li key={label} className={i === destaques.length - 1 ? "col-span-2 md:col-span-1" : ""}>
              <a
                href="#modalidades"
                className="flex h-full flex-col items-center gap-2 rounded-2xl bg-white px-3 py-4 text-center text-sm font-semibold text-navy-900 shadow-lift ring-1 ring-slate-200/70 transition hover:-translate-y-1 hover:text-brand-700"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
                  <Icon size={22} aria-hidden />
                </span>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <NoticiasSection />
      <Empresas />
      <Modalidades />
      <Contato />
    </>
  );
}
