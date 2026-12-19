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
- Sekme 1: `presentation/logolu.html` (komisyonun istediği, her slaytta logolu sürüm; çift tıkla açılabilir) → **F** tam ekran. İkinci ekran varsa **P** ile sunucu penceresi.
- Sekme 2: `http://localhost:5173` → sol altta **"Canlı · Claude API"** yazmalı.
- Sekme 3: `claude.ai` → **giriş yapılmış**, boş yeni sohbet açık (bölüm 5 için).
- Sekme 4: taktik kartları (`resources/ai-tactic-cards.html` ya da yayın adresi).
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

## 3. İyileştirme (yalnızca süre artarsa)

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

## 5. Yarın, Claude'da (slayt 13 → claude.ai)

Slayt 13'ü göster, sonra claude.ai sekmesine geç. Yeni sohbete **önce bağlamı** yapıştır (kart 04'ün kulübümüz için doldurulmuş hâli):

```text
Kulübümüz hakkında (bundan sonraki bütün isteklerde bunu dikkate al):
- Kulüp: İHÜ Dijital Gelecek Kulübü. Amacımız öğrencilerin yapay zekâ ve girişimcilikle tanışmasını sağlamak.
- Kitle: farklı bölümlerden lisans öğrencileri; çoğu yazılım bilmiyor.
- Ton: samimi ama özenli; kısa cümleler; "siz" yerine "sen" diye hitap ederiz.
- Kurallar: kişisel veri (telefon, e-posta, öğrenci no) yazılmaz; bilmediğin bilgiyi uydurma, [köşeli parantez] bırak; sponsorlar ve sonuçlar hakkında doğrulanmamış iddia yok.
- Ekip rolleri: başkan, sponsorluk, mekân/lojistik, sosyal medya, gönüllü koordinasyonu.
```

Sonra **aynı sohbette** kart 01'i toplantı notuyla birlikte yapıştır:

```text
Aşağıda öğrenci kulübümüzün toplantı notları var. Bunları şu başlıklarla düzenle:
1. Üç cümlelik özet
2. Alınan kararlar (madde madde)
3. Görev tablosu: görev | sorumlu | son tarih | durum
4. Açık kalan konular ve riskler
5. Bir sonraki toplantının gündemi

Kurallar: Notta geçmeyen sorumlu veya tarih uydurma; bilinmiyorsa [belirlenecek] yaz. Tarihleri GG.AA biçiminde ver.

Notlar:
Etkinlik komitesi toplantısı — 22 Aralık
Katılanlar: Zeynep, Ayşe, Mehmet, Elif, Yusuf

Etkinlik komitesi 15 Ocak tarihinde girişimcilik etkinliği yapmaya karar verdi. Adı "Fikirden Girişime: Kampüste Yapay Zekâ Zirvesi" olacak, yaklaşık 150 kişi bekliyoruz.
Sponsorluk için Ayşe üç şirketle görüşecek.
Mekân için Mehmet üniversite yönetimiyle iletişime geçecek, konferans salonu ilk tercih.
Sosyal medya duyurularını Elif hazırlayacak. İlk duyuru 5 Ocak'ta yapılacak.
Yusuf gönüllü çağrısını açacak, en az 15 gönüllü lazım.
Konuşmacı listesi henüz netleşmedi, finaller haftasıyla çakışma ihtimali konuşuldu.
```

Gösterilecekler: tablo, `[belirlenecek]` yazan yerler (uydurmadı), "finaller haftası" riski. İsterseniz ardından tek satır: `Şimdi bu kararlara göre bir WhatsApp duyurusu yaz.` → bağlamdaki "sen" hitabını ve tonu kullandığını göster.

> Kişisel hesabınızda sohbet geçmişi ekranda görünür. Sahneden önce kenar çubuğunu kapatın ya da sunum için ayrı bir hesap/profil kullanın.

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
| claude.ai açılmıyor / yavaş | Aynı iki metni uygulamadaki Toplantı Asistanı ile göster: "Uygulama da arka planda aynı şeyi yapıyor." |

## Etkinlikten sonra

- Anthropic konsolunda kullanılan API anahtarını **sil** (platform.claude.com → API Keys).
- `git checkout main`
