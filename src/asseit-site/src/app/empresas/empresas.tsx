import { Dumbbell, Waves, Trophy, CalendarDays, Building2 } from "lucide-react";
import LazyVideo from "../components/lazy-video";
import Section, { SectionHeading } from "../components/section";

const itens = [
  { icon: Building2, label: "Sede administrativa" },
  { icon: Waves, label: "Piscinas" },
  { icon: Dumbbell, label: "Academia" },
  { icon: Trophy, label: "Quadras e campo society" },
  { icon: CalendarDays, label: "Espaço para eventos" },
];

export default function Empresas() {
  return (
    <Section id="apresentacao" className="bg-navy-950">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
        <div>
          <SectionHeading eyebrow="Apresentação" title="Conheça a ASSEIT" align="left" light>
            Uma ampla estrutura utilizada tanto pelas empresas associadas quanto pela
            comunidade, em atividades esportivas, recreativas e culturais.
          </SectionHeading>
          <ul className="reveal grid grid-cols-1 gap-3 sm:grid-cols-2">
            {itens.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-3 rounded-xl bg-white/5 px-4 py-3 text-sm font-medium text-slate-100 ring-1 ring-white/10"
              >
                <Icon size={18} className="text-yellow-400" aria-hidden />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <LazyVideo
          src="/media/aero.mp4"
          poster="/media/aero-poster.jpg"
          className="reveal aspect-video rounded-3xl shadow-lift ring-1 ring-white/15"
        />
      </div>
    </Section>
  );
}
