# Canlı Kodlama Komutları

Sahnede kopyala-yapıştır yapılacak her şey burada. Komut metinlerinin aslı: `documentation/prompts/`.

## Sahneye çıkmadan önce (salon, ~15 dk önce)

```bash
cd ~/Workspace/YZ-Caginda-Ogrenci-Kulupleri-Sunum

# 1. Temiz başlangıç: canlı kodlama dalını stage-0'dan aç
git status                      # temiz olmalı
git checkout -B canli stage-0

# 2. Uygulamayı başlat (web 5173 + API 8787) — bu terminal açık kalır
cd app && npm run dev
```

Yeni bir terminal sekmesinde:

```bash
# 3. API canlı mı? ("mode":"live" görmelisin)
curl -s localhost:8787/api/health

# 4. Claude Code'u proje kökünde aç
cd ~/Workspace/YZ-Caginda-Ogrenci-Kulupleri-Sunum && claude
```

Tarayıcıda:
- Sekme 1: `presentation/index.html` (çift tıkla açılabilir) → **F** tam ekran. İkinci ekran varsa **P** ile sunucu penceresi.
- Sekme 2: `http://localhost:5173` → sol altta **"Canlı · Claude API"** yazmalı.
- Ayarlar'da "Geçmişi temizle" ile önceki provaların taslaklarını sil.

Ekran ayarları: terminal yazı boyutu büyük (⌘+ birkaç kez), tarayıcı yakınlaştırma %110–125, bildirimler kapalı (Rahatsız Etme).

## 1. Açılış — dashboard görevi (slayt 1'den önce)

Claude Code'a yapıştır:

```text
Kulübümüz için AI Club Copilot'un ana ekranını, yani Dashboard'u tasarla (app/src/modules/dashboard/Dashboard.tsx).

Kullanıcı açtığında şu soruyu görsün: "Bugün kulübünüz için ne yapmak istersiniz?"

Ekranda olsun:
- Kulüp başkanına selam ve kısa bir karşılama (bilgiler data/club.ts'te)
- Yaklaşan etkinlik kartı ve etkinliğe kaç gün kaldığı
- Kulübün sayıları: üye, gönüllü, oluşturulan taslak sayısı (services/history)
- Altı asistanın kartları (modules/meta.tsx); henüz hazır olmayanlar "Yakında" görünsün
- Örnek kullanım senaryoları: tıklanınca ilgili modül örnek veriyle dolu açılsın (services/handoff → sendTo, lib/router → navigate)
- Son oluşturulan çıktılar; hiç yoksa zarif bir boş durum
- Yapay zekâ ile çalışma önerileri (3 kısa kart)

CLAUDE.md'deki İHÜ tasarım kurallarına uy, mevcut bileşenleri kullan, yeni paket ekleme. Bitince typecheck çalıştır.
```

> İzin sorarsa: `app/src/**` düzenleme ve typecheck zaten `.claude/settings.json`'da izinli. Başka bir şey sorarsa okuyup karar ver.

## 2. İletişim Asistanı (perde açılışından sonra)

```text
Şimdi İletişim ve İçerik Asistanı modülünü ekle (id: communication). CLAUDE.md'deki "Yeni modül eklemek" adımlarını izle, Toplantı Asistanı'nı referans al.

Girdi: etkinlik adı, açıklaması, tarih, yer, hedef kitle ve iletişim tonu (Samimi, Kurumsal, Heyecanlı, Akademik).

Yapay zekâ tek bu bilgiden şunları üretsin:
- Instagram gönderisi
- 3 karelik Instagram hikâyesi
- WhatsApp duyurusu
- E-posta daveti (konu + metin)
- LinkedIn paylaşımı
- Kısa etkinlik açıklaması
- Yayınlamadan önce bir insanın kontrol etmesi gerekenler listesi

Her içerik ayrı bir kartta, kopyalama butonuyla görünsün. Hikâye kareleri telefon ekranı oranında, bordo zeminli küçük kartlar olsun.
```

Bitince: tarayıcıda sol menüde **İletişim Asistanı** açılır (sayfa kendiliğinden yenilenir). Salondan bir etkinlik fikri al → forma yaz → **Oluştur**.

## 3. İyileştirme

```text
Çıktıları birlikte değerlendirdik. İletişim asistanında şunları iyileştir:
1. System prompt'a ekle: Instagram ve WhatsApp metinlerinde en fazla 3 emoji kullanılsın, e-posta ve LinkedIn'de hiç emoji olmasın.
2. Yeni bir çıktı ekle: 30 saniyelik Reels / TikTok video senaryosu (sahne sahne: görüntü + söylenecek metin). Bunu da ayrı bir kartta göster ve demo çıktısına da ekle.
```

Bitince aynı girdiyle **Yeniden üret** → emoji farkını ve yeni kartı göster.

## 4. Final — süreç zinciri

Claude Code'dan çık (`/exit` veya Ctrl+C iki kez), sonra:

```bash
git add -A && git commit -qm "canlı kodlama" ; git checkout -f final
```

(`npm run dev` çalışmaya devam eder; sayfa ve API sunucusu kendiliğinden yenilenir.)

Uygulamada: **Toplantı Asistanı → Örnek veri → Oluştur** → sonucun altında **"Duyuru setini oluştur"** → iletişim modülü dolu açılır ve kendiliğinden üretir.

## Kurtarma komutları

Hepsi Claude Code'dan çıktıktan sonra, ikinci terminalde. `-f` yerel değişiklikleri atar; canlı denemeyi saklamak istersen önce `git add -A && git commit -qm deneme`.

| Durum | Komut |
|---|---|
| Dashboard bitmedi / bozuk | `git checkout -f stage-1` |
| İletişim modülü bitmedi / bozuk | `git checkout -f stage-2` |
| Doğrudan finale | `git checkout -f final` |
| Her şeyi baştan (prova için) | `git checkout -f -B canli stage-0` |
| Sayfa boş / garip | Tarayıcıda ⌘⇧R; olmazsa `npm run dev`'i Ctrl+C ile durdurup yeniden başlat |
| İnternet / API yok | Ayarlar → **Demo modunu zorla** (çıktılar "Demo" etiketiyle gelir) |

## Etkinlikten sonra

- Anthropic konsolunda kullanılan API anahtarını **sil** (platform.claude.com → API Keys).
- `git checkout main`
