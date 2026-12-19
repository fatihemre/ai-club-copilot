import type { z } from 'zod'
import type { ModuleId } from '../../src/shared/schemas.ts'

/**
 * Bir AI modülünün sunucu tarafı tanımı:
 * - system: modüle özel görev talimatı (ortak talimata eklenir)
 * - input/output: zod şemaları (çıktı şeması Claude'a structured output olarak verilir)
 * - userMessage: form girdisinden modele gidecek kullanıcı mesajı
 */
export type ModuleDefinition<I extends z.ZodType, O extends z.ZodType> = {
  id: ModuleId
  input: I
  output: O
  system: string
  userMessage: (input: z.infer<I>) => string
}

export function defineModule<I extends z.ZodType, O extends z.ZodType>(def: ModuleDefinition<I, O>) {
  return def
}
