import type { ReactNode } from 'react'

/** OutputCard içinde kenardan kenara sade tablo */
export function DataTable({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="-mx-5 -my-4 overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-edge-soft bg-stone-soft/60">
            {head.map((h) => (
              <th key={h} className="kicker px-5 py-2.5 font-medium whitespace-nowrap text-muted">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((cells, i) => (
            <tr key={i} className="border-b border-edge-soft align-top last:border-0">
              {cells.map((c, j) => (
                <td key={j} className={`px-5 py-3 ${j === 0 ? 'text-ink' : 'text-antrasit'}`}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Risk + önlem satırları */
export function RiskList({ risks }: { risks: { risk: string; mitigation: string }[] }) {
  return (
    <div className="flex flex-col divide-y divide-edge-soft">
      {risks.map((r, i) => (
        <div key={i} className="grid gap-1 py-3 first:pt-0 last:pb-0 md:grid-cols-2 md:gap-6">
          <p className="text-[14.5px] text-ink">{r.risk}</p>
          <p className="text-[14px] text-muted">
            <span className="kicker mr-2 text-ok">Önlem</span>
            {r.mitigation}
          </p>
        </div>
      ))}
    </div>
  )
}
