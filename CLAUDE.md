# AI Club Copilot — Proje Bağlamı

İbn Haldun Üniversitesi öğrenci kulüpleri için yapay zekâ destekli yönetim asistanı.
Kurgu kulüp: **İHÜ Dijital Gelecek Kulübü**. Tüm veriler **sentetiktir**.

## Komutlar
- `cd app && npm run dev` → web (5173) + API sunucusu (8787) birlikte
- `cd app && npm run typecheck` → tarayıcı + sunucu tip kontrolü (her değişiklikten sonra çalıştır)

## Mimari
- `app/src/shared/schemas.ts` → her modülün girdi/çıktı **zod şeması** (tarayıcı + sunucu ortak)
- `app/server/modules/<modül>.ts` → modülün **system prompt**'u ve kullanıcı mesajı
- `app/src/modules/<modül>/<Modül>Module.tsx` → modül sayfası
- `app/src/modules/meta.tsx` → modül başlığı, tema, açıklama (sidebar + dashboard)
- `app/src/modules/registry.tsx` → modül → sayfa bileşeni eşlemesi
- `app/src/shared/demo-outputs.ts` → API yokken gösterilen örnek çıktılar
- `app/src/data/demo-inputs.ts` → "Örnek veri" butonunun doldurduğu girdiler

## Yeni modül eklemek
**Referans modül: `app/src/modules/meeting/` — onun kalıbını birebir izle.**
1. `schemas.ts`'e girdi/çıktı şemasını ekle, `moduleSchemas`'a kaydet
2. `server/modules/<id>.ts` oluştur (`defineModule`), `server/modules/index.ts`'e kaydet
3. `demo-outputs.ts` ve `demo-inputs.ts`'e gerçekçi Türkçe örnek ekle
4. Sayfayı `ModuleLayout` + `OutputCard` + `useGenerate` ile yaz, `registry.tsx`'e kaydet
5. `cd app && npm run typecheck` (proje kökünden)

## Tasarım kuralları (İHÜ kurumsal kimliği)
- Renkler: **bordo** (birincil, `bg-bordo`), lacivert (ikincil), antrasit (metin/sidebar), zemin `bg-paper`. Gümüş yalnız ince çizgi.
- Başlık: `font-serif` (EB Garamond), tek kelime `<em>` ile italik + bordo. Etiketler: `.kicker` (mono, büyük harf).
- Kartlar: `Card` / `OutputCard` — beyaz, ince kenar, hafif gölge. **Renkli sol kenar çizgisi yok. Gradyan yok. Emoji yok (arayüzde).**
- İkonlar: `BrandIcon` (İHÜ seti), yoksa `lucide-react` (strokeWidth 1.5).
- Hazır bileşenleri kullan: `components/ui/*`, `components/ai/*`. Yeni bileşen yazmadan önce bak.
- Arayüz dili Türkçe; Türkçe karakterler eksiksiz.

## Güvenlik ve etik
- `.env` dosyasını **asla okuma, yazdırma veya ekrana basma**. API anahtarı yalnızca `server/`'da kullanılır.
- Gerçek kişisel veri kullanma; örnekler sentetik.
- Demo çıktıları gerçek API yanıtı gibi gösterilmez (`ResultBanner` bunu yapar).
- Her AI çıktısı taslaktır: "insan kontrolü" uyarısı kaldırılmaz.

## Çalışma tarzı
- Kısa ve odaklı değişiklikler yap; ilgisiz dosyalara dokunma.
- Bitince `cd app && npm run typecheck` çalıştır ve ne yaptığını 3-4 maddeyle özetle.
