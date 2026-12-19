import { CircleAlert, ShieldCheck, Sparkles } from 'lucide-react'
import type { GenerateResponse } from '../../shared/schemas'

/**
 * Çıktının nereden geldiğini DÜRÜSTÇE söyler:
 *  - Canlı: Claude tarafından şimdi üretildi (model ve süre)
 *  - Demo: önceden hazırlanmış örnek (nedeniyle birlikte)
 * Altında her zaman "insan kontrolü" hatırlatması bulunur.
 */
export function ResultBanner({ result }: { result: GenerateResponse }) {
  return (
    <div className="animate-fade-in flex flex-col gap-2">
      {result.mode === 'live' ? (
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-md border border-ok/20 bg-ok-wash px-4 py-2.5 text-[13px] text-ok">
          <Sparkles size={15} />
          <span className="font-medium">Canlı yapay zekâ çıktısı</span>
          <span className="font-mono text-[11px] tracking-wide opacity-80">
            {result.model} · {(result.durationMs / 1000).toFixed(1)} sn
          </span>
        </div>
      ) : (
        <div className="flex items-start gap-3 rounded-md border border-warn/25 bg-warn-wash px-4 py-2.5 text-[13px] text-warn">
          <CircleAlert size={15} className="mt-0.5 shrink-0" />
          <div>
            <span className="font-medium">Demo Modu · örnek çıktı.</span> {result.notice}
          </div>
        </div>
      )}
      <div className="flex items-center gap-2 px-1 text-xs text-muted">
        <ShieldCheck size={14} className="text-bordo" />
        Bu bir taslaktır. Paylaşmadan önce bilgileri bir insan olarak kontrol edin.
      </div>
    </div>
  )
}
