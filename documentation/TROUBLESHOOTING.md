# Sorun Giderme

İlke: **Sahnede 30 saniyeden fazla hata ayıklama yapılmaz.** Bir sonraki git etiketine geçilir, gösteri sürer. Seyirciye açıkça söylenir: "Canlı demoların klasik anı. Hazırladığım bitmiş sürüme geçiyorum."

## Hızlı tablo

| Belirti | Olası neden | Çözüm |
|---|---|---|
| Sol altta **"API sunucusu kapalı"** | `npm run dev` durmuş | Terminalde `cd app && npm run dev` |
| Sol altta **"Demo Modu · API anahtarı yok"** (canlı beklerken) | `.env`'de anahtar yok ya da sunucu anahtar eklenmeden önce başlamış | `npm run dev`'i Ctrl+C ile durdurup yeniden başlat. **`.env`'i ekranda açma.** |
| Çıktının üstünde "Demo Modu · örnek çıktı … girdinize özel değildir" | API hata verdi (ağ, kota, anahtar) | Terminalde `[api]` satırına bak. Devam et: demo çıktısı da akışı gösterir. Ayarlar'dan "Demo modunu zorla" ile tutarlı hâle getir. |
| Üretim 60 sn'den uzun sürüyor | Ağ yavaş / API yoğun | Konuşmaya devam et. 60 sn'yi geçerse: Ayarlar → Demo modunu zorla → yeniden üret (sunucu kendi başına en geç ~3 dk sonra demoya düşer) |
| Beyaz sayfa | Ajanın yazdığı kodda çalışma zamanı hatası | ⌘⇧R. Olmazsa ilgili etikete geç (aşağıda) |
| Kırmızı Vite hata katmanı | Tip/sözdizimi hatası | Claude Code'a "Tarayıcıda şu hata var: …" de (1 deneme). Olmazsa etikete geç |
| Claude Code izin soruyor | İzin listesinde olmayan komut | Okuyup makulse "Yes". `.env` ile ilgiliyse **No**. |
| Claude Code çok uzun sürüyor (>4 dk) | Görev büyüdü | Esc ile durdur → etikete geç |
| Port 5173/8787 dolu | Eski süreç açık | `lsof -ti :5173 -ti :8787 \| xargs kill` sonra `npm run dev` |
| Sunum slaytları küçük/kayık | Pencere boyutu | F (tam ekran) ya da ⌘0 |
| İnternet tamamen yok | Salon ağı | Telefondan hotspot; yoksa Ayarlar → Demo modunu zorla. Claude Code da çalışmaz → etiketlerle ilerle |

## Etiketlere geçiş

Claude Code'dan çık (`/exit`), ikinci terminalde:

```bash
git checkout -f stage-1   # dashboard hazır
git checkout -f stage-2   # + iletişim asistanı
git checkout -f final     # + toplantı → duyuru zinciri
```

`npm run dev` açık kalabilir; dosyalar değişince sayfa ve API sunucusu kendiliğinden yenilenir. Yenilenmezse ⌘⇧R.

## İnternetsiz tam yedek planı

1. Ayarlar → **Demo modunu zorla**.
2. Perde açılışı: `git checkout -f stage-1` → "Ajanın provada ürettiği hâli bu."
3. İletişim: `git checkout -f stage-2` → örnek veriyle üret (Demo etiketi görünür; bunu söyle).
4. Final: `git checkout -f final` → zincir demo çıktılarıyla da çalışır.

## Sahne sonrası

- Anthropic konsolunda API anahtarını sil.
- `git checkout main`. Canlıda üretilen kod `canli` dalında kalır; istersen sil: `git branch -D canli`.
