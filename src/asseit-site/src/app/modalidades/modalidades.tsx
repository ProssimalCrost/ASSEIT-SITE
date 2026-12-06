import { ArrowRight, Check } from "lucide-react";
import Button from "../components/button";
import CloudImage from "../components/cloud-image";
import Section, { SectionHeading } from "../components/section";
import TabelaHorarios from "../components/tabelaHorarios";
import HorarioAcad from "../components/tabelaAcad";

const cloud = "https://res.cloudinary.com/dptbp5wvs/image/upload";

const fotos = {
  natacao: `${cloud}/v1776366605/WhatsApp_Image_2026-04-16_at_15.19.28_mnjbbm.jpg`,
  hidro: `${cloud}/v1776366605/WhatsApp_Image_2026-04-16_at_15.18.54_tjdsdg.jpg`,
  academia: [
    `${cloud}/q_auto/f_auto/v1778067520/WhatsApp_Image_2026-05-06_at_08.37.30_tjie9n.jpg`,
    `${cloud}/v1776366605/WhatsApp_Image_2026-04-16_at_16.07.07_1_s8ukgh.jpg`,
    `${cloud}/q_auto/f_auto/v1778068037/WhatsApp_Image_2026-05-06_at_08.44.28_z6egp8.jpg`,
  ],
};

const beneficios = [
  "Melhora do condicionamento cardiovascular",
  "Fortalecimento muscular sem sobrecarga",
  "Aumento da flexibilidade e mobilidade",
  "Alívio de dores e estresse",
  "Convívio social e motivação",
];

function ModalidadeCard({
  titulo,
  img,
  alt,
  children,
}: {
  titulo: string;
  img: string;
  alt: string;
  children: React.ReactNode;
}) {
  return (
    <article className="reveal group flex flex-col overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-slate-200/80 transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[4/3] overflow-hidden bg-brand-100">
        <CloudImage
          src={img}
          alt={alt}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
      </div>
      <div className="p-6 md:p-8">
        <h3 className="text-2xl font-extrabold text-navy-900">{titulo}</h3>
        <p className="mt-3 leading-relaxed text-slate-600">{children}</p>
      </div>
    </article>
  );
}

export default function Modalidades() {
  return (
    <Section id="modalidades">
      <SectionHeading eyebrow="Esporte, lazer e saúde" title="Modalidades e Atividades da ASSEIT">
        A ASSEIT conta com uma ampla estrutura que inclui sede administrativa, academia,
        piscinas, quadras, campo society e espaço para eventos. O local é utilizado tanto
        pelas empresas associadas quanto pela comunidade em diversas atividades esportivas,
        recreativas e culturais, incentivando bem-estar, saúde e integração entre as famílias.
      </SectionHeading>

      {/* Blocos de destaque */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
        <ModalidadeCard titulo="Natação" img={fotos.natacao} alt="Aula de natação na ASSEIT">
          O esporte mais completo, desde cedo. A natação na ASSEIT é referência em aprendizado
          aquático. A partir dos 4 anos, oferecemos uma estrutura de ponta para desenvolver a
          confiança e a saúde das crianças. Garanta uma vaga na modalidade mais visada do clube!
        </ModalidadeCard>

        <ModalidadeCard
          titulo="Hidroginástica"
          img={fotos.hidro}
          alt="Aula de hidroginástica na ASSEIT"
        >
          A hidroginástica é ideal para quem busca melhorar saúde, mobilidade e condicionamento
          de forma leve e prazerosa. Por ser realizada na água, reduz o impacto nas articulações,
          sendo recomendada para todas as idades — inclusive idosos, iniciantes e pessoas em
          retorno à atividade física.
        </ModalidadeCard>
      </div>

      {/* Tabela de horários */}
      <div id="horarios" className="mt-16 rounded-3xl bg-brand-50 p-5 ring-1 ring-brand-100 md:mt-20 md:p-10">
        <div className="reveal mb-8 text-center">
          <h3 className="text-2xl font-extrabold text-navy-900 md:text-3xl">
            Tabela de Horários – Natação e Hidroginástica
          </h3>
          <p className="mt-2 text-slate-600">
            Consulte abaixo os horários por faixa etária, nível e dias da semana.
          </p>
        </div>
        <TabelaHorarios />
      </div>

      {/* CTA */}
      <div className="mt-10 flex flex-col items-center gap-3 text-center">
        <Button href="#contato">
          Fale com a Secretaria <ArrowRight size={18} aria-hidden />
        </Button>
        <p className="text-sm text-slate-500">Inscrições, dúvidas e mais informações.</p>
      </div>

      {/* ============ Academia ============ */}
      <div className="mt-20 md:mt-28">
        <div className="reveal grid grid-cols-3 gap-3 md:gap-5">
          {fotos.academia.map((src, i) => (
            <div
              key={src}
              className={`relative overflow-hidden rounded-2xl bg-slate-200 shadow-soft ${
                i === 1 ? "aspect-[4/5] md:-translate-y-6" : "aspect-[4/5]"
              }`}
            >
              <CloudImage
                src={src}
                alt={`Academia ASSEIT - foto ${i + 1}`}
                fill
                sizes="(min-width: 1152px) 370px, 33vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        <article className="reveal mx-auto mt-10 max-w-3xl rounded-3xl bg-white p-6 shadow-soft ring-1 ring-slate-200 md:mt-14 md:p-10">
          <h3 className="text-2xl font-extrabold text-navy-900 md:text-3xl">Academia</h3>
          <p className="mt-3 leading-relaxed text-slate-600">
            Ajuda na melhora do condicionamento físico geral, fortalecimento muscular e promoção
            da saúde. A academia é equipada com aparelhos modernos e oferece um ambiente
            motivador para a prática de exercícios físicos.
          </p>
          <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
            {beneficios.map((b) => (
              <li key={b} className="flex items-start gap-2.5 text-slate-700">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-700">
                  <Check size={13} strokeWidth={3} aria-hidden />
                </span>
                {b}
              </li>
            ))}
          </ul>
        </article>

        <div className="mt-12">
          <HorarioAcad />
        </div>
      </div>
    </Section>
  );
}
