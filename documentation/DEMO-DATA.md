# Demo Verisi

Sunumda, uygulamada ve taktik kartlarında kullanılan bütün kişi, kulüp ve sayılar **kurgusaldır (sentetik)**. Gerçek öğrenci verisi kullanılmamıştır.

## Kurgu

| | |
|---|---|
| Üniversite | İbn Haldun Üniversitesi (gerçek kurum; izinli kullanım, kurumsal kimliğe uygun) |
| Kulüp | **İHÜ Dijital Gelecek Kulübü** (kurgusal) · 84 üye · 22 aktif gönüllü |
| Başkan | Zeynep |
| Ekip | Ayşe (sponsorluk), Mehmet (mekân/lojistik), Elif (sosyal medya), Yusuf (gönüllüler) |
| Gönüllüler (Ekip modülü) | Selin, Burak, Hatice, Emre, Kerem |
| Ana etkinlik | **Fikirden Girişime: Kampüste Yapay Zekâ Zirvesi** · 15 Ocak 2027 Cuma · İHÜ Başakşehir Kampüsü Konferans Salonu · ~150 kişi |

Kaynak dosyalar: `app/src/data/club.ts` (kulüp bilgisi), `app/src/data/demo-inputs.ts` ("Örnek veri" butonu), `app/src/shared/demo-outputs.ts` (API yokken gösterilen örnek çıktılar).

## Modüllere göre örnek girdiler

| Modül | Örnek |
|---|---|
| Toplantı | 22 Aralık komite toplantısı notu: zirve kararı, sorumlular, 5 Ocak ilk duyuru, 15 gönüllü ihtiyacı, finaller haftası riski |
| İletişim | Zirve bilgileri, ton: Heyecanlı |
| Etkinlik | 24 saatlik sosyal fayda hackathonu, 80 kişi, 25.000 TL |
| Sponsorluk | Teknoloji şirketleri ve teknoparklar; stant, sahne tanıtımı, logo |
| Ekip | 5 gönüllü ve 5 görev, müsaitlik bilgisiyle |
| Sosyal Etki | 212 kayıt / 148 katılım, 61 anket yanıtı, 4,4/5 memnuniyet |

Sponsorluk ve etki çıktıları **taslaktır**: gerçek bir şirketle görüşülmüş veya ölçülmemiş bir sonuç elde edilmiş gibi yazılmaz. Etki tablosundaki her gösterge "Ölçüldü / Tahmin / Ölçülmedi" olarak etiketlenir.

## Demo modu nasıl çalışır?

Uygulama her çıktının üstünde kaynağını açıkça yazar:

| Durum | Sol alt gösterge | Çıktının üstünde |
|---|---|---|
| Anahtar var, API yanıt verdi | **Canlı · Claude API** | "Canlı yapay zekâ çıktısı" · model · süre |
| Anahtar yok | **Demo Modu** · API anahtarı yok | "Demo Modu · örnek çıktı." |
| Ayarlar'da "Demo modunu zorla" | **Demo Modu** · Ayarlardan açıldı | "Demo Modu · örnek çıktı." |
| API hata verdi | Canlı · Claude API | "Demo Modu · örnek çıktı." + nedeni + "girdinize özel değildir" |
| Sunucuya ulaşılamıyor | **API sunucusu kapalı** | "Demo Modu · örnek çıktı." + "API sunucusuna ulaşılamadı" |

Demo çıktısı hiçbir zaman canlı yanıt gibi gösterilmez.

## Salondan fikir gelmezse: yedek etkinlik fikirleri

İletişim Asistanı'na yazmak için (kişisel bilgi içermez):

1. **Kariyer Kahvesi: Mezunlarla Sohbet** · 12 Şubat 2027, Cuma 15.00 · Kütüphane etkinlik alanı · Son sınıf öğrencileri · Ton: Samimi
2. **Kampüste İlk Yardım Atölyesi** · 3 Mart 2027 · Spor salonu · Tüm öğrenciler, kontenjan 40 · Ton: Kurumsal
3. **Gece Kodlama Maratonu: Yazılım Bilmeyenlere Yapay Zekâ** · 20 Mart 2027, 19.00–23.00 · Bilgisayar laboratuvarı · Birinci sınıflar · Ton: Heyecanlı
4. **Osmanlı Arşivlerinde Yapay Zekâ: Bir Söyleşi** · 8 Nisan 2027 · Konferans salonu · Tarih ve sosyal bilimler öğrencileri · Ton: Akademik

## Taslak geçmişi

Üretilen taslaklar yalnızca tarayıcının yerel depolamasında (localStorage) tutulur, sunucuya kaydedilmez. Sahneden önce **Ayarlar → Geçmişi temizle**.
