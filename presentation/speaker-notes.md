# Konuşmacı Notları — Yapay Zekâ Çağında Öğrenci Kulüpleri

DijiKulüp · İbn Haldun Üniversitesi · 20 Aralık 2026, 12.00–13.00 · Medya ve Etkinlik Merkezi

Slayt 1–12 sunumun başında, 13–14 canlı uygulamadan sonra gösterilir. Akış: documentation/LIVE-CODING-PLAN.md

Kısayollar: ← → / boşluk gezinme · N notlar · F tam ekran · P sunucu penceresi (zamanlayıcı + sonraki slayt)

## 1. Yapay Zekâ Çağında Öğrenci Kulüpleri  ·  0:20

Merhaba, hoş geldiniz. (Unvan satırını göster:) "Eskiden yazılım mühendisiydim, sonra mimar oldum. Yapay zekâyla şimdi ne olduğumu ben de bilmiyorum; unvanım hâlâ güncelleniyor. Bilmediğim bir şeyi de uydurmadım: köşeli parantez bıraktım. Bunu birazdan yapay zekâya da öğreteceğiz."

Bugün size yapay zekâ araçlarını tek tek tanıtmayacağım.

Bunun yerine bir öğrenci kulübünün çalışma biçiminin yapay zekâ ile nasıl değişebileceğini konuşacağız, sonra da birlikte küçük bir ürün geliştireceğiz.

Öncesinde: Terminalde Claude Code açık; dashboard komutunu (01-dashboard) yapıştır, Enter'a bas, sonra bu slayta dön.

## 2. Konuşmaya başlamadan önce bir yapay zekâ ajanına bir görev verdim.  ·  0:30

Az önce gördüğünüz şey bir sohbet değildi. Yapay zekâya bir iş tanımı verdim ve o şu an kendi başına çalışıyor.

Bu konuşmanın ana fikri de bu: yapay zekâ artık sadece soru sorduğumuz bir araç değil, iş yaptırdığımız bir çalışma arkadaşı.

## 3. Araç kullanmak, süreci dönüştürmek değildir.  ·  1:00

Çoğumuz yapay zekâyı bir araç gibi kullanıyoruz: bir metin yazdırıyoruz, kopyalıyoruz, yapıştırıyoruz. Bu güzel, zaman kazandırıyor.

Ama asıl fark, yapay zekâyı bir işin akışına yerleştirdiğimizde ortaya çıkıyor. Toplantıdan çıkan karar kendiliğinden göreve, görev de duyuruya dönüşüyorsa artık sadece hız kazanmıyoruz; çalışma biçimimiz değişiyor.

Bugünün sonunda sağdaki kutuyu canlı olarak göreceksiniz.

## 4. Yapay zekâ çağında değerimiz, ne yaptığımızdan çok neye karar verdiğimizde.  ·  0:45

Peki bu durumda biz ne yapıyoruz? Üç şey: problemi doğru tanımlıyoruz, yapay zekâya doğru bağlamı veriyoruz ve sonucu denetliyoruz.

Bu üçü de yazılım bilgisi gerektirmiyor. Bir kulüp yöneticisinin zaten her gün yaptığı şeyler.

## 5. Tanıdık geldi mi?  ·  1:15

Bir kulüpte görev aldıysanız bunların çoğunu yaşamışsınızdır. Salona sor: "Hangisi sizin kulübünüzde en çok yaşanıyor?" (2-3 cevap al.)

Dikkat ederseniz bunların hiçbiri "fikir eksikliği" değil. Hepsi operasyon: bilgi taşıma, yeniden yazma, hatırlama, takip etme.

En sonuncusu en kritik olanı: kurumsal hafıza. Yönetim değişince kulüp her yıl sıfırdan başlıyor.

## 6. Bir etkinlik için kaç farklı belge, duyuru ve iletişim hazırlıyorsunuz?  ·  1:00

Salona soru: "Bir öğrenci kulübünün etkinlik düzenlemek için yaptığı işleri düşünün. Bir etkinlik için kaç farklı belge, duyuru ve iletişim çalışması yapmanız gerekiyor?" (Birkaç tahmin al.)

Bizim saydığımız 21. Ama asıl önemli olan sayı değil: Instagram gönderisi, WhatsApp duyurusu, e-posta daveti... hepsi aynı bilgiden çıkıyor. Tarih, yer, konu, kitle.

İşte yapay zekânın en hızlı değer yarattığı yer burası. Birazdan tam olarak bunu birlikte kodlayacağız.

## 7. Her tema için bir çalışma arkadaşı.  ·  1:30

Bugünkü etkinliğin altı çalışma teması var; her biri için yapay zekânın somut bir karşılığı var.

Hepsini tek tek anlatmayacağım; her birinin hazır prompt'larını sonunda vereceğim 20 taktik kartında bulacaksınız.

Bordo olan kutu bugün canlı kodlayacağımız modül: İletişim. Diğerleri de uygulamanın içinde hazır, sonda kısaca göstereceğim.

Kartlardaki her şeyi Claude ile, ücretsiz bir hesapla bile yapabilirsiniz. Alttaki numaralar taktik kartlarını gösteriyor; sonda QR ile vereceğim.

## 8. Aynı iş, dört olgunluk seviyesi.  ·  1:30

Bu kavramları teknik ders gibi değil, tek bir iş üzerinden anlatayım: zirvenin duyurusu.

Prompt: iyi bir istek yazmak. Herkesin başladığı yer. Bağlam: kulübü her seferinde yeniden anlatmamak; bir kez yazıyoruz, yapay zekâ hep biliyor. Birazdan bunun gerçek bir dosyasını göstereceğim.

İş akışı: adımları birbirine bağlamak. Ajan: hedefi veriyoruz, yolu o buluyor. Arka planda çalışan ajan bu.

Merdivenin her basamağında insanın rolü azalmıyor; değişiyor.

## 9. Son söz insanın.  ·  0:45

Human in the loop, yani döngüde insan: yapay zekâ önerir ve hazırlar; insan karar verir ve onaylar.

Yapay zekâ destekli karar da bu demek: yapay zekâ seçenekleri ve gerekçeleri ortaya koyar, ama finaller haftasının ne zaman olduğunu, hocanın hangi gün müsait olduğunu bilen sizsiniz.

Birazdan göreceğiniz uygulamada her çıktının üstünde "Bu bir taslaktır" yazıyor. Bilerek.

## 10. Hız kazanırken güveni kaybetmemek.  ·  1:15

Hızlanmanın bir bedeli olmamalı. Sekiz kural; en önemlileri ilk ikisi: üyelerinizin kişisel verisi size emanet. Bir gönüllü listesini telefon numaralarıyla birlikte bir yapay zekâ aracına yapıştırmayın.

Halüsinasyon: yapay zekâ emin görünerek yanlış söyleyebilir. Bugün göreceğiniz uygulama, bilmediği konuşmacı adını uydurmak yerine köşeli parantez koyacak şekilde ayarlandı.

Ve API anahtarı: sahnede de göreceksiniz, kodun içinde değil, sadece sunucuda duruyor.

## 11. Yapay zekâya bir şey yazdırmak başka, yapay zekâyı bir iş sürecinin parçası hâli  ·  0:30

Bugün aklınızda tek bir cümle kalacaksa bu olsun. (Kısa bir duraklama.)

## 12. Şimdi bir kulübün gerçek problemlerini çözen küçük bir dijital çalışma arkadaşını birlikte geliştirelim.  ·  0:30

Bu cümleyi söyle, sonra tarayıcıya geç: localhost:5173. Önce ajanın yaptığı dashboard'u göster.

Ajan bitmediyse: "Hâlâ çalışıyor, bakın ne yapıyor" de ve terminali göster. Bozulduysa: git checkout -f stage-1.

## 13. Uygulama yazmadan, Claude ile.  ·  6:00

Bu slaytı göster, sonra tarayıcıda claude.ai'ye geç (giriş önceden yapılmış olsun).

1) Kart 04'ün doldurulmuş hâlini (LIVE-CODING-COMMANDS.md → "Claude'da yarın") yapıştır: "Kulübümüzü bir kez tanıttım."

2) Aynı sohbette Kart 01'i ve toplantı notunu yapıştır. Sonucu uygulamadakiyle karşılaştır: "Uygulama bunu otomatikleştiriyor; ama siz yarın bunu tek başınıza yapabilirsiniz."

3) Çıktıda [belirlenecek] yazan yerleri göster: "Bilmediğini uydurmadı. Bunu ona biz söyledik. Kapaktaki unvanımı hatırlayın: ben de aynısını yapmıştım."

Salondan bilgisayarı olanlar QR ile kartları açıp kendi kulüplerinin bir notuyla denesin (ücretsiz Claude hesabı yeterli).

## 14. Yapay zekâyı kullanmak için yazılımcı olmanız gerekmiyor. Bir problemi doğru tan  ·  2:00

"Artık sadece yapay zekâya soru sormuyoruz. Bir iş sürecini yapay zekâ ile yeniden tasarlıyoruz."

Kapanış cümlesini oku. QR kodu göster: 20 taktik kartı, altı temada, hepsi kopyalanabilir prompt'larla.

Soru-cevaba geç.
