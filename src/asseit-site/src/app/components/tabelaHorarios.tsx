import { hidroginastica, natacao } from "../lib/horarios";

/* Cada linha vira um "cartão" no celular e uma linha de tabela no desktop. */
const tr =
  "block md:table-row rounded-xl md:rounded-none border border-slate-200 md:border-0 bg-white md:bg-transparent md:odd:bg-slate-50/70 md:hover:bg-brand-50/60 transition-colors";
const td =
  "flex items-center justify-between gap-4 px-4 py-2 md:table-cell md:py-3 border-b border-slate-100 last:border-b-0 md:border-0 before:content-[attr(data-label)] before:text-xs before:font-bold before:uppercase before:tracking-wide before:text-slate-400 md:before:content-none";
const th = "px-4 py-3.5 text-left text-xs font-bold uppercase tracking-wider";

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

function Nivel({ children }: { children: string }) {
  const kids = children.toUpperCase().startsWith("KIDS");
  const n2 = children.endsWith("2");
  const color = kids
    ? "bg-yellow-100 text-yellow-800"
    : n2
      ? "bg-violet-100 text-violet-800"
      : "bg-brand-100 text-brand-800";
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${color}`}>
      {children}
    </span>
  );
}

export default function TabelaHorarios() {
  return (
    <div className="space-y-10 text-left">
      {/* ========================= NATAÇÃO ========================= */}
      <div>
        <h4 className="mb-3 flex items-center gap-2 text-lg font-bold text-navy-900">
          <span className="h-2.5 w-2.5 rounded-full bg-brand-500" aria-hidden /> Natação
        </h4>
        <div className="overflow-hidden rounded-2xl md:bg-white md:shadow-soft md:ring-1 md:ring-slate-200">
          <table className="block w-full text-sm text-slate-700 md:table">
            <thead className="hidden bg-navy-900 text-white md:table-header-group">
              <tr>
                <th className={th}>Faixa etária</th>
                <th className={th}>Nível</th>
                <th className={th}>Horário</th>
                <th className={th}>Turma</th>
                <th className={th}>Dias</th>
              </tr>
            </thead>
            <tbody className="block space-y-3 md:table-row-group md:space-y-0">
              {natacao.map((t, i) => (
                <tr key={i} className={tr}>
                  <td data-label="Faixa etária" className={`${td} font-semibold text-navy-900`}>
                    {t.faixa}
                  </td>
                  <td data-label="Nível" className={td}>
                    <Nivel>{t.nivel}</Nivel>
                  </td>
                  <td data-label="Horário" className={td}>
                    {t.horario}
                  </td>
                  <td data-label="Turma" className={td}>
                    {t.turma}
                  </td>
                  <td data-label="Dias" className={td}>
                    {cap(t.dias)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ========================= HIDROGINÁSTICA ========================= */}
      <div>
        <h4 className="mb-3 flex items-center gap-2 text-lg font-bold text-navy-900">
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" aria-hidden /> Hidroginástica
        </h4>
        <div className="overflow-hidden rounded-2xl md:bg-white md:shadow-soft md:ring-1 md:ring-slate-200">
          <table className="block w-full text-sm text-slate-700 md:table">
            <thead className="hidden bg-navy-900 text-white md:table-header-group">
              <tr>
                <th className={th}>Turma</th>
                <th className={th}>Horário</th>
                <th className={th}>Código</th>
                <th className={th}>Dias</th>
              </tr>
            </thead>
            <tbody className="block space-y-3 md:table-row-group md:space-y-0">
              {hidroginastica.map((t, i) => (
                <tr key={i} className={tr}>
                  <td data-label="Turma" className={`${td} font-semibold text-navy-900`}>
                    {t.turma}
                  </td>
                  <td data-label="Horário" className={td}>
                    {t.horario}
                  </td>
                  <td data-label="Código" className={td}>
                    {t.codigo}
                  </td>
                  <td data-label="Dias" className={td}>
                    {cap(t.dias)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
