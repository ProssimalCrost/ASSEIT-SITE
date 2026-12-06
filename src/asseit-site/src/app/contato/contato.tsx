import { MessageCircle, Phone } from "lucide-react";
import Button from "../components/button";
import Section, { SectionHeading } from "../components/section";

const WHATSAPP =
  "https://api.whatsapp.com/send/?phone=55319986584245&text=Ola+diga+o+assunto%21&type=phone_number&app_absent=0";

const contatos = [
  { nome: "Secretaria do Clube", tel: "+5531986584245", texto: "(31) 9 8658-4245" },
  { nome: "Secretaria da Academia", tel: "+553138491774", texto: "(31) 3849-4692" },
];

export default function Contato() {
  return (
    <Section id="contato">
      <SectionHeading eyebrow="Fale conosco" title="Contato">
        Tire dúvidas, faça sua inscrição ou saiba mais sobre a ASSEIT.
      </SectionHeading>

      <div className="mx-auto max-w-4xl">
        <div className="grid gap-5 sm:grid-cols-2">
          {contatos.map((c) => (
            <a
              key={c.nome}
              href={`tel:${c.tel}`}
              className="reveal group flex items-center gap-4 rounded-2xl bg-white p-6 shadow-soft ring-1 ring-slate-200 transition duration-300 hover:-translate-y-1 hover:shadow-lift"
            >
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand-100 text-brand-700 transition group-hover:bg-brand-600 group-hover:text-white">
                <Phone size={24} aria-hidden />
              </span>
              <span>
                <span className="block text-sm font-semibold text-slate-500">{c.nome}</span>
                <span className="block text-xl font-extrabold text-navy-900">{c.texto}</span>
              </span>
            </a>
          ))}
        </div>

        <div className="reveal mt-8 flex flex-col items-center gap-3 rounded-3xl bg-navy-950 px-6 py-10 text-center shadow-lift">
          <h3 className="text-2xl font-extrabold text-white">Prefere falar pelo WhatsApp?</h3>
          <p className="max-w-md text-slate-300">
            Envie sua mensagem e a secretaria responde assim que possível.
          </p>
          <Button href={WHATSAPP} external variant="sun" className="mt-2">
            <MessageCircle size={18} aria-hidden /> Enviar Mensagem
          </Button>
        </div>
      </div>
    </Section>
  );
}
