/**
 * AI Club Copilot — API sunucusu (Hono)
 *
 *   GET  /api/health            → çalışma modu (canlı / demo) ve model
 *   POST /api/generate/:module  → modül çıktısı üretir
 *   GET  /*                     → derlenmiş arayüz (yalnızca dist/ varsa, ör. Docker imajında)
 *
 * Anahtar yoksa, "x-demo-mode: force" başlığı gelirse ya da API hata verirse
 * önceden hazırlanmış demo çıktısı döner ve yanıtta bu AÇIKÇA belirtilir.
 */
import 'dotenv/config'
import { existsSync } from 'node:fs'
import { serve } from '@hono/node-server'
import { getConnInfo } from '@hono/node-server/conninfo'
import { serveStatic } from '@hono/node-server/serve-static'
import { Hono } from 'hono'
import { bodyLimit } from 'hono/body-limit'
import { demoOutputs } from '../src/shared/demo-outputs.ts'
import type { GenerateResponse, ModuleId } from '../src/shared/schemas.ts'
import { config, GenerationError, generateWithClaude } from './claude.ts'
import { serverModules } from './modules/index.ts'

const app = new Hono()

// ── Herkese açık yayın için korumalar ──
// Canlı üretim ücretli bir API çağrısıdır: IP başına saatlik ve sunucu geneli günlük sınır.
// Sınır aşılınca istek reddedilmez; demo çıktısı döner ve bu açıkça belirtilir.
const PER_IP_HOURLY = Number(process.env.RATE_LIMIT_PER_HOUR || 20)
const DAILY_LIVE = Number(process.env.DAILY_LIVE_LIMIT || 500)
const ipHits = new Map<string, number[]>()
let day = new Date().toDateString()
let liveToday = 0

function quotaProblem(ip: string): string | null {
  const today = new Date().toDateString()
  if (today !== day) {
    day = today
    liveToday = 0
    ipHits.clear()
  }
  if (liveToday >= DAILY_LIVE) return 'Bugünkü canlı üretim kotası doldu.'
  const now = Date.now()
  const hits = (ipHits.get(ip) ?? []).filter((t) => now - t < 3_600_000)
  if (hits.length >= PER_IP_HOURLY) {
    ipHits.set(ip, hits)
    return 'Kısa sürede çok fazla istek gönderildi.'
  }
  hits.push(now)
  ipHits.set(ip, hits)
  liveToday++
  return null
}

function clientIp(c: Parameters<typeof getConnInfo>[0]) {
  const fwd = c.req.header('x-forwarded-for')?.split(',')[0]?.trim()
  return fwd || c.req.header('x-real-ip') || getConnInfo(c).remote.address || 'bilinmiyor'
}

app.use('/api/*', bodyLimit({ maxSize: 64 * 1024, onError: (c) => c.json({ error: 'Girdi çok uzun.' }, 413) }))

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

  const quota = quotaProblem(clientIp(c))
  if (quota) {
    log(id, `demo (kota: ${quota})`, started)
    return c.json(demo(`${quota} Bu nedenle önceden hazırlanmış bir örnek çıktı gösteriliyor; girdinize özel değildir.`))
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

// Üretimde (Docker) derlenmiş arayüzü aynı sunucu verir; geliştirmede bunu Vite yapar.
const staticRoot = process.env.STATIC_DIR || './dist'
if (existsSync(staticRoot)) {
  app.use('/*', serveStatic({ root: staticRoot }))
  app.get('*', serveStatic({ path: `${staticRoot}/index.html` }))
}

const port = Number(process.env.PORT || 8787)
serve({ fetch: app.fetch, port }, () => {
  console.log(
    `[api] http://localhost:${port} · mod: ${config.hasKey ? `CANLI (${config.model}, effort: ${config.effort})` : 'DEMO (API anahtarı yok)'}`,
  )
})
