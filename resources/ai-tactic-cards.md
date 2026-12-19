# Öğrenci Kulüpleri İçin 20 Yapay Zekâ Taktik Kartı

*Yapay Zekâ Çağında Öğrenci Kulüpleri: Daha Az Operasyon, Daha Fazla Etki* · İbn Haldun Üniversitesi · Aralık 2026

Köşeli parantez içindeki yerleri kendi bilgilerinizle doldurun. Komutlar claude.ai için hazırlandı; ücretsiz bir Claude hesabıyla da kullanılabilir. Önce kulübünüzün bağlam dosyasını (kart 04) hazırlayıp her sohbetin başına ekleyin ya da bir Claude projesinin talimatlarına koyun.

## Beş temel kural

1. **Bağlam ver.** Kulübü, kitleyi, amacı ve kısıtları yazın. Belirsiz girdi, genel geçer çıktı üretir.
2. **Biçimi söyle.** Tablo mu, madde mi, kaç kelime? Ne istediğinizi tarif edin.
3. **Uydurmasını engelle.** "Bilmediğin bilgi için [köşeli parantez] bırak" demek, en etkili tek cümledir.
4. **Kişisel veri koyma.** Telefon, e-posta, öğrenci numarası, sağlık bilgisi: hiçbiri sohbete girmez.
5. **Son söz insanın.** Her çıktı bir taslaktır. Tarih, isim, rakam ve iddiaları yayından önce kontrol edin.

## Ekip ve Yönetişim

### 01. Toplantı notundan görev tablosuna

**Problem:** Toplantıda konuşulanlar karara dönüşmüyor; kimin neyi ne zamana kadar yapacağı unutuluyor.

**Kullanım amacı:** Dağınık notları dakikalar içinde takip edilebilir bir aksiyon listesine çevirmek.

**Kopyalanabilir prompt:**

```text
Aşağıda öğrenci kulübümüzün toplantı notları var. Bunları şu başlıklarla düzenle:
1. Üç cümlelik özet
2. Alınan kararlar (madde madde)
3. Görev tablosu: görev | sorumlu | son tarih | durum
4. Açık kalan konular ve riskler
5. Bir sonraki toplantının gündemi

Kurallar: Notta geçmeyen sorumlu veya tarih uydurma; bilinmiyorsa [belirlenecek] yaz. Tarihleri GG.AA biçiminde ver.

Notlar:
[toplantı notlarını buraya yapıştırın]
```

**Beklenen çıktı:** Özet, karar listesi, tablo hâlinde görevler, riskler ve gündem önerisi.

**Dikkat:** Notlara telefon numarası veya kişisel bilgi eklemeyin. Tabloyu paylaşmadan önce sorumlu kişilerin görevi kabul ettiğini teyit edin.

### 02. Yönetim devrinde kurumsal hafıza

**Problem:** Her yıl yönetim değişiyor; yeni ekip her şeyi sıfırdan öğreniyor.

**Kullanım amacı:** Giden ekibin bilgisini yeni ekibin okuyabileceği bir devir-teslim rehberine dönüştürmek.

**Kopyalanabilir prompt:**

```text
Öğrenci kulübümüzde yönetim değişiyor. Aşağıdaki bilgilerden yeni yönetim için bir devir-teslim rehberi hazırla.

Bölümler:
- Kulübün amacı ve yıllık takvimi (tekrar eden etkinlikler)
- Rol bazında sorumluluklar ve "ilk 30 gün" yapılacaklar
- Önemli iletişim noktaları (yalnızca birim/rol adı, kişisel bilgi yok)
- Geçen yıl işe yarayanlar / yaramayanlar
- Sık yapılan hatalar ve önerilen çözümler
- Erişimlerin devredilmesi gereken hesap ve araçların listesi (şifre YAZMA)

Bilgiler:
[geçen yılın notları, etkinlik listesi, ekip görüşleri]
```

**Beklenen çıktı:** Yeni yönetime verilebilecek, başlıklı ve kontrol listeli bir rehber.

**Dikkat:** Şifre, kişisel telefon ve e-posta asla bu metne girmez; erişimler kulübün resmî hesap yöneticisi üzerinden devredilir.

### 03. Toplantı öncesi gündem ve karar seçenekleri

**Problem:** Toplantılar uzuyor, konular dağılıyor, karar çıkmadan bitiyor.

**Kullanım amacı:** Her gündem maddesi için süre ve karar seçeneklerini önceden hazırlamak.

**Kopyalanabilir prompt:**

```text
45 dakikalık bir yönetim kurulu toplantısı için gündem hazırla. Gündem maddeleri aşağıda.

Her madde için:
- Ayrılacak süre
- Toplantıdan çıkması gereken karar (tek cümle)
- 2-3 karar seçeneği ve her birinin artı/eksi yanı
- Karar için gereken bilgi (eksikse kimden alınacağı, rol olarak)

Son 5 dakikayı görev dağıtımına ayır.

Gündem maddeleri:
[maddeler]
```

**Beklenen çıktı:** Zaman kutulu gündem ve her madde için karar seçenekleri.

**Dikkat:** Seçenekler bir öneridir; kararı yapay zekâ değil yönetim kurulu verir. Toplantıda bunu açıkça söyleyin.

### 04. Kulübün bağlam dosyası

**Problem:** Yapay zekâya her seferinde kulübü, kitleyi ve kuralları yeniden anlatmak gerekiyor; çıktılar tutarsız.

**Kullanım amacı:** Bir kez yazılan ve her sohbete eklenen kısa bir "kulüp tanıtım dosyası" oluşturmak.

**Kopyalanabilir prompt:**

```text
Öğrenci kulübümüz için yapay zekâ asistanlarına verilecek bir bağlam dosyası yaz. En fazla 1 sayfa olsun.

İçersin:
- Kulübün adı, amacı, hedef kitlesi
- İletişim tonumuz (3 sıfat + 2 örnek cümle)
- Kullandığımız ve kullanmadığımız ifadeler
- Görsel kurallar (renkler, logo kullanımı)
- Asla yapılmaması gerekenler (ör. kişisel veri, doğrulanmamış iddia)
- Standart bilgiler: sosyal medya hesabı adı, resmî imza satırı

Kulüp hakkında bildiklerim:
[serbestçe yazın]
```

**Beklenen çıktı:** Her yeni sohbetin başına yapıştırılabilecek tek sayfalık bağlam metni.

**Dikkat:** Bu dosya kalıcıdır; içine kişisel veri, şifre veya iç yazışma koymayın. Dönem başında güncelleyin.


## Üye ve Gönüllü Yönetimi

### 05. Gönüllüleri yetkinliğe göre eşleştirme

**Problem:** Görevler hep aynı kişilere düşüyor; yeni gönüllüler ne yapacağını bilmiyor.

**Kullanım amacı:** Görevleri beceri ve müsaitliğe göre adil dağıtmak.

**Kopyalanabilir prompt:**

```text
Aşağıda gönüllülerimizin becerileri ve müsaitlikleri ile yapılacak görevler var.

1. Her göreve bir sorumlu ve bir yedek öner, nedenini bir cümleyle yaz.
2. Kimseye 2'den fazla ana görev verme; yükü dengele.
3. Deneyimsiz gönüllüleri deneyimli biriyle eşleştir.
4. Sonunda sorumluluk matrisini (RACI) tablo olarak ver.

Gönüllüler (yalnızca ad + beceri + müsaitlik):
[liste]

Görevler:
[liste]
```

**Beklenen çıktı:** Gerekçeli görev dağılımı ve RACI tablosu.

**Dikkat:** Kişiler hakkında performans veya karakter yorumu istemeyin. Öneriyi gönüllülerle konuşarak kesinleştirin.

### 06. Yeni üye karşılama rehberi

**Problem:** Kayıt olan üyelerin çoğu ilk ay içinde kopuyor.

**Kullanım amacı:** Yeni üyelerin ilk haftalarını planlayan sıcak ve net bir karşılama paketi hazırlamak.

**Kopyalanabilir prompt:**

```text
Kulübümüze yeni katılan üyeler için bir karşılama paketi hazırla:
- Hoş geldin mesajı (WhatsApp için, en fazla 80 kelime)
- İlk 4 haftanın planı: her hafta bir küçük ve somut katılım adımı
- "Kulüpte neler yapabilirim?" bölümü: ekipler ve her birinde ilk görev örneği
- Sık sorulan 6 soru ve cevabı
- 2. haftada gönderilecek kısa bir "nasıl gidiyor?" mesajı

Kulüp bilgisi: [kulüp bağlam dosyanız]
```

**Beklenen çıktı:** Mesajlar, 4 haftalık plan, SSS ve takip mesajı.

**Dikkat:** SSS cevaplarındaki tarih ve kuralları yönetimle kontrol edin; yapay zekâ bilmediği kuralı "tahmin" edebilir.

### 07. Teşekkür ve geri bildirim döngüsü

**Problem:** Gönüllüler emeklerinin görülmediğini hissediyor; kimse neyin iyi gittiğini sormuyor.

**Kullanım amacı:** Etkinlik sonrası kişiye özel teşekkür ve kısa geri bildirim formu hazırlamak.

**Kopyalanabilir prompt:**

```text
Etkinliğimiz bitti. Aşağıdaki görev listesine göre:
1. Her gönüllüye yaptığı işe özel 2-3 cümlelik teşekkür mesajı yaz (abartısız, samimi).
2. Gönüllülere 5 soruluk anonim bir geri bildirim formu öner (3 çoktan seçmeli, 2 açık uçlu).
3. Ekibe gönderilecek kısa bir "birlikte başardıklarımız" özeti yaz.

Gönüllü – görev listesi:
[ad – görev]

Etkinlik sonuçları (yalnızca ölçülenler):
[sayılar]
```

**Beklenen çıktı:** Kişiselleştirilmiş teşekkür mesajları, anket soruları ve ekip özeti.

**Dikkat:** Mesajları göndermeden önce okuyun ve gerekirse kendi cümlenizle düzeltin; şablon hissi samimiyeti öldürür.


## İletişim ve Sosyal Medya

### 08. Tek bilgiden tüm kanallara

**Problem:** Aynı etkinlik bilgisi Instagram, WhatsApp, e-posta ve LinkedIn için tek tek yeniden yazılıyor.

**Kullanım amacı:** Tek bir etkinlik özetinden bütün kanal metinlerini tutarlı biçimde üretmek.

**Kopyalanabilir prompt:**

```text
Aşağıdaki etkinlik için şu içerikleri hazırla:
- Instagram gönderisi (en fazla 3 emoji, 5 hashtag)
- 3 karelik Instagram hikâyesi (her kare en fazla 15 kelime)
- WhatsApp duyurusu (kısa, en fazla 3 emoji)
- E-posta daveti: konu satırı + metin (emoji yok)
- LinkedIn paylaşımı (kurumsal, emoji yok)
- Yayınlamadan önce kontrol edilmesi gerekenler listesi

Bilmediğin bilgi için [köşeli parantez] bırak; saat, ücret veya konuşmacı uydurma.

Etkinlik adı: [ ] · Tarih ve saat: [ ] · Yer: [ ]
Açıklama: [ ]
Hedef kitle: [ ] · Ton: [Samimi / Kurumsal / Heyecanlı / Akademik]
```

**Beklenen çıktı:** Altı kanal içeriği ve kontrol listesi.

**Dikkat:** Köşeli parantezlerin hepsi dolmadan yayınlamayın. Tarih, yer ve kayıt bağlantısını mutlaka elle kontrol edin.

### 09. Aylık içerik takvimi

**Problem:** Sosyal medya hep son dakikada, yalnızca etkinlik duyurusu için kullanılıyor.

**Kullanım amacı:** Etkinlikler arasını da dolduran dengeli bir aylık paylaşım planı hazırlamak.

**Kopyalanabilir prompt:**

```text
Kulübümüzün [ay] ayı için Instagram içerik takvimi hazırla.
- Haftada 3 paylaşım; tablo: tarih | içerik türü | konu | kısa metin taslağı | sorumlu rol
- Türleri dengele: duyuru, ekipten bir yüz, bilgi kartı, etkinlik sonrası, etkileşim sorusu
- Ayın önemli tarihleri: [sınavlar, tatiller, etkinlikler]
- Sınav haftalarında yükü azalt

Kulüp bağlamı: [bağlam dosyanız]
```

**Beklenen çıktı:** Tablo hâlinde 12-13 paylaşımlık takvim ve metin taslakları.

**Dikkat:** Ekipten kişilerin fotoğraf veya bilgisini paylaşmadan önce izinlerini alın.

### 10. Metni kulübün sesine çevirmek

**Problem:** Yapay zekâ metinleri herkesinkine benziyor; "yapay zekâ yazmış" hissi veriyor.

**Kullanım amacı:** Mevcut bir taslağı kulübün kendi tonuna ve örneklerine göre yeniden yazdırmak.

**Kopyalanabilir prompt:**

```text
Aşağıda kulübümüzün daha önce beğenilen 3 paylaşımı ve yeni bir taslak var.
1. Önce örneklerin ortak özelliklerini 5 madde ile çıkar (cümle uzunluğu, hitap, kelime seçimi, emoji kullanımı).
2. Sonra taslağı bu özelliklere göre yeniden yaz.
3. Değiştirdiğin 3 önemli noktayı ve nedenini kısaca açıkla.

Örnekler:
[1] ...
[2] ...
[3] ...

Taslak:
[metin]
```

**Beklenen çıktı:** Ton analizi, yeniden yazılmış metin ve değişiklik gerekçeleri.

**Dikkat:** Örnek olarak başka kulüplerin veya kişilerin metinlerini kopyalamayın; kendi içeriklerinizi kullanın.

### 11. 30 saniyelik video senaryosu

**Problem:** Reels/TikTok çekmek isteniyor ama ne çekileceği belirsiz; çekim günü dağınık geçiyor.

**Kullanım amacı:** Telefonla çekilebilecek, sahne sahne bir video senaryosu ve çekim listesi hazırlamak.

**Kopyalanabilir prompt:**

```text
[Etkinlik/kulüp] için 30 saniyelik dikey video senaryosu yaz.
Tablo: süre aralığı | görüntü | ekrandaki yazı | söylenecek metin
- İlk 3 saniye dikkat çeksin
- 4-6 sahne, telefonla ve 2 kişiyle çekilebilir olsun
- Son sahne tek bir çağrı içersin (kayıt, takip vb.)
Ayrıca çekim günü için malzeme ve çekim sırası listesi ver.

Bilgiler: [etkinlik özeti, hedef kitle]
```

**Beklenen çıktı:** Sahne tablosu ve çekim listesi.

**Dikkat:** Videoda görünen herkesin iznini alın; telifli müzik yerine platformun lisanslı ses kitaplığını kullanın.


## Paydaş İlişkileri ve Kaynak Geliştirme

### 12. Sponsorluk değer önerisi ve paketleri

**Problem:** Sponsora "bize destek olur musunuz?" diye gidiliyor; karşılığında ne verileceği belirsiz.

**Kullanım amacı:** Sponsorun kazancını netleştiren bir değer önerisi ve kademeli paketler hazırlamak.

**Kopyalanabilir prompt:**

```text
Aşağıdaki etkinlik için sponsorluk dosyası taslağı hazırla:
1. Sponsorun bakış açısından 3 cümlelik değer önerisi
2. 3 kademeli paket (ör. Ana / Destekçi / Dost): her birinde sunulanlar ve beklenen destek türü
3. Ölçülebilir görünürlük: hangi kanalda kaç kez, hangi kitleye
4. Sponsorun sorabileceği 5 soru ve cevabı

Bilinmeyen rakamları [ ] ile bırak; katılımcı sayısını abartma.

Etkinlik: [ ]
Hedef kitle ve beklenen katılım: [ ]
Sunabileceklerimiz: [stant, sahne, logo...]
İhtiyacımız: [ikram, ödül, ulaşım...]
```

**Beklenen çıktı:** Değer önerisi, paket tablosu, görünürlük planı ve SSS.

**Dikkat:** Gerçekleşmemiş görüşmeleri veya geçmiş sponsorları varmış gibi yazmayın. Üniversitenin sponsorluk kurallarını kontrol edin.

### 13. Kişiselleştirilmiş ilk temas e-postası

**Problem:** Herkese aynı şablon e-posta gidiyor; yanıt oranı çok düşük.

**Kullanım amacı:** Kurumun açık olarak paylaştığı bilgilere dayanan, kısa ve kişisel bir ilk e-posta yazmak.

**Kopyalanabilir prompt:**

```text
[Kurum adı]'na sponsorluk için ilk temas e-postası yaz.
- En fazla 150 kelime, konu satırı dahil
- Kurumun kamuya açık şu bilgisiyle bağ kur: [web sitesinden / haberden bir bilgi]
- Tek bir net istek: 20 dakikalık görüşme
- Ekte sponsorluk dosyası olduğunu belirt
- Ayrıca 1 hafta sonra gönderilecek kısa bir hatırlatma e-postası yaz

Kulüp ve etkinlik özeti: [ ]
```

**Beklenen çıktı:** Konu satırı, ilk e-posta ve hatırlatma e-postası.

**Dikkat:** Kurum hakkında yalnızca doğrulanmış, kamuya açık bilgi kullanın. Yapay zekânın "bildiği" şirket bilgisini kaynağından kontrol edin.

### 14. Konuşmacı daveti ve ağırlama planı

**Problem:** Konuşmacılar son anda davet ediliyor; bilgi eksik gidiyor, etkinlik günü karışıklık oluyor.

**Kullanım amacı:** Davetten teşekküre kadar konuşmacı sürecini tek seferde planlamak.

**Kopyalanabilir prompt:**

```text
Etkinliğimiz için bir konuşmacı davet e-postası ve süreç planı hazırla.
1. Davet e-postası: etkinlik, kitle, beklenen konu, süre, format, tarih/saat, ulaşım bilgisi
2. Kabul sonrası gönderilecek bilgi notu (gün akışı, teknik ihtiyaç soruları)
3. Etkinlikten 1 gün önce hatırlatma mesajı
4. Etkinlik sonrası teşekkür e-postası
5. Bir ağırlama kontrol listesi (karşılama, su, sunum testi, fotoğraf izni)

Bilgiler: [etkinlik özeti, konuşmacının unvanı/alanı]
```

**Beklenen çıktı:** Dört mesaj taslağı ve ağırlama kontrol listesi.

**Dikkat:** Konuşmacının biyografisini yapay zekâya yazdırmayın; konuşmacıdan isteyin. Ücret ve masraf konusunu yönetimle netleştirin.


## Dijital Dönüşüm ve Verimlilik

### 15. Etkinlik kayıt formu tasarımı

**Problem:** Formlar ya gereksiz bilgi topluyor ya da etkinlik günü lazım olan bilgiyi sormuyor.

**Kullanım amacı:** Yalnızca gerekli bilgiyi toplayan, KVKK'ya uygun bir kayıt formu tasarlamak.

**Kopyalanabilir prompt:**

```text
[Etkinlik] için bir kayıt formu tasarla.
- Her soru için: soru metni | soru türü | zorunlu mu | neden gerekli
- En fazla 8 soru; gerekçesi olmayan soruyu çıkar
- Formun başına kısa bir aydınlatma metni taslağı (verinin neden toplandığı, ne kadar saklanacağı, kimle paylaşılmayacağı)
- Kayıt sonrası otomatik onay mesajı metni

Etkinlik bilgisi: [ ]
```

**Beklenen çıktı:** Soru tablosu, aydınlatma metni taslağı ve onay mesajı.

**Dikkat:** Aydınlatma metni hukuki bir taslaktır; üniversitenin KVKK birimine veya kulüp danışmanına onaylatın. Kimlik numarası gibi verileri toplamayın.

### 16. Anket yanıtlarını analiz etmek

**Problem:** Yüzlerce açık uçlu yanıt okunmadan kalıyor.

**Kullanım amacı:** Geri bildirimleri temalara ayırıp öncelikli iyileştirmeleri çıkarmak.

**Kopyalanabilir prompt:**

```text
Aşağıda etkinlik anketimizin açık uçlu yanıtları var (kimlik bilgisi çıkarıldı).
1. Yanıtları en fazla 6 temaya ayır; her temada yanıt sayısı ve 1-2 temsilî alıntı ver.
2. Olumlu ve olumsuz temaları ayrı göster.
3. Bir sonraki etkinlik için öncelik sırasına göre 5 somut iyileştirme öner.
4. Sayıları yalnızca verideki yanıtlardan hesapla, tahmin yürütme.

Yanıtlar:
[yanıtları yapıştırın]
```

**Beklenen çıktı:** Tema tablosu, alıntılar ve öncelikli iyileştirme listesi.

**Dikkat:** Yapıştırmadan önce ad, e-posta, öğrenci numarası gibi bilgileri silin. Çıkan sayıları örnek birkaç yanıtla kendiniz kontrol edin.

### 17. Tekrar eden işi otomasyona çevirmek

**Problem:** Her etkinlikte aynı adımlar elle yapılıyor: form, liste, hatırlatma, teşekkür.

**Kullanım amacı:** Tekrarlayan bir iş akışını adım adım tarif edip hangi adımların otomatikleşebileceğini görmek.

**Kopyalanabilir prompt:**

```text
Kulübümüzde her etkinlikte şu işleri elle yapıyoruz:
[adımları sırayla yazın]

1. Bu akışı tetikleyici → adımlar → çıktı biçiminde bir şemaya dök.
2. Her adım için: elle mi kalmalı, otomatikleşebilir mi, yapay zekâ destekli mi? Nedenini yaz.
3. Elimizdeki araçlarla ([Google Forms, Sheets, e-posta...]) kurulabilecek en basit otomasyonu adım adım anlat.
4. İnsan onayı gereken noktaları işaretle.
```

**Beklenen çıktı:** İş akışı şeması, adım bazında otomasyon önerisi ve kurulum talimatı.

**Dikkat:** Otomasyonu önce küçük bir test listesiyle deneyin. Kişisel veriyi kulübün resmî hesabı dışındaki araçlara aktarmayın.


## Etkinlik ve Sosyal Etki

### 18. Fikirden etkinlik planına

**Problem:** Güzel bir fikir var ama nereden başlanacağı, ne zaman ne yapılacağı belirsiz.

**Kullanım amacı:** Fikri hedefleri, takvimi ve rolleri olan uygulanabilir bir plana dönüştürmek.

**Kopyalanabilir prompt:**

```text
Şu etkinlik fikrini uygulanabilir bir plana dönüştür:
[fikir]

Bilgiler: hedef kitle [ ], katılımcı sayısı [ ], bütçe [ ], tarih [ ], süre [ ]

Plan şunları içersin:
- Etkinliğin 3 ölçülebilir hedefi
- Geriye doğru hazırlık takvimi (haftalık)
- Roller ve sorumluluklar
- Bütçe kalemleri (tahmini olduğunu belirt)
- En büyük 5 risk ve önlemi
- Başarıyı nasıl ölçeceğimiz
```

**Beklenen çıktı:** Hedefler, haftalık takvim, roller, bütçe taslağı, risk tablosu ve ölçüm planı.

**Dikkat:** Bütçe rakamları tahmindir; gerçek teklif alın. Mekân ve tarihleri üniversitenin rezervasyon sistemiyle teyit edin.

### 19. Etkinlik günü akışı ve B planı

**Problem:** Etkinlik günü herkes birbirine "şimdi ne yapıyoruz?" diye soruyor; aksilikte panik oluyor.

**Kullanım amacı:** Dakika dakika akış ve olası aksaklıklar için hazır B planları çıkarmak.

**Kopyalanabilir prompt:**

```text
[Etkinlik] için etkinlik günü akışı hazırla.
- Tablo: saat | ne oluyor | sorumlu rol | gereken malzeme
- Kurulumdan toplanmaya kadar
- 8 olası aksaklık (konuşmacı gecikir, projeksiyon çalışmaz, yağmur, kalabalık...) ve her biri için B planı
- Gönüllülere dağıtılacak tek sayfalık özet

Bilgiler: başlangıç-bitiş saati [ ], mekân [ ], program [ ], ekip rolleri [ ]
```

**Beklenen çıktı:** Dakika dakika akış tablosu, B planları ve gönüllü özeti.

**Dikkat:** Acil durum ve güvenlik konularında üniversitenin kendi prosedürünü esas alın; yapay zekâ önerisi bunun yerini tutmaz.

### 20. Dürüst bir etki raporu

**Problem:** Etkinlik bitiyor, "çok güzeldi" deniyor ama etkisi hiçbir yere yazılmıyor.

**Kullanım amacı:** Ölçülen ve tahmin edilen sonuçları ayıran, paylaşılabilir bir etki raporu hazırlamak.

**Kopyalanabilir prompt:**

```text
Aşağıdaki verilerle etkinliğimiz için kısa bir etki raporu hazırla.
- Gösterge tablosu: gösterge | değer | durum (Ölçüldü / Tahmin / Ölçülmedi) | kaynak
- Öne çıkan 3 sonuç
- Katılımcı görüşlerinden 2-3 alıntı (verilenler arasından)
- Bir sonraki sefer için 3 iyileştirme
- Sponsorlara ve üniversiteye gönderilecek 1 paragraflık özet

Kural: Veride olmayan bir sonucu gerçekleşmiş gibi yazma; ölçülmediyse "Ölçülmedi" de.

Veriler:
[kayıt/katılım sayıları, anket sonuçları, çıktılar]
```

**Beklenen çıktı:** Durum etiketli gösterge tablosu, öne çıkanlar, iyileştirmeler ve paydaş özeti.

**Dikkat:** Tahminleri ölçüm gibi sunmayın. Alıntıları kimliği belli etmeyecek biçimde ve izinle kullanın.

---

Kartlardaki örnekler sentetiktir. Yapay zekâ çıktıları taslaktır; yayınlamadan önce bir insan kontrol etmelidir.
