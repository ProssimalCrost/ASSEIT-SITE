import CloudImage from "../components/cloud-image";
import Section, { SectionHeading } from "../components/section";

const noticias = [
  {
    title: "",
    description: "",
    imgUrl:
      "https://res.cloudinary.com/dptbp5wvs/image/upload/v1776361084/WhatsApp_Image_2026-04-13_at_11.51.56_1_kftruc.jpg",
  },
  {
    title: "Primeiro Torneio de Beach Tenis",
    description: "Evento de inauguração de uma nova modalidade e quadra de areia.",
    imgUrl:
      "https://res.cloudinary.com/dptbp5wvs/image/upload/v1776366605/WhatsApp_Image_2026-04-16_at_16.06.05_yqfkc1.jpg",
  },
  {
    title: "Catraca com facial",
    description: "sistema de segurança com controle facial.",
    imgUrl:
      "https://res.cloudinary.com/dptbp5wvs/image/upload/v1776366604/WhatsApp_Image_2026-04-16_at_15.19.29_qxefo5.jpg",
  },
];

export default function NoticiasSection() {
  return (
    <Section id="noticias">
      <SectionHeading eyebrow="Fique por dentro" title="Notícias e Eventos" />

      <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-3">
        {noticias.map((n, i) => (
          <article
            key={i}
            className="reveal group overflow-hidden rounded-2xl bg-white shadow-soft ring-1 ring-slate-200/70 transition duration-300 hover:-translate-y-1 hover:shadow-lift"
          >
            <div className="overflow-hidden bg-slate-100">
              <CloudImage
                src={n.imgUrl}
                alt={n.title || "Novidade da ASSEIT"}
                width={900}
                height={900}
                sizes="(min-width: 1152px) 360px, (min-width: 768px) 33vw, 100vw"
                className="h-auto w-full transition duration-500 group-hover:scale-105"
              />
            </div>
            {(n.title || n.description) && (
              <div className="p-5">
                {n.title && (
                  <h3 className="text-lg font-bold leading-snug text-navy-900">{n.title}</h3>
                )}
                {n.description && (
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {n.description}
                  </p>
                )}
              </div>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}
