import { Clock, Percent } from "lucide-react";

const planos = [
  { plano: "Mensal", associados: ["R$ 127,00", "R$ 135,00"], nao: ["R$ 142,00", "R$ 152,00"] },
  { plano: "Trimestral", associados: ["R$ 114,30", "R$ 121,50"], nao: ["R$ 127,80", "R$ 136,80"] },
  { plano: "Semestral", associados: ["R$ 107,95", "R$ 114,75"], nao: ["R$ 120,70", "R$ 129,20"] },
  { plano: "Anual", associados: ["R$ 95,25", "R$ 101,25"], nao: ["R$ 106,50", "R$ 114,00"] },
];

function Tabela({
  titulo,
  destaque,
  valores,
}: {
  titulo: string;
  destaque?: boolean;
  valores: "associados" | "nao";
}) {
  return (
    <div
      className={`overflow-hidden rounded-2xl bg-white shadow-soft ${
        destaque ? "ring-2 ring-brand-500" : "ring-1 ring-slate-200"
      }`}
    >
      <h4
        className={`px-5 py-4 text-lg font-bold ${
          destaque ? "bg-brand-600 text-white" : "bg-slate-700 text-white"
        }`}
      >
        {titulo}
      </h4>
      <table className="w-full text-center text-sm">
        <thead className="bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-500">
          <tr>
            <th className="px-4 py-3 text-left">Plano</th>
            <th className="px-4 py-3">3x Semana</th>
            <th className="px-4 py-3">5x Semana</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {planos.map((p) => (
            <tr key={p.plano} className="transition-colors hover:bg-brand-50/60">
              <td className="px-4 py-3 text-left font-semibold text-navy-900">{p.plano}</td>
              <td className="px-4 py-3">{p[valores][0]}</td>
              <td className="px-4 py-3">{p[valores][1]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function HorarioAcad() {
  return (
    <div className="text-left">
      <h3 className="mb-8 text-center text-2xl font-extrabold tracking-tight text-navy-900 md:text-3xl">
        Planos Academia Asseit Espaço Fitness - 2026
      </h3>

      <div className="grid gap-6 lg:grid-cols-2">
        <Tabela titulo="Associados" valores="associados" destaque />
        <Tabela titulo="Não Associados" valores="nao" />
      </div>

      {/* Informações extras */}
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          ["Avaliação", "R$ 23,00"],
          ["Reavaliação", "R$ 18,00"],
          ["Matrícula", "R$ 18,00"],
        ].map(([label, valor]) => (
          <div
            key={label}
            className="rounded-2xl bg-white px-5 py-4 text-center shadow-soft ring-1 ring-slate-200"
          >
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">{label}</p>
            <p className="mt-1 text-xl font-extrabold text-navy-900">{valor}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-2xl bg-white p-6 text-sm shadow-soft ring-1 ring-slate-200">
        <p className="flex items-center gap-2 font-bold text-navy-900">
          <Clock size={18} className="text-brand-600" aria-hidden /> Horário de Funcionamento:
        </p>
        <p className="mt-2 text-slate-700">Segunda à Sexta: 06h às 12h | 14h às 21h</p>
        <p className="text-slate-700">Sábado: 08h às 11h</p>
        <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-yellow-100 px-4 py-1.5 font-semibold text-yellow-900">
          <Percent size={16} aria-hidden /> Plano Família: 6% de desconto
        </p>
      </div>
    </div>
  );
}
