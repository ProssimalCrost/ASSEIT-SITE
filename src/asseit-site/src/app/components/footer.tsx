import Image from "next/image";
import { LogIn, MapPin, Phone, Smartphone } from "lucide-react";

const ASSOCIADO_URL =
  "https://csplus.com.br/auth?cliente=d2e82682af0d4084b42697ad294592cd&acesso=associado";
const APP_URL =
  "https://play.google.com/store/apps/details?id=com.clubsystem.asseit&pcampaignid=web_share";

const nav = [
  { href: "#noticias", label: "Notícias" },
  { href: "#apresentacao", label: "Apresentação" },
  { href: "#modalidades", label: "Modalidades" },
  { href: "#contato", label: "Contato" },
];

export default function Footer() {
  return (
    <footer className="mt-10 bg-navy-950 text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <div className="inline-block rounded-2xl bg-white p-3">
            <Image
              src="/imagens/logo.png"
              alt="Logo ASSEIT"
              width={44}
              height={63}
              className="h-14 w-auto"
            />
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-slate-400">
            Associação das Empresas Industriais de Timóteo — unindo forças para o
            desenvolvimento industrial e comunitário de Timóteo e região.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-widest text-yellow-400">
            Navegação
          </h3>
          <ul className="space-y-2.5 text-sm">
            {nav.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-widest text-yellow-400">
            Contato
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <Phone size={16} className="text-brand-400" aria-hidden />
              <a href="tel:+5531986584245" className="transition hover:text-white">
                (31) 9 8658-4245
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={16} className="text-brand-400" aria-hidden />
              Timóteo · MG
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-widest text-yellow-400">
            Associados
          </h3>
          <div className="flex flex-col items-start gap-3">
            <a
              href={ASSOCIADO_URL}
              className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-semibold text-white ring-1 ring-white/15 transition hover:bg-white/20"
            >
              <LogIn size={16} aria-hidden /> Área do Associado
            </a>
            <a
              href={APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-yellow-400 px-4 py-2.5 text-sm font-semibold text-navy-950 transition hover:bg-yellow-300"
            >
              <Smartphone size={16} aria-hidden /> Aplicativo ASSEIT
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-slate-400 sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} Associação das Empresas Industriais de Timóteo</p>
          <p className="inline-flex items-center gap-2 rounded-full bg-yellow-400/10 px-4 py-1.5 ring-1 ring-yellow-400/30">
            Desenvolvido por{" "}
            <a
              href="https://theylon.netlify.app/"
              className="font-bold text-yellow-400 underline-offset-4 hover:underline"
            >
              Theylon Augusto
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
