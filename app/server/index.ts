/**
 * AI Club Copilot — API sunucusu (Hono)
 *
 *   GET  /api/health            → çalışma modu (canlı / demo) ve model
 *   POST /api/generate/:module  → modül çıktısı üretir
 *
 * Anahtar yoksa, "x-demo-mode: force" başlığı gelirse ya da API hata verirse
 * önceden hazırlanmış demo çıktısı döner ve yanıtta bu AÇIKÇA belirtilir.
 */
import 'dotenv/config'
import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import { demoOutputs } from '../src/shared/demo-outputs.ts'
import type { GenerateResponse, ModuleId } from '../src/shared/schemas.ts'
import { config, GenerationError, generateWithClaude } from './claude.ts'
import { serverModules } from './modules/index.ts'

const app = new Hono()

app.get('/api/health', (c) =>
  c.json({ mode: config.hasKey ? 'live' : 'demo', model: config.model, effort: config.effort }),
)

app.post('/api/generate/:module', async (c) => {
  const id = c.req.param('module') as ModuleId
  const mod = serverModules[id as keyof typeof serverModules]
  if (!mod) return c.json({ error: `Bilinmeyen modül: ${id}` }, 404)

  const body = await c.req.json().catch(() => null)
  const parsed = mod.input.safeParse(body)
  if (!parsed.success) {
    return c.json({ error: 'Lütfen zorunlu alanları doldurun.', issues: parsed.error.issues }, 400)
  }

  const started = Date.now()
  const demo = (notice: string): GenerateResponse =>
    ({ mode: 'demo', notice, durationMs: Date.now() - started, output: demoOutputs[id] }) as GenerateResponse

  if (c.req.header('x-demo-mode') === 'force') {
    return c.json(demo('Demo modu ayarlardan açık. Bu, önceden hazırlanmış bir örnek çıktıdır.'))
  }
  if (!config.hasKey) {
    return c.json(demo('API anahtarı tanımlı değil. Bu, önceden hazırlanmış bir örnek çıktıdır.'))
  }

  try {
    const output = await generateWithClaude(mod as never, parsed.data as never)
    const res: GenerateResponse = { mode: 'live', model: config.model, durationMs: Date.now() - started, output: output as GenerateResponse['output'] }
    log(id, 'live', started)
    return c.json(res)
  } catch (err) {
    const reason = err instanceof GenerationError ? err.message : 'Beklenmeyen bir hata oluştu.'
    log(id, `demo (hata: ${err instanceof GenerationError ? err.code : 'unknown'})`, started)
    return c.json(demo(`${reason} Bu nedenle önceden hazırlanmış bir örnek çıktı gösteriliyor; girdinize özel değildir.`))
  }
})

function log(id: string, mode: string, started: number) {
  console.log(`[api] ${id} → ${mode} · ${((Date.now() - started) / 1000).toFixed(1)} sn`)
}

const port = Number(process.env.PORT || 8787)
serve({ fetch: app.fetch, port }, () => {
  console.log(
    `[api] http://localhost:${port} · mod: ${config.hasKey ? `CANLI (${config.model}, effort: ${config.effort})` : 'DEMO (API anahtarı yok)'}`,
  )
})
