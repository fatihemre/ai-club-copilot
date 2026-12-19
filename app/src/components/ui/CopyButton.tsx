import { Check, Copy } from 'lucide-react'
import { useState } from 'react'

export function CopyButton({ text, label = 'Kopyala' }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      // Clipboard API yoksa (ör. http) eski yöntem
      const ta = document.createElement('textarea')
      ta.value = text
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-sm px-2 py-1 font-mono text-[10.5px] font-medium tracking-[0.1em] uppercase transition-colors ${
        copied ? 'text-ok' : 'text-muted hover:bg-stone-soft hover:text-bordo'
      }`}
      aria-live="polite"
    >
      {copied ? <Check size={13} /> : <Copy size={13} />}
      {copied ? 'Kopyalandı' : label}
    </button>
  )
}
