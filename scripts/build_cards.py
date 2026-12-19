#!/usr/bin/env python3
"""20 Yapay Zekâ Taktik Kartı: tek kaynaktan resources/ai-tactic-cards.md ve .html üretir.
PDF: scripts/build_cards.sh (headless Chrome)."""
import html
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "resources"

THEMES = {
    "A": "Ekip ve Yönetişim",
    "B": "Üye ve Gönüllü Yönetimi",
    "C": "İletişim ve Sosyal Medya",
    "D": "Paydaş İlişkileri ve Kaynak Geliştirme",
    "E": "Dijital Dönüşüm ve Verimlilik",
    "F": "Etkinlik ve Sosyal Etki",
}

CARDS = [
    # ── A. Ekip ve yönetişim ──────────────────────────────────────────────
    dict(theme="A", title="Toplantı notundan görev tablosuna",
         problem="Toplantıda konuşulanlar karara dönüşmüyor; kimin neyi ne zamana kadar yapacağı unutuluyor.",
         goal="Dağınık notları dakikalar içinde takip edilebilir bir aksiyon listesine çevirmek.",
         prompt="""Aşağıda öğrenci kulübümüzün toplantı notları var. Bunları şu başlıklarla düzenle:
1. Üç cümlelik özet
2. Alınan kararlar (madde madde)
3. Görev tablosu: görev | sorumlu | son tarih | durum
4. Açık kalan konular ve riskler
5. Bir sonraki toplantının gündemi

Kurallar: Notta geçmeyen sorumlu veya tarih uydurma; bilinmiyorsa [belirlenecek] yaz. Tarihleri GG.AA biçiminde ver.

Notlar:
[toplantı notlarını buraya yapıştırın]""",
         output="Özet, karar listesi, tablo hâlinde görevler, riskler ve gündem önerisi.",
         caution="Notlara telefon numarası veya kişisel bilgi eklemeyin. Tabloyu paylaşmadan önce sorumlu kişilerin görevi kabul ettiğini teyit edin."),
    dict(theme="A", title="Yönetim devrinde kurumsal hafıza",
         problem="Her yıl yönetim değişiyor; yeni ekip her şeyi sıfırdan öğreniyor.",
         goal="Giden ekibin bilgisini yeni ekibin okuyabileceği bir devir-teslim rehberine dönüştürmek.",
         prompt="""Öğrenci kulübümüzde yönetim değişiyor. Aşağıdaki bilgilerden yeni yönetim için bir devir-teslim rehberi hazırla.

Bölümler:
- Kulübün amacı ve yıllık takvimi (tekrar eden etkinlikler)
- Rol bazında sorumluluklar ve "ilk 30 gün" yapılacaklar
- Önemli iletişim noktaları (yalnızca birim/rol adı, kişisel bilgi yok)
- Geçen yıl işe yarayanlar / yaramayanlar
- Sık yapılan hatalar ve önerilen çözümler
- Erişimlerin devredilmesi gereken hesap ve araçların listesi (şifre YAZMA)

Bilgiler:
[geçen yılın notları, etkinlik listesi, ekip görüşleri]""",
         output="Yeni yönetime verilebilecek, başlıklı ve kontrol listeli bir rehber.",
         caution="Şifre, kişisel telefon ve e-posta asla bu metne girmez; erişimler kulübün resmî hesap yöneticisi üzerinden devredilir."),
    dict(theme="A", title="Toplantı öncesi gündem ve karar seçenekleri",
         problem="Toplantılar uzuyor, konular dağılıyor, karar çıkmadan bitiyor.",
         goal="Her gündem maddesi için süre ve karar seçeneklerini önceden hazırlamak.",
         prompt="""45 dakikalık bir yönetim kurulu toplantısı için gündem hazırla. Gündem maddeleri aşağıda.

Her madde için:
- Ayrılacak süre
- Toplantıdan çıkması gereken karar (tek cümle)
- 2-3 karar seçeneği ve her birinin artı/eksi yanı
- Karar için gereken bilgi (eksikse kimden alınacağı, rol olarak)

Son 5 dakikayı görev dağıtımına ayır.

Gündem maddeleri:
[maddeler]""",
         output="Zaman kutulu gündem ve her madde için karar seçenekleri.",
         caution="Seçenekler bir öneridir; kararı yapay zekâ değil yönetim kurulu verir. Toplantıda bunu açıkça söyleyin."),
    dict(theme="A", title="Kulübün bağlam dosyası",
         problem="Yapay zekâya her seferinde kulübü, kitleyi ve kuralları yeniden anlatmak gerekiyor; çıktılar tutarsız.",
         goal="Bir kez yazılan ve her sohbete eklenen kısa bir \"kulüp tanıtım dosyası\" oluşturmak.",
         prompt="""Öğrenci kulübümüz için yapay zekâ asistanlarına verilecek bir bağlam dosyası yaz. En fazla 1 sayfa olsun.

İçersin:
- Kulübün adı, amacı, hedef kitlesi
- İletişim tonumuz (3 sıfat + 2 örnek cümle)
- Kullandığımız ve kullanmadığımız ifadeler
- Görsel kurallar (renkler, logo kullanımı)
- Asla yapılmaması gerekenler (ör. kişisel veri, doğrulanmamış iddia)
- Standart bilgiler: sosyal medya hesabı adı, resmî imza satırı

Kulüp hakkında bildiklerim:
[serbestçe yazın]""",
         output="Her yeni sohbetin başına yapıştırılabilecek tek sayfalık bağlam metni.",
         caution="Bu dosya kalıcıdır; içine kişisel veri, şifre veya iç yazışma koymayın. Dönem başında güncelleyin."),

    # ── B. Üye ve gönüllü yönetimi ────────────────────────────────────────
    dict(theme="B", title="Gönüllüleri yetkinliğe göre eşleştirme",
         problem="Görevler hep aynı kişilere düşüyor; yeni gönüllüler ne yapacağını bilmiyor.",
         goal="Görevleri beceri ve müsaitliğe göre adil dağıtmak.",
         prompt="""Aşağıda gönüllülerimizin becerileri ve müsaitlikleri ile yapılacak görevler var.

1. Her göreve bir sorumlu ve bir yedek öner, nedenini bir cümleyle yaz.
2. Kimseye 2'den fazla ana görev verme; yükü dengele.
3. Deneyimsiz gönüllüleri deneyimli biriyle eşleştir.
4. Sonunda sorumluluk matrisini (RACI) tablo olarak ver.

Gönüllüler (yalnızca ad + beceri + müsaitlik):
[liste]

Görevler:
[liste]""",
         output="Gerekçeli görev dağılımı ve RACI tablosu.",
         caution="Kişiler hakkında performans veya karakter yorumu istemeyin. Öneriyi gönüllülerle konuşarak kesinleştirin."),
    dict(theme="B", title="Yeni üye karşılama rehberi",
         problem="Kayıt olan üyelerin çoğu ilk ay içinde kopuyor.",
         goal="Yeni üyelerin ilk haftalarını planlayan sıcak ve net bir karşılama paketi hazırlamak.",
         prompt="""Kulübümüze yeni katılan üyeler için bir karşılama paketi hazırla:
- Hoş geldin mesajı (WhatsApp için, en fazla 80 kelime)
- İlk 4 haftanın planı: her hafta bir küçük ve somut katılım adımı
- "Kulüpte neler yapabilirim?" bölümü: ekipler ve her birinde ilk görev örneği
- Sık sorulan 6 soru ve cevabı
- 2. haftada gönderilecek kısa bir "nasıl gidiyor?" mesajı

Kulüp bilgisi: [kulüp bağlam dosyanız]""",
         output="Mesajlar, 4 haftalık plan, SSS ve takip mesajı.",
         caution="SSS cevaplarındaki tarih ve kuralları yönetimle kontrol edin; yapay zekâ bilmediği kuralı \"tahmin\" edebilir."),
    dict(theme="B", title="Teşekkür ve geri bildirim döngüsü",
         problem="Gönüllüler emeklerinin görülmediğini hissediyor; kimse neyin iyi gittiğini sormuyor.",
         goal="Etkinlik sonrası kişiye özel teşekkür ve kısa geri bildirim formu hazırlamak.",
         prompt="""Etkinliğimiz bitti. Aşağıdaki görev listesine göre:
1. Her gönüllüye yaptığı işe özel 2-3 cümlelik teşekkür mesajı yaz (abartısız, samimi).
2. Gönüllülere 5 soruluk anonim bir geri bildirim formu öner (3 çoktan seçmeli, 2 açık uçlu).
3. Ekibe gönderilecek kısa bir "birlikte başardıklarımız" özeti yaz.

Gönüllü – görev listesi:
[ad – görev]

Etkinlik sonuçları (yalnızca ölçülenler):
[sayılar]""",
         output="Kişiselleştirilmiş teşekkür mesajları, anket soruları ve ekip özeti.",
         caution="Mesajları göndermeden önce okuyun ve gerekirse kendi cümlenizle düzeltin; şablon hissi samimiyeti öldürür."),

    # ── C. İletişim ve sosyal medya ───────────────────────────────────────
    dict(theme="C", title="Tek bilgiden tüm kanallara",
         problem="Aynı etkinlik bilgisi Instagram, WhatsApp, e-posta ve LinkedIn için tek tek yeniden yazılıyor.",
         goal="Tek bir etkinlik özetinden bütün kanal metinlerini tutarlı biçimde üretmek.",
         prompt="""Aşağıdaki etkinlik için şu içerikleri hazırla:
- Instagram gönderisi (en fazla 3 emoji, 5 hashtag)
- 3 karelik Instagram hikâyesi (her kare en fazla 15 kelime)
- WhatsApp duyurusu (kısa, en fazla 3 emoji)
- E-posta daveti: konu satırı + metin (emoji yok)
- LinkedIn paylaşımı (kurumsal, emoji yok)
- Yayınlamadan önce kontrol edilmesi gerekenler listesi

Bilmediğin bilgi için [köşeli parantez] bırak; saat, ücret veya konuşmacı uydurma.

Etkinlik adı: [ ] · Tarih ve saat: [ ] · Yer: [ ]
Açıklama: [ ]
Hedef kitle: [ ] · Ton: [Samimi / Kurumsal / Heyecanlı / Akademik]""",
         output="Altı kanal içeriği ve kontrol listesi.",
         caution="Köşeli parantezlerin hepsi dolmadan yayınlamayın. Tarih, yer ve kayıt bağlantısını mutlaka elle kontrol edin."),
    dict(theme="C", title="Aylık içerik takvimi",
         problem="Sosyal medya hep son dakikada, yalnızca etkinlik duyurusu için kullanılıyor.",
         goal="Etkinlikler arasını da dolduran dengeli bir aylık paylaşım planı hazırlamak.",
         prompt="""Kulübümüzün [ay] ayı için Instagram içerik takvimi hazırla.
- Haftada 3 paylaşım; tablo: tarih | içerik türü | konu | kısa metin taslağı | sorumlu rol
- Türleri dengele: duyuru, ekipten bir yüz, bilgi kartı, etkinlik sonrası, etkileşim sorusu
- Ayın önemli tarihleri: [sınavlar, tatiller, etkinlikler]
- Sınav haftalarında yükü azalt

Kulüp bağlamı: [bağlam dosyanız]""",
         output="Tablo hâlinde 12-13 paylaşımlık takvim ve metin taslakları.",
         caution="Ekipten kişilerin fotoğraf veya bilgisini paylaşmadan önce izinlerini alın."),
    dict(theme="C", title="Metni kulübün sesine çevirmek",
         problem="Yapay zekâ metinleri herkesinkine benziyor; \"yapay zekâ yazmış\" hissi veriyor.",
         goal="Mevcut bir taslağı kulübün kendi tonuna ve örneklerine göre yeniden yazdırmak.",
         prompt="""Aşağıda kulübümüzün daha önce beğenilen 3 paylaşımı ve yeni bir taslak var.
1. Önce örneklerin ortak özelliklerini 5 madde ile çıkar (cümle uzunluğu, hitap, kelime seçimi, emoji kullanımı).
2. Sonra taslağı bu özelliklere göre yeniden yaz.
3. Değiştirdiğin 3 önemli noktayı ve nedenini kısaca açıkla.

Örnekler:
[1] ...
[2] ...
[3] ...

Taslak:
[metin]""",
         output="Ton analizi, yeniden yazılmış metin ve değişiklik gerekçeleri.",
         caution="Örnek olarak başka kulüplerin veya kişilerin metinlerini kopyalamayın; kendi içeriklerinizi kullanın."),
    dict(theme="C", title="30 saniyelik video senaryosu",
         problem="Reels/TikTok çekmek isteniyor ama ne çekileceği belirsiz; çekim günü dağınık geçiyor.",
         goal="Telefonla çekilebilecek, sahne sahne bir video senaryosu ve çekim listesi hazırlamak.",
         prompt="""[Etkinlik/kulüp] için 30 saniyelik dikey video senaryosu yaz.
Tablo: süre aralığı | görüntü | ekrandaki yazı | söylenecek metin
- İlk 3 saniye dikkat çeksin
- 4-6 sahne, telefonla ve 2 kişiyle çekilebilir olsun
- Son sahne tek bir çağrı içersin (kayıt, takip vb.)
Ayrıca çekim günü için malzeme ve çekim sırası listesi ver.

Bilgiler: [etkinlik özeti, hedef kitle]""",
         output="Sahne tablosu ve çekim listesi.",
         caution="Videoda görünen herkesin iznini alın; telifli müzik yerine platformun lisanslı ses kitaplığını kullanın."),

    # ── D. Paydaş ilişkileri ve kaynak geliştirme ─────────────────────────
    dict(theme="D", title="Sponsorluk değer önerisi ve paketleri",
         problem="Sponsora \"bize destek olur musunuz?\" diye gidiliyor; karşılığında ne verileceği belirsiz.",
         goal="Sponsorun kazancını netleştiren bir değer önerisi ve kademeli paketler hazırlamak.",
         prompt="""Aşağıdaki etkinlik için sponsorluk dosyası taslağı hazırla:
1. Sponsorun bakış açısından 3 cümlelik değer önerisi
2. 3 kademeli paket (ör. Ana / Destekçi / Dost): her birinde sunulanlar ve beklenen destek türü
3. Ölçülebilir görünürlük: hangi kanalda kaç kez, hangi kitleye
4. Sponsorun sorabileceği 5 soru ve cevabı

Bilinmeyen rakamları [ ] ile bırak; katılımcı sayısını abartma.

Etkinlik: [ ]
Hedef kitle ve beklenen katılım: [ ]
Sunabileceklerimiz: [stant, sahne, logo...]
İhtiyacımız: [ikram, ödül, ulaşım...]""",
         output="Değer önerisi, paket tablosu, görünürlük planı ve SSS.",
         caution="Gerçekleşmemiş görüşmeleri veya geçmiş sponsorları varmış gibi yazmayın. Üniversitenin sponsorluk kurallarını kontrol edin."),
    dict(theme="D", title="Kişiselleştirilmiş ilk temas e-postası",
         problem="Herkese aynı şablon e-posta gidiyor; yanıt oranı çok düşük.",
         goal="Kurumun açık olarak paylaştığı bilgilere dayanan, kısa ve kişisel bir ilk e-posta yazmak.",
         prompt="""[Kurum adı]'na sponsorluk için ilk temas e-postası yaz.
- En fazla 150 kelime, konu satırı dahil
- Kurumun kamuya açık şu bilgisiyle bağ kur: [web sitesinden / haberden bir bilgi]
- Tek bir net istek: 20 dakikalık görüşme
- Ekte sponsorluk dosyası olduğunu belirt
- Ayrıca 1 hafta sonra gönderilecek kısa bir hatırlatma e-postası yaz

Kulüp ve etkinlik özeti: [ ]""",
         output="Konu satırı, ilk e-posta ve hatırlatma e-postası.",
         caution="Kurum hakkında yalnızca doğrulanmış, kamuya açık bilgi kullanın. Yapay zekânın \"bildiği\" şirket bilgisini kaynağından kontrol edin."),
    dict(theme="D", title="Konuşmacı daveti ve ağırlama planı",
         problem="Konuşmacılar son anda davet ediliyor; bilgi eksik gidiyor, etkinlik günü karışıklık oluyor.",
         goal="Davetten teşekküre kadar konuşmacı sürecini tek seferde planlamak.",
         prompt="""Etkinliğimiz için bir konuşmacı davet e-postası ve süreç planı hazırla.
1. Davet e-postası: etkinlik, kitle, beklenen konu, süre, format, tarih/saat, ulaşım bilgisi
2. Kabul sonrası gönderilecek bilgi notu (gün akışı, teknik ihtiyaç soruları)
3. Etkinlikten 1 gün önce hatırlatma mesajı
4. Etkinlik sonrası teşekkür e-postası
5. Bir ağırlama kontrol listesi (karşılama, su, sunum testi, fotoğraf izni)

Bilgiler: [etkinlik özeti, konuşmacının unvanı/alanı]""",
         output="Dört mesaj taslağı ve ağırlama kontrol listesi.",
         caution="Konuşmacının biyografisini yapay zekâya yazdırmayın; konuşmacıdan isteyin. Ücret ve masraf konusunu yönetimle netleştirin."),

    # ── E. Dijital dönüşüm ve verimlilik ──────────────────────────────────
    dict(theme="E", title="Etkinlik kayıt formu tasarımı",
         problem="Formlar ya gereksiz bilgi topluyor ya da etkinlik günü lazım olan bilgiyi sormuyor.",
         goal="Yalnızca gerekli bilgiyi toplayan, KVKK'ya uygun bir kayıt formu tasarlamak.",
         prompt="""[Etkinlik] için bir kayıt formu tasarla.
- Her soru için: soru metni | soru türü | zorunlu mu | neden gerekli
- En fazla 8 soru; gerekçesi olmayan soruyu çıkar
- Formun başına kısa bir aydınlatma metni taslağı (verinin neden toplandığı, ne kadar saklanacağı, kimle paylaşılmayacağı)
- Kayıt sonrası otomatik onay mesajı metni

Etkinlik bilgisi: [ ]""",
         output="Soru tablosu, aydınlatma metni taslağı ve onay mesajı.",
         caution="Aydınlatma metni hukuki bir taslaktır; üniversitenin KVKK birimine veya kulüp danışmanına onaylatın. Kimlik numarası gibi verileri toplamayın."),
    dict(theme="E", title="Anket yanıtlarını analiz etmek",
         problem="Yüzlerce açık uçlu yanıt okunmadan kalıyor.",
         goal="Geri bildirimleri temalara ayırıp öncelikli iyileştirmeleri çıkarmak.",
         prompt="""Aşağıda etkinlik anketimizin açık uçlu yanıtları var (kimlik bilgisi çıkarıldı).
1. Yanıtları en fazla 6 temaya ayır; her temada yanıt sayısı ve 1-2 temsilî alıntı ver.
2. Olumlu ve olumsuz temaları ayrı göster.
3. Bir sonraki etkinlik için öncelik sırasına göre 5 somut iyileştirme öner.
4. Sayıları yalnızca verideki yanıtlardan hesapla, tahmin yürütme.

Yanıtlar:
[yanıtları yapıştırın]""",
         output="Tema tablosu, alıntılar ve öncelikli iyileştirme listesi.",
         caution="Yapıştırmadan önce ad, e-posta, öğrenci numarası gibi bilgileri silin. Çıkan sayıları örnek birkaç yanıtla kendiniz kontrol edin."),
    dict(theme="E", title="Tekrar eden işi otomasyona çevirmek",
         problem="Her etkinlikte aynı adımlar elle yapılıyor: form, liste, hatırlatma, teşekkür.",
         goal="Tekrarlayan bir iş akışını adım adım tarif edip hangi adımların otomatikleşebileceğini görmek.",
         prompt="""Kulübümüzde her etkinlikte şu işleri elle yapıyoruz:
[adımları sırayla yazın]

1. Bu akışı tetikleyici → adımlar → çıktı biçiminde bir şemaya dök.
2. Her adım için: elle mi kalmalı, otomatikleşebilir mi, yapay zekâ destekli mi? Nedenini yaz.
3. Elimizdeki araçlarla ([Google Forms, Sheets, e-posta...]) kurulabilecek en basit otomasyonu adım adım anlat.
4. İnsan onayı gereken noktaları işaretle.""",
         output="İş akışı şeması, adım bazında otomasyon önerisi ve kurulum talimatı.",
         caution="Otomasyonu önce küçük bir test listesiyle deneyin. Kişisel veriyi kulübün resmî hesabı dışındaki araçlara aktarmayın."),

    # ── F. Etkinlik ve sosyal etki ────────────────────────────────────────
    dict(theme="F", title="Fikirden etkinlik planına",
         problem="Güzel bir fikir var ama nereden başlanacağı, ne zaman ne yapılacağı belirsiz.",
         goal="Fikri hedefleri, takvimi ve rolleri olan uygulanabilir bir plana dönüştürmek.",
         prompt="""Şu etkinlik fikrini uygulanabilir bir plana dönüştür:
[fikir]

Bilgiler: hedef kitle [ ], katılımcı sayısı [ ], bütçe [ ], tarih [ ], süre [ ]

Plan şunları içersin:
- Etkinliğin 3 ölçülebilir hedefi
- Geriye doğru hazırlık takvimi (haftalık)
- Roller ve sorumluluklar
- Bütçe kalemleri (tahmini olduğunu belirt)
- En büyük 5 risk ve önlemi
- Başarıyı nasıl ölçeceğimiz""",
         output="Hedefler, haftalık takvim, roller, bütçe taslağı, risk tablosu ve ölçüm planı.",
         caution="Bütçe rakamları tahmindir; gerçek teklif alın. Mekân ve tarihleri üniversitenin rezervasyon sistemiyle teyit edin."),
    dict(theme="F", title="Etkinlik günü akışı ve B planı",
         problem="Etkinlik günü herkes birbirine \"şimdi ne yapıyoruz?\" diye soruyor; aksilikte panik oluyor.",
         goal="Dakika dakika akış ve olası aksaklıklar için hazır B planları çıkarmak.",
         prompt="""[Etkinlik] için etkinlik günü akışı hazırla.
- Tablo: saat | ne oluyor | sorumlu rol | gereken malzeme
- Kurulumdan toplanmaya kadar
- 8 olası aksaklık (konuşmacı gecikir, projeksiyon çalışmaz, yağmur, kalabalık...) ve her biri için B planı
- Gönüllülere dağıtılacak tek sayfalık özet

Bilgiler: başlangıç-bitiş saati [ ], mekân [ ], program [ ], ekip rolleri [ ]""",
         output="Dakika dakika akış tablosu, B planları ve gönüllü özeti.",
         caution="Acil durum ve güvenlik konularında üniversitenin kendi prosedürünü esas alın; yapay zekâ önerisi bunun yerini tutmaz."),
    dict(theme="F", title="Dürüst bir etki raporu",
         problem="Etkinlik bitiyor, \"çok güzeldi\" deniyor ama etkisi hiçbir yere yazılmıyor.",
         goal="Ölçülen ve tahmin edilen sonuçları ayıran, paylaşılabilir bir etki raporu hazırlamak.",
         prompt="""Aşağıdaki verilerle etkinliğimiz için kısa bir etki raporu hazırla.
- Gösterge tablosu: gösterge | değer | durum (Ölçüldü / Tahmin / Ölçülmedi) | kaynak
- Öne çıkan 3 sonuç
- Katılımcı görüşlerinden 2-3 alıntı (verilenler arasından)
- Bir sonraki sefer için 3 iyileştirme
- Sponsorlara ve üniversiteye gönderilecek 1 paragraflık özet

Kural: Veride olmayan bir sonucu gerçekleşmiş gibi yazma; ölçülmediyse "Ölçülmedi" de.

Veriler:
[kayıt/katılım sayıları, anket sonuçları, çıktılar]""",
         output="Durum etiketli gösterge tablosu, öne çıkanlar, iyileştirmeler ve paydaş özeti.",
         caution="Tahminleri ölçüm gibi sunmayın. Alıntıları kimliği belli etmeyecek biçimde ve izinle kullanın."),
]

RULES = [
    ("Bağlam ver", "Kulübü, kitleyi, amacı ve kısıtları yazın. Belirsiz girdi, genel geçer çıktı üretir."),
    ("Biçimi söyle", "Tablo mu, madde mi, kaç kelime? Ne istediğinizi tarif edin."),
    ("Uydurmasını engelle", "\"Bilmediğin bilgi için [köşeli parantez] bırak\" demek, en etkili tek cümledir."),
    ("Kişisel veri koyma", "Telefon, e-posta, öğrenci numarası, sağlık bilgisi: hiçbiri sohbete girmez."),
    ("Son söz insanın", "Her çıktı bir taslaktır. Tarih, isim, rakam ve iddiaları yayından önce kontrol edin."),
]

assert len(CARDS) == 20


def build_md() -> str:
    out = ["# Öğrenci Kulüpleri İçin 20 Yapay Zekâ Taktik Kartı", "",
           "*Yapay Zekâ Çağında Öğrenci Kulüpleri: Daha Az Operasyon, Daha Fazla Etki* · İbn Haldun Üniversitesi · Aralık 2026", "",
           "Köşeli parantez içindeki yerleri kendi bilgilerinizle doldurun. Komutlar claude.ai için hazırlandı; ücretsiz bir Claude hesabıyla da kullanılabilir. Önce kulübünüzün bağlam dosyasını (kart 04) hazırlayıp her sohbetin başına ekleyin ya da bir Claude projesinin talimatlarına koyun.", "",
           "## Beş temel kural", ""]
    out += [f"{i}. **{t}.** {d}" for i, (t, d) in enumerate(RULES, 1)]
    current = None
    for n, c in enumerate(CARDS, 1):
        if c["theme"] != current:
            current = c["theme"]
            out += ["", f"## {THEMES[current]}", ""]
        out += [f"### {n:02d}. {c['title']}", "",
                f"**Problem:** {c['problem']}", "",
                f"**Kullanım amacı:** {c['goal']}", "",
                "**Kopyalanabilir prompt:**", "", "```text", c["prompt"], "```", "",
                f"**Beklenen çıktı:** {c['output']}", "",
                f"**Dikkat:** {c['caution']}", ""]
    out += ["---", "", "Kartlardaki örnekler sentetiktir. Yapay zekâ çıktıları taslaktır; yayınlamadan önce bir insan kontrol etmelidir.", ""]
    return "\n".join(out)


def e(s: str) -> str:
    return html.escape(s)


def build_html() -> str:
    cards = []
    for n, c in enumerate(CARDS, 1):
        cards.append(f"""
  <article class="card">
    <header>
      <span class="kicker">{n:02d} · {e(THEMES[c['theme']])}</span>
      <h2>{e(c['title'])}</h2>
    </header>
    <dl>
      <div><dt>Problem</dt><dd>{e(c['problem'])}</dd></div>
      <div><dt>Amaç</dt><dd>{e(c['goal'])}</dd></div>
    </dl>
    <div class="prompt">
      <div class="prompt-head"><span class="kicker">Kopyalanabilir prompt</span><button type="button" class="copy" data-n="{n}">Kopyala</button></div>
      <pre id="p{n}">{e(c['prompt'])}</pre>
    </div>
    <dl class="foot">
      <div><dt>Beklenen çıktı</dt><dd>{e(c['output'])}</dd></div>
      <div class="caution"><dt>Dikkat</dt><dd>{e(c['caution'])}</dd></div>
    </dl>
  </article>""")
    rules = "".join(f"<li><strong>{e(t)}.</strong> {e(d)}</li>" for t, d in RULES)
    themes = "".join(
        f"<li><span class=\"kicker\">{e(name)}</span><span>{', '.join(f'{i:02d}' for i, c in enumerate(CARDS, 1) if c['theme'] == k)}</span></li>"
        for k, name in THEMES.items())
    fonts = "".join(f'<link rel="stylesheet" href="../presentation/assets/fonts/{f}.css">' for f in [
        "eb-garamond/400", "eb-garamond/500", "eb-garamond/400-italic", "ibm-plex-sans/400",
        "ibm-plex-sans/500", "ibm-plex-sans/600", "ibm-plex-mono/400", "ibm-plex-mono/500"])
    return f"""<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Öğrenci Kulüpleri İçin 20 Yapay Zekâ Taktik Kartı · İbn Haldun Üniversitesi</title>
<link rel="icon" href="../presentation/assets/brand/mark-bordo.svg">
{fonts}
<style>
:root{{--bordo:#A10037;--lacivert:#00078E;--antrasit:#343D45;--silver:#8A8D8F;--paper:#FCFBF8;--stone:#E7E3DB;--soft:#F3F0EA;--ink:#22282E;--muted:#5E666E;--edge:#E2DED6;--warn:#B4532A}}
*{{box-sizing:border-box;margin:0;padding:0}}
body{{background:var(--paper);color:var(--ink);font:400 15px/1.55 "IBM Plex Sans",system-ui,sans-serif;-webkit-font-smoothing:antialiased}}
.kicker{{font:500 10.5px/1.3 "IBM Plex Mono",monospace;letter-spacing:.14em;text-transform:uppercase;color:var(--bordo)}}
h1,h2,h3{{font-family:"EB Garamond",Georgia,serif;font-weight:500;letter-spacing:-.01em}}
em{{font-style:italic;color:var(--bordo)}}
.wrap{{max-width:1180px;margin:0 auto;padding:56px 32px 80px}}
.cover{{background:var(--bordo);color:#fff;border-radius:8px;padding:56px 56px 48px;position:relative;overflow:hidden}}
.cover img.logo{{height:30px}}
.cover .kicker{{color:rgba(255,255,255,.75);display:block;margin-top:72px}}
.cover h1{{font-size:56px;line-height:1.05;margin-top:16px;max-width:780px}}
.cover h1 em{{color:#fff}}
.cover p{{margin-top:18px;font-size:17px;max-width:620px;color:rgba(255,255,255,.88)}}
.cover .mark{{position:absolute;right:-40px;bottom:-60px;width:340px;opacity:.08}}
.cover .meta{{margin-top:56px;padding-top:16px;border-top:1px solid rgba(255,255,255,.25);display:flex;justify-content:space-between;font:400 11px "IBM Plex Mono",monospace;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.7)}}
.intro{{display:grid;grid-template-columns:1.3fr 1fr;gap:28px;margin:28px 0 40px}}
.panel{{background:#fff;border:1px solid var(--edge);border-radius:8px;padding:28px 30px;box-shadow:0 1px 2px rgba(34,40,46,.04)}}
.panel h3{{font-size:26px;margin:8px 0 14px}}
.panel ol{{padding-left:20px;display:grid;gap:8px}}
.panel ul{{list-style:none;display:grid;gap:10px}}
.panel ul li{{display:flex;justify-content:space-between;gap:12px;border-bottom:1px solid var(--edge);padding-bottom:9px}}
.panel ul li span:last-child{{font:400 12px "IBM Plex Mono",monospace;color:var(--muted)}}
.panel p{{color:var(--muted);font-size:14px;margin-top:14px}}
.grid{{display:grid;grid-template-columns:1fr 1fr;gap:24px}}
.card{{background:#fff;border:1px solid var(--edge);border-radius:8px;padding:26px 28px;display:flex;flex-direction:column;gap:16px;box-shadow:0 1px 2px rgba(34,40,46,.04)}}
.card h2{{font-size:27px;line-height:1.15;margin-top:6px}}
dl{{display:grid;gap:10px}}
dt{{font:500 10px "IBM Plex Mono",monospace;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}}
dd{{font-size:14.5px}}
.prompt{{background:var(--soft);border:1px solid var(--edge);border-radius:6px;padding:14px 16px}}
.prompt-head{{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}}
pre{{font:400 12.5px/1.55 "IBM Plex Mono",monospace;white-space:pre-wrap;word-break:break-word;color:var(--ink)}}
.copy{{font:500 10px "IBM Plex Mono",monospace;letter-spacing:.12em;text-transform:uppercase;background:#fff;border:1px solid var(--edge);border-radius:3px;padding:5px 10px;color:var(--antrasit);cursor:pointer}}
.copy:hover{{border-color:var(--bordo);color:var(--bordo)}}
.foot{{margin-top:auto;padding-top:14px;border-top:1px solid var(--edge)}}
.caution dt{{color:var(--warn)}}
footer.page{{margin-top:48px;padding-top:16px;border-top:1px solid var(--silver);display:flex;justify-content:space-between;font:400 11px "IBM Plex Mono",monospace;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}}
@media (max-width:820px){{.grid,.intro{{grid-template-columns:1fr}}.cover{{padding:36px 28px}}.cover h1{{font-size:38px}}.wrap{{padding:20px 14px 60px}}}}
@page{{size:A4;margin:12mm}}
@media print{{
  body{{background:#fff;font-size:12px}}
  .wrap{{max-width:none;padding:0}}
  .copy{{display:none}}
  .cover{{break-after:page;min-height:260mm;display:flex;flex-direction:column;-webkit-print-color-adjust:exact;print-color-adjust:exact}}
  .cover .meta{{margin-top:auto}}
  .cover .kicker{{margin-top:auto}}
  .intro{{break-after:page;grid-template-columns:1fr;margin:0}}
  .grid{{grid-template-columns:1fr;gap:0}}
  .card{{box-shadow:none;break-inside:avoid;height:132mm;margin-bottom:4mm;padding:6mm 7mm;gap:2.6mm;overflow:hidden}}
  .card h2{{font-size:19px;margin-top:3px}}
  dd{{font-size:11px;line-height:1.45}}
  dl{{gap:2mm}}
  pre{{font-size:9.2px;line-height:1.4}}
  .prompt-head{{margin-bottom:4px}}
  .foot{{padding-top:2.5mm}}
  .prompt{{padding:3mm 4mm;-webkit-print-color-adjust:exact;print-color-adjust:exact}}
  footer.page{{display:none}}
}}
</style>
</head>
<body>
<main class="wrap">
  <section class="cover">
    <img class="logo" src="../presentation/assets/brand/logo-white.svg" alt="İbn Haldun Üniversitesi">
    <span class="kicker">Yapay Zekâ Çağında Öğrenci Kulüpleri</span>
    <h1>Öğrenci kulüpleri için 20 yapay zekâ <em>taktik</em> kartı</h1>
    <p>Altı temada, yarın kulübünüzde kullanabileceğiniz kopyalanabilir komutlar. Köşeli parantezleri kendi bilgilerinizle doldurun.</p>
    <img class="mark" src="../presentation/assets/brand/mark-white.svg" alt="">
    <div class="meta"><span>Daha az operasyon, daha fazla etki</span><span>Aralık 2026</span></div>
  </section>
  <section class="intro">
    <div class="panel">
      <span class="kicker">Başlamadan önce</span>
      <h3>Beş temel <em>kural</em></h3>
      <ol>{rules}</ol>
      <p>Komutlar claude.ai için hazırlandı; ücretsiz bir Claude hesabıyla da kullanılabilir. En iyi sonuç için önce kulübünüzün bağlam dosyasını (kart 04) hazırlayıp her sohbetin başına ekleyin ya da bir Claude projesinin talimatlarına koyun.</p>
    </div>
    <div class="panel">
      <span class="kicker">İçindekiler</span>
      <h3>Altı <em>tema</em></h3>
      <ul>{themes}</ul>
      <p>Kartlardaki örnekler sentetiktir. Yapay zekâ çıktıları taslaktır; yayınlamadan önce bir insan kontrol etmelidir.</p>
    </div>
  </section>
  <section class="grid">{''.join(cards)}
  </section>
  <footer class="page"><span>İbn Haldun Üniversitesi</span><span>Yapay Zekâ Çağında Öğrenci Kulüpleri · 2026</span></footer>
</main>
<script>
document.addEventListener('click', async ev => {{
  const b = ev.target.closest('.copy'); if (!b) return
  await navigator.clipboard.writeText(document.getElementById('p' + b.dataset.n).textContent)
  b.textContent = 'Kopyalandı'; setTimeout(() => (b.textContent = 'Kopyala'), 1600)
}})
</script>
</body>
</html>
"""


if __name__ == "__main__":
    OUT.mkdir(exist_ok=True)
    (OUT / "ai-tactic-cards.md").write_text(build_md(), encoding="utf-8")
    (OUT / "ai-tactic-cards.html").write_text(build_html(), encoding="utf-8")
    print("resources/ai-tactic-cards.md + .html")
