/** Numaralı / madde işaretli sade liste */
export function BulletList({ items, numbered = false }: { items: string[]; numbered?: boolean }) {
  return (
    <ol className="flex flex-col gap-2.5">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 text-[14.5px] leading-relaxed text-antrasit">
          <span className="mt-[3px] w-5 shrink-0 font-mono text-[11px] text-silver">
            {numbered ? String(i + 1).padStart(2, '0') : '—'}
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ol>
  )
}
