/**
 * Claude API katmanı. API anahtarı YALNIZCA burada, sunucuda kullanılır.
 */
import Anthropic from '@anthropic-ai/sdk'
import { betaZodOutputFormat } from '@anthropic-ai/sdk/helpers/beta/zod'
import type { z } from 'zod'
import { COMMON_SYSTEM } from './modules/common.ts'
import type { ModuleDefinition } from './modules/define.ts'

export const config = {
  model: process.env.ANTHROPIC_MODEL || 'claude-opus-5-5',
  effort: (process.env.ANTHROPIC_EFFORT || 'low') as 'low' | 'medium' | 'high',
  hasKey: Boolean(process.env.ANTHROPIC_API_KEY?.trim()),
}

// Sunucu tarafı yedek model yönlendirmesini destekleyen modeller
// (güvenlik sınıflandırıcısı bir isteği reddederse API isteği uygun modelde yeniden çalıştırır).
const FALLBACK_MODELS = new Set(['claude-opus-5-5', 'claude-sonnet-5-5', 'claude-fable-5-2', 'claude-fable-5-1'])

let client: Anthropic | null = null
function getClient() {
  client ??= new Anthropic({ timeout: 90_000, maxRetries: 1 })
  return client
}

/** Kullanıcıya gösterilecek, anlaşılır hata */
export class GenerationError extends Error {
  constructor(
    message: string,
    public code: string,
  ) {
    super(message)
  }
}

export async function generateWithClaude<I extends z.ZodType, O extends z.ZodType>(
  mod: ModuleDefinition<I, O>,
  input: z.infer<I>,
): Promise<z.infer<O>> {
  const useFallbacks = FALLBACK_MODELS.has(config.model)
  try {
    const response = await getClient().beta.messages.parse({
      model: config.model,
      max_tokens: 16000,
      ...(useFallbacks ? { betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' as const } : {}),
      system: `${COMMON_SYSTEM}\n\n${mod.system}`,
      output_config: {
        effort: config.effort,
        format: betaZodOutputFormat(mod.output),
      },
      messages: [{ role: 'user', content: mod.userMessage(input) }],
    })

    if (response.stop_reason === 'refusal') {
      throw new GenerationError('Model bu isteği yanıtlamadı. Girdiyi değiştirip tekrar deneyin.', 'refusal')
    }
    if (response.stop_reason === 'max_tokens') {
      throw new GenerationError('Yanıt çok uzun olduğu için yarıda kesildi. Girdiyi kısaltıp tekrar deneyin.', 'max_tokens')
    }
    if (response.parsed_output == null) {
      throw new GenerationError('Yanıt beklenen biçimde gelmedi (JSON çözümlenemedi).', 'parse')
    }
    return response.parsed_output as z.infer<O>
  } catch (err) {
    if (err instanceof GenerationError) throw err
    if (err instanceof Anthropic.AuthenticationError) {
      throw new GenerationError('API anahtarı geçersiz ya da süresi dolmuş.', 'auth')
    }
    if (err instanceof Anthropic.RateLimitError) {
      throw new GenerationError('Çok fazla istek gönderildi; birkaç saniye sonra tekrar deneyin.', 'rate_limit')
    }
    if (err instanceof Anthropic.APIConnectionTimeoutError) {
      throw new GenerationError('Yapay zekâ servisi zamanında yanıt vermedi.', 'timeout')
    }
    if (err instanceof Anthropic.APIConnectionError) {
      throw new GenerationError('Yapay zekâ servisine bağlanılamadı (internet bağlantısını kontrol edin).', 'network')
    }
    if (err instanceof Anthropic.APIError) {
      throw new GenerationError(`Yapay zekâ servisi hata döndürdü (${err.status ?? 'bilinmiyor'}).`, 'api')
    }
    if (err instanceof SyntaxError) {
      throw new GenerationError('Yanıt beklenen biçimde gelmedi (JSON çözümlenemedi).', 'parse')
    }
    throw new GenerationError('Beklenmeyen bir hata oluştu.', 'unknown')
  }
}
