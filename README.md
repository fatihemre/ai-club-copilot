# Yapay Zekâ Çağında Öğrenci Kulüpleri: Daha Az Operasyon, Daha Fazla Etki

İbn Haldun Üniversitesi'nde 20 Aralık 2026'da yapılan sunum ve canlı kodlama oturumunun bütün malzemeleri bu depoda: sunum, **AI Club Copilot** uygulaması, canlı kodlama dokümanları ve taktik kartları.

> Uygulamadaki kulüp (**İHÜ Dijital Gelecek Kulübü**), kişiler ve sayılar kurgusaldır. Gerçek öğrenci verisi kullanılmamıştır.

## İçerik

| Klasör | Ne var |
|---|---|
| `presentation/` | HTML sunum (`index.html`), her slaytında proje/fon logoları olan sürümü (`logolu.html`), PDF'leri ve konuşmacı notları |
| `app/` | AI Club Copilot: öğrenci kulüpleri için 6 modüllü yapay zekâ asistanı |
| `documentation/` | Canlı kodlama planı, komutlar, konuşma metni, demo verisi, sorun giderme, sahne komutları (`prompts/`) |
| `scripts/` | Canlı kodlama aşamalarını (`stage-0…final`) üreten betik |
| `CLAUDE.md` | Claude Code'un bu projede okuduğu bağlam dosyası |

## AI Club Copilot

| Modül | Ne yapar |
|---|---|
| Toplantı Asistanı | Dağınık toplantı notunu karar, görev, sorumlu, tarih ve risk tablosuna çevirir |
| İletişim Asistanı | Tek etkinlik bilgisinden Instagram, hikâye, WhatsApp, e-posta, LinkedIn içerikleri ve kontrol listesi üretir |
| Etkinlik Tasarımı | Fikri hedefler, takvim, roller ve gün akışıyla bir plana dönüştürür |
| Sponsorluk Asistanı | Değer önerisi, sponsorluk paketleri ve ilk temas e-postası taslağı hazırlar |
| Ekip Yönetimi | Görevleri yetkinlik ve müsaitliğe göre dağıtır, sorumluluk matrisi çıkarır |
| Sosyal Etki | Etkinlik verisinden ölçülen ve tahmin edilen göstergeleri ayıran etki raporu hazırlar |

Toplantı Asistanı'nın çıktısı tek tıkla İletişim Asistanı'na aktarılır: toplantı notu → görevler → duyuru seti.

### Çalıştırma

Gerekenler: Node.js 22+.

```bash
cd app
npm install
cp .env.example .env    # ANTHROPIC_API_KEY'i doldurun (boş bırakılırsa Demo Modu)
npm run dev             # http://localhost:5173  (API: 8787)
```

API anahtarı yalnızca sunucuda (`app/server/`) kullanılır, tarayıcıya gönderilmez. Anahtar yoksa ya da API'ye ulaşılamazsa uygulama hazır örnek çıktılar gösterir ve bunu ekranda **"Demo Modu"** olarak açıkça belirtir.

| Komut | |
|---|---|
| `npm run dev` | Web + API sunucusu |
| `npm run typecheck` | Tarayıcı ve sunucu tip kontrolü |
| `npm run build` | Üretim derlemesi |

Teknoloji: Vite, React, TypeScript, Tailwind CSS, Hono, Anthropic SDK (Claude Opus 5.5), zod.

### Yapı

```
app/
  server/            API: /api/health, /api/generate/:module
    claude.ts        Claude çağrısı (yapılandırılmış çıktı)
    modules/         her modülün system prompt'u
  src/
    shared/          zod şemaları + demo çıktıları (tarayıcı ve sunucu ortak)
    modules/         modül sayfaları, dashboard, ayarlar
    components/      ui/ (temel), ai/ (çıktı kartları, durumlar), shell/
    services/        API istemcisi, geçmiş, modüller arası aktarım
```

Yeni modül eklemenin adımları `CLAUDE.md`'de.

## Sunum

`presentation/index.html` dosyasını tarayıcıda açın.

| Tuş | |
|---|---|
| ← → / boşluk | Slayt değiştir |
| F | Tam ekran |
| N | Konuşmacı notları |
| P | Sunucu penceresi (zamanlayıcı + sonraki slayt) |

PDF: `presentation/presentation.pdf`.

**Logolu sürüm:** `presentation/logolu.html` (PDF: `presentation-logolu.pdf`) her slaytın altında DijiKulüp, Türkiye Ulusal Ajansı, AB ve ortak kurum logolarını taşır. `index.html`'den üretilir; sunumu düzenledikten sonra:

```bash
python3 scripts/build_logo_deck.py --pdf
```

## Canlı kodlama

Başlangıç noktası `stage-0` etiketi. Akış ve komutlar: [documentation/LIVE-CODING-PLAN.md](documentation/LIVE-CODING-PLAN.md), [documentation/LIVE-CODING-COMMANDS.md](documentation/LIVE-CODING-COMMANDS.md).

```bash
git checkout -B canli stage-0
```

Aşamalar `main`'den `scripts/make-stages.sh` ile üretilir; `main` değişince betiği yeniden çalıştırın.

## Güvenlik ve etik

- Gerçek kişisel veri kullanılmaz; bütün örnekler sentetiktir.
- API anahtarı yalnızca sunucu tarafında, `.env` dosyasında durur ve git'e girmez.
- Her yapay zekâ çıktısı bir taslaktır; ekranda "insan kontrolü" uyarısı her zaman görünür.
- Demo çıktıları canlı yanıt gibi gösterilmez.
- Sponsorluk ve etki modülleri gerçekleşmemiş görüşmeleri ya da ölçülmemiş sonuçları gerçekleşmiş gibi yazmaz.
