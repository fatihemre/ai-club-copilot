# Canlı Kodlama Konuşma Metni

Sunum bölümünün metni `presentation/speaker-notes.md`'de. Bu dosya **perde açılışından kapanışa** kadar ne söyleneceğini anlatır. Kelimesi kelimesine okunmaz, akış ve vurgular içindir. Komutlar: [LIVE-CODING-COMMANDS.md](LIVE-CODING-COMMANDS.md).

---

## Perde açılışı (13–17. dk)

**Ekran:** Terminal (Claude Code'un özeti) → uygulama.

> "Konuşmanın başında bir görev vermiştim. Bakalım ne yapmış."

- Terminaldeki özeti yüksek sesle oku: hangi dosyayı değiştirdi, typecheck geçti mi.
- Tarayıcıda dashboard'u yenile. Kartları tek tek göster: selam, etkinliğe kalan gün, altı asistan, senaryolar.
- Bir senaryoya tıkla → modül örnek veriyle dolu açılıyor. "Bunu ben yazmadım; ne istediğimi anlattım."

**Neden tutarlı çalıştı?** `CLAUDE.md`'yi editörde aç.

> "Ajana sadece bir cümle vermedim. Bu projenin nasıl çalıştığını, renklerimizi, neyi asla yapmaması gerektiğini bu dosyaya bir kez yazdım. Buna **bağlam mühendisliği** diyoruz. Kulübünüz için de aynısı geçerli: kulübün tonu, kitlesi, kuralları bir kez yazılır; her seferinde yeniden anlatılmaz."

Vurgula: "`.env` dosyasını asla okuma" satırı. "Güvenlik kuralı da bağlamın parçası."

---

## İletişim Asistanı (17–28. dk)

> "Şimdi birlikte yeni bir asistan ekleyelim. Slayt 6'daki soruyu hatırlayın: bir etkinlik için 21 farklı metin. Bunların yarısı aynı bilginin farklı kanallara yazılması."

`02` komutunu yapıştır. Komutu okurken iki şeye dikkat çek:
- "Referans modülü izle" → yeni bir şey icat etme, var olan kalıbı kullan.
- "Kontrol listesi" → yapay zekâ kendi çıktısının neresinin kontrol edilmesi gerektiğini de söylüyor.

**Ajan çalışırken (~1,5–2 dk) anlat:**

1. **Şema** (`schemas.ts`, iletişim bölümü açılınca): "Yapay zekâdan serbest metin değil, şu kutuları doldurmasını istiyoruz: Instagram, WhatsApp, e-posta... Bu yüzden çıktı her zaman aynı düzende geliyor ve uygulama onu kartlara koyabiliyor."
2. **System prompt** (`server/modules/communication.ts`): "Burası asistanın iş tanımı. Bilmediği bir şeyi uydurmasın diye 'köşeli parantez bırak' diyoruz: [kayıt linki], [saat]."
3. **Anahtar nerede?** "Anahtar tarayıcıya hiç gitmiyor, sadece sunucuda. Tarayıcıda kod açan biri anahtarı göremez."

Bitince özeti oku → tarayıcıda **İletişim Asistanı**.

**Salondan fikir al:**

> "Kulübünüzün yakında yapacağı bir etkinlik söyleyin. Adı, ne zaman, kime?"

- Kişi adı, telefon gibi bilgi gelirse: "Gerçek kişisel bilgiyi yazmıyoruz, rolü yazmak yeterli."
- Fikir gelmezse: DEMO-DATA.md'deki yedek fikirlerden birini kullan.
- Ton olarak salona sor: "Samimi mi, kurumsal mı?"

Üret (~20 sn). Beklerken: "Şu an gerçek API'ye gidiyor; sol altta 'Canlı · Claude API' yazıyor. İnternet olmasa 'Demo Modu' yazardı, size gerçekmiş gibi göstermezdi."

Sonucu göster: hikâye kareleri, e-posta, **kontrol listesi**.

---

## Kalite ve iyileştirme (yalnızca süre artarsa)

> "Peki bu iyi mi? Hemen paylaşır mıydınız?"

Salondan eleştiri topla. Büyük olasılıkla çıkacaklar:
- Emoji çok fazla (provada her seferinde çıktı)
- Köşeli parantezler dolmamış → "İyi ki dolmamış: bilmediği saati uydurmadı."
- Video da lazım

`03` komutunu yapıştır (~40 sn). Bitince **Yeniden üret**, farkı göster.

**Provada çıkan güzel an:** Ajan özetinde "Sayfa başlığı 'altı içerik' diyor, artık yedi oldu, değiştireyim mi?" diye sordu. Bu olursa vurgula:

> "Gördünüz mü? Kendi kararını vermedi, bana sordu. Son söz insanın. Ben yöneticiyim, o çalışma arkadaşım."

(İstersen "evet, değiştir" de; 10 saniyelik iş.)

---

## Süreç dönüşümü finali (28–34. dk)

Claude Code'dan çık, `final`'e geç (komut dosyasında).

> "Şimdiye kadar tek tek asistanlar gördük. Asıl dönüşüm, işler birbirine bağlandığında oluyor. Slayt 3'teki sağ kutu: toplantı notu → görev → duyuru."

1. **Toplantı Asistanı → Örnek veri.** Notu göster: dağınık, gerçek bir kulüp toplantısı gibi.
2. **Oluştur** (~12 sn). Görev tablosu: kim, ne, ne zamana kadar. Riskler: "finaller haftası."
3. Alttaki **"Duyuru setini oluştur"** → iletişim modülü dolu açılır, kendiliğinden üretir.

> "Toplantıdan çıktık, 15 saniye sonra duyuru taslakları hazır. Ama hiçbiri yayınlanmadı. Yayınlamak bir insan kararı."

**Diğer dört modül** (süre yoksa yalnızca menüden göster, her biri tek cümle):
- Etkinlik Tasarımı: fikir → takvimli plan
- Sponsorluk: değer önerisi ve e-posta; uyarı kutusuna dikkat: "Gerçek bir şirketle görüşülmüş gibi yazmıyor."
- Ekip: görevleri yetkinliğe göre dağıtma
- Sosyal Etki: göstergelerde "Ölçüldü / Tahmin / Ölçülmedi" ayrımı. "Ölçmediğimizi ölçmüş gibi göstermiyoruz."

---

## Yarın, Claude'da (34–41. dk)

Deck'e dön, **slayt 13**.

> "Bu uygulamayı yazmanız gerekmiyor. Az önce uygulamanın yaptığını yarın claude.ai'de kendiniz yapabilirsiniz. Göstereyim."

claude.ai sekmesi (metinler LIVE-CODING-COMMANDS.md bölüm 5'te):

1. **Bağlam** yapıştır. "Kulübümüzü bir kez tanıttım. CLAUDE.md'nin sohbetteki karşılığı bu. Kart 04 bunu yazmanıza yardım ediyor."
2. **Kart 01 + toplantı notu.** Sonucu uygulamadakiyle karşılaştır: "Aynı iş. Uygulama bunu tek tıka indiriyor; ama yöntem aynı: problem, bağlam, denetim."
3. `[belirlenecek]` yazan yerleri göster: "Bilmediğini uydurmadı, çünkü ona öyle söyledik."
4. (Süre varsa) "Şimdi bu kararlara göre bir WhatsApp duyurusu yaz." → tonu bağlamdan aldı.

**Katılımcılara:**

> "Bilgisayarı ya da telefonu olanlar: son slayttaki QR'ı okutun, kart 01'i açın, kendi kulübünüzün son toplantı notuyla deneyin. Ücretsiz Claude hesabı yeterli. Gerçek kişisel bilgileri yazmayın; rol yazmanız yeterli."

2-3 dakika ver, salonda dolaş ya da 1-2 kişiye sonucunu sor.

---

## Kapanış (41–44. dk)

Deck'e dön, slayt 14.

> "Bugün yazılım bilmeyen birinin de yapabileceği bir şey yaptık: bir problemi tanımladık, bağlamı verdik, sonucu denetledik. Yapay zekâyı kullanmak için yazılımcı olmanız gerekmiyor. Bir problemi doğru tanımlayabiliyorsanız yapay zekâ ile çözüm geliştirmeye başlayabilirsiniz."

QR → 20 taktik kartı. "Hepsi kopyalanabilir komutlar; yarın kulübünüzde deneyebilirsiniz."

Soru-cevaba geç.
