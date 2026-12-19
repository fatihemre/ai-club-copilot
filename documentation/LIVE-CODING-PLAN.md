# Canlı Kodlama Planı

> 20 Aralık 2026 · İbn Haldun Üniversitesi · toplam ~60 dk
> Kopyalanacak komutlar: [LIVE-CODING-COMMANDS.md](LIVE-CODING-COMMANDS.md) · Ne söyleneceği: [LIVE-CODING-SCRIPT.md](LIVE-CODING-SCRIPT.md) · Bir şey ters giderse: [TROUBLESHOOTING.md](TROUBLESHOOTING.md)

## Ana fikir

Sunuma başlarken Claude Code'a bir görev veriyorum: **dashboard'u tasarla**. Ben 12 dakika konuşurken ajan arka planda çalışıyor. Sunum bitince perde açılıyor, ekran hazır. Ardından salonla birlikte yeni bir modül ekliyor, çıktısını eleştiriyor, iyileştiriyor ve en sonda modüllerin birbirine bağlandığı süreci gösteriyoruz.

## Aşamalar ve git etiketleri

Her aşamanın bitmiş hâli bir git etiketi olarak hazır. Canlıda bir şey aksarsa bir sonraki etikete geçilir, gösteri devam eder.

| Etiket | İçerik | Ne zaman kullanılır |
|---|---|---|
| `stage-0` | İskelet: 5 modül çalışıyor, dashboard "yapım aşamasında", iletişim modülü yok | **Canlı kodlama buradan başlar** |
| `stage-1` | + Dashboard | Arka plan görevi bitmediyse / beğenilmediyse |
| `stage-2` | + İletişim Asistanı | Canlı modül yetişmediyse |
| `final` | + Toplantı → İletişim zinciri | Final gösterimi |

Aşama farkları: `stage-0→1` yalnızca `Dashboard.tsx`; `stage-1→2` 8 dosya (şema, sunucu modülü, sayfa, demo veri, kayıtlar); `stage-2→final` zincir butonu ve aktarım (7 dosya).

## Akış

| Dk | Bölüm | Ekran | Yapılan |
|---|---|---|---|
| 0–1 | Açılış | Terminal | `01-dashboard` komutunu Claude Code'a yapıştır, Enter. "O çalışırken biz konuşalım." |
| 1–13 | Sunum | Tarayıcı (deck) | Slayt 1–12. Slayt 6'da salona "kaç belge?" sorusu. |
| 13–17 | Perde açılışı | Terminal → uygulama | Ajanın özetini oku, dashboard'u göster. `CLAUDE.md`'yi aç: "Neden tutarlı çalıştı? Bağlam." |
| 17–28 | İletişim Asistanı | Terminal + uygulama | `02-iletisim-asistani` komutu. Ajan çalışırken şema ve system prompt'u anlat. Bitince salondan bir etkinlik fikri al, canlı API ile üret. |
| 28–34 | Süreç dönüşümü | Uygulama | Çıktıyı birlikte kısaca eleştir. `final`'e geç. Toplantı notu → görevler → tek tıkla duyuru seti. Diğer 4 modülü yalnızca menüden göster. |
| 34–41 | **Yarın, Claude'da** | Deck (slayt 13) → claude.ai | Uygulama yazmadan aynı işi claude.ai'de göster: bağlam (kart 04) + toplantı notu (kart 01). Bilgisayarı olanlar QR ile kartları açıp kendi notlarıyla dener. |
| 41–44 | Kapanış | Deck (slayt 14) | Kapanış cümlesi + QR → 20 taktik kartı |
| 44–52 | Soru-cevap | | |
| 52–60 | Tampon | | Süre artarsa: `03-iyilestirme` komutu (emoji kuralı + Reels senaryosu) |

## Provada ölçülen süreler (Claude Code, Opus 5.5)

| Görev | Süre | Maliyet | Sonuç |
|---|---|---|---|
| 01 Dashboard (stage-0 üzerinde) | ~1,5 dk | ~0,7 $ | Tek dosya, typecheck geçti |
| 02 İletişim Asistanı (stage-1 üzerinde) | ~1,7 dk | ~0,8 $ | 7 dosya, typecheck geçti, canlı üretim çalıştı |
| 03 İyileştirme | ~40 sn | ~1,0 $ | Emoji kuralı + Reels kartı; typecheck geçti |
| Uygulama içi üretim (toplantı) | ~12 sn | | Canlı API |
| Uygulama içi üretim (iletişim) | ~18 sn (Reels eklenince ~32 sn) | | Canlı API |

Süreler kısa olduğu için 02 komutu sırasında anlatılacak konular hazır olmalı (bkz. SCRIPT). Ajan erken biterse anlatım kısaltılır, geç biterse `stage-2`'ye geçilir.

## Öncelik sırası (zaman daralırsa)

1. **Yarın, Claude'da** — **atlanmaz**. Komitenin beklentisi: rutin kulüp işlerinin Claude ile uygulamalı gösterilmesi. Katılımcıların ertesi gün kendi başlarına yapacakları şey bu.
2. Perde açılışı (dashboard) — **atlanmaz**, konuşmanın kancası.
3. Final zinciri (toplantı → duyuru seti) — **atlanmaz**, "süreç dönüşümü" mesajı burada.
4. İletişim Asistanı canlı kodlama — gerekirse `stage-2`'ye geçip yalnızca üretimi göster.
5. Diğer 4 modül turu ve `03` iyileştirme — yalnızca süre artarsa.

## Etik ve güvenlik (sahnede de görünür)

- Tüm kişi, kulüp ve sayılar **sentetik**. Salondan alınan fikirlerde kişisel veri istenmez.
- API anahtarı yalnızca `app/.env` içinde, sunucu tarafında. **Ekrana asla `.env` açılmaz**; `.claude/settings.json` Claude Code'un da okumasını engeller.
- Uygulama canlı mı demo mu olduğunu her çıktıda açıkça yazar; demo çıktısı gerçek gibi sunulmaz.
- Her çıktı "taslaktır" uyarısı taşır; sahnede de "yayınlamadan önce kontrol" vurgulanır.
