/**
 * DEMO MODU ÇIKTILARI
 *
 * API anahtarı yoksa, ağ yoksa ya da "Demo modunu zorla" açıksa bu önceden
 * hazırlanmış örnekler gösterilir. Arayüz bu durumda açıkça "Demo Modu ·
 * örnek çıktı" yazar; bu içerikler yapay zekânın o anda ürettiği yanıt
 * gibi sunulmaz. Hepsi demo-inputs.ts'teki sentetik girdilere karşılık gelir.
 */
import type { ModuleId, ModuleOutput } from './schemas'

export const demoOutputs: { [M in ModuleId]: ModuleOutput<M> } = {
  meeting: {
    summary:
      'Etkinlik komitesi, 15 Ocak 2027 Cuma günü yaklaşık 150 kişilik "Fikirden Girişime: Kampüste Yapay Zekâ Zirvesi" etkinliğini düzenleme kararı aldı. Sponsorluk, mekân, sosyal medya ve gönüllü çağrısı için sorumlular belirlendi; konuşmacı listesi ve finaller haftası çakışması açık konu olarak kaldı.',
    decisions: [
      'Etkinlik 15 Ocak 2027 tarihinde yapılacak.',
      'Etkinliğin adı "Fikirden Girişime: Kampüste Yapay Zekâ Zirvesi" olacak.',
      'Beklenen katılımcı sayısı yaklaşık 150 kişi.',
      'Mekân için ilk tercih konferans salonu.',
      'İlk sosyal medya duyurusu 5 Ocak\'ta yapılacak.',
    ],
    tasks: [
      { task: 'Üç şirketle sponsorluk görüşmesi yapmak', owner: 'Ayşe', deadline: 'Belirtilmedi', status: 'Bekliyor' },
      { task: 'Konferans salonu için üniversite yönetimiyle iletişime geçmek', owner: 'Mehmet', deadline: 'Belirtilmedi', status: 'Bekliyor' },
      { task: 'Sosyal medya duyurularını hazırlamak', owner: 'Elif', deadline: '5 Ocak (ilk duyuru)', status: 'Bekliyor' },
      { task: 'Gönüllü çağrısını açmak (en az 15 gönüllü)', owner: 'Yusuf', deadline: 'Belirtilmedi', status: 'Bekliyor' },
      { task: 'Konuşmacı listesini netleştirmek', owner: 'Atanmadı', deadline: 'Belirtilmedi', status: 'Bekliyor' },
    ],
    risks: [
      {
        risk: 'Etkinlik tarihi finaller haftasıyla çakışabilir; katılım düşebilir.',
        mitigation: 'Akademik takvimi kontrol edip gerekirse tarihi bir hafta kaydırmayı değerlendirin.',
      },
      {
        risk: 'Konuşmacı listesinin netleşmemesi duyuru içeriğini geciktirebilir.',
        mitigation: 'Konuşmacı listesi için bir sorumlu ve 2 Ocak gibi bir son tarih belirleyin.',
      },
      {
        risk: 'Mekân onayı gecikirse 5 Ocak duyurusu yer bilgisi olmadan çıkabilir.',
        mitigation: 'Mekân onayı için yedek salon belirleyin, duyuruyu onaydan sonra yayınlayın.',
      },
    ],
    nextMeetingAgenda: [
      'Sponsorluk görüşmelerinin durumu (Ayşe)',
      'Mekân onayı (Mehmet)',
      'İlk duyuru taslağının onayı (Elif)',
      'Gönüllü başvuru sayısı (Yusuf)',
      'Konuşmacı listesi ve sorumlu ataması',
      'Finaller haftası çakışmasına karar',
    ],
    eventBrief: {
      hasEvent: true,
      name: 'Fikirden Girişime: Kampüste Yapay Zekâ Zirvesi',
      description:
        'Girişimcilik ve yapay zekâ temalı, yaklaşık 150 katılımcılı kampüs etkinliği; konuşmacılar ve sponsorlarla.',
      date: '15 Ocak 2027',
      location: 'İHÜ Konferans Salonu (onay bekleniyor)',
      audience: 'Girişimcilikle ilgilenen üniversite öğrencileri',
    },
  },

  // @stage:communication
  communication: {
    instagramPost: `Bir fikrin var ama nereden başlayacağını bilmiyor musun?

"Fikirden Girişime: Kampüste Yapay Zekâ Zirvesi"nde yapay zekâ ile ürün geliştiren genç girişimciler, yatırımcılar ve akademisyenlerle aynı salondayız.

Panel · 3 dakikalık fikir sunumları · Networking

15 Ocak 2027, Cuma · 13.00–18.00
İHÜ Başakşehir Kampüsü, Konferans Salonu

Kayıt linki profilde. Fikrini de getir!

#İHÜ #DijitalGelecek #YapayZekâ #Girişimcilik #KampüsteYZ`,
    instagramStory: [
      'Fikrin var mı? 💡 15 Ocak\'ta onu sahneye taşıyoruz.',
      'Panel + 3 dakikalık fikir sunumları + networking · 13.00–18.00 · İHÜ Konferans Salonu',
      'Kontenjan sınırlı! Kayıt için yukarı kaydır →',
    ],
    whatsapp: `📣 *Fikirden Girişime: Kampüste Yapay Zekâ Zirvesi*

🗓 15 Ocak 2027, Cuma · 13.00–18.00
📍 İHÜ Başakşehir Kampüsü, Konferans Salonu

Yapay zekâ ile ürün geliştiren girişimciler, yatırımcılar ve akademisyenler kampüste. Fikir sunumu yapmak isteyenler kayıt formunda belirtsin!

Kayıt: [link]`,
    email: {
      subject: 'Davet: Fikirden Girişime — Kampüste Yapay Zekâ Zirvesi (15 Ocak)',
      body: `Merhaba,

İHÜ Dijital Gelecek Kulübü olarak sizi 15 Ocak 2027 Cuma günü 13.00–18.00 saatleri arasında İHÜ Başakşehir Kampüsü Konferans Salonu'nda düzenleyeceğimiz "Fikirden Girişime: Kampüste Yapay Zekâ Zirvesi"ne davet ediyoruz.

Programda yapay zekâ ile ürün geliştiren girişimcilerin katılacağı bir panel, öğrencilerin 3 dakikalık fikir sunumları ve networking oturumu yer alıyor.

Katılım ücretsizdir; kontenjan sınırlı olduğu için kayıt gereklidir: [kayıt linki]

Görüşmek dileğiyle,
İHÜ Dijital Gelecek Kulübü`,
    },
    linkedin: `Üniversite öğrencilerinin fikirlerini yapay zekâ ile gerçeğe dönüştürebildiği bir dönemdeyiz.

İHÜ Dijital Gelecek Kulübü olarak 15 Ocak 2027'de "Fikirden Girişime: Kampüste Yapay Zekâ Zirvesi"ni düzenliyoruz. Girişimciler, yatırımcılar ve akademisyenlerle bir araya gelecek; öğrencilerin fikir sunumlarını dinleyeceğiz.

📍 İHÜ Başakşehir Kampüsü · 13.00–18.00

#Girişimcilik #YapayZekâ #ÜniversiteKulüpleri`,
    shortDescription:
      'Yapay zekâ ile ürün geliştiren girişimciler, yatırımcılar ve akademisyenlerle panel, fikir sunumları ve networking: 15 Ocak 2027, İHÜ Başakşehir Kampüsü.',
    reviewChecklist: [
      'Kayıt linkini ekleyin ve test edin.',
      'Panelist isimleri kesinleşmeden isim vermeyin.',
      'Salon onayının alındığını teyit edin.',
      'Görsellerde kulüp ve üniversite logosu kullanımını kurumsal kimliğe göre kontrol edin.',
    ],
  },
  // @stage:end

  event: {
    concept: {
      title: 'İyilik İçin Kodla: 24 Saatlik Kampüs YZ Hackathonu',
      summary:
        'Farklı bölümlerden öğrencilerin karma ekipler kurarak yapay zekâ araçlarıyla kampüs ve şehir için sosyal fayda odaklı prototipler geliştirdiği, yazılım bilgisi gerektirmeyen 24 saatlik bir maraton.',
    },
    goals: [
      'Yazılım bilmeyen öğrencilerin de yapay zekâ ile ürün geliştirebileceğini göstermek',
      'En az 12 karma ekibin çalışan bir prototiple sunum yapması',
      'Sosyal fayda odaklı fikirleri görünür kılmak ve kuluçka programlarına yönlendirmek',
    ],
    timeline: [
      { when: '8 hafta önce', task: 'Tarih, mekân ve bütçe onayı; jüri ve mentor listesi' },
      { when: '6 hafta önce', task: 'Sponsor görüşmeleri, başvuru formunun açılması' },
      { when: '4 hafta önce', task: 'Duyurular, mentor teyitleri, tema açıklaması' },
      { when: '2 hafta önce', task: 'Başvuruların değerlendirilmesi, ekip eşleştirme' },
      { when: '1 hafta önce', task: 'Lojistik kontrol: yemek, internet, uyku alanı, güvenlik' },
      { when: 'Etkinlik sonrası', task: 'Teşekkür e-postaları, geri bildirim anketi, etki raporu' },
    ],
    roles: [
      { role: 'Proje lideri', responsibilities: 'Genel koordinasyon, takvim, karar alma' },
      { role: 'Mentor koordinatörü', responsibilities: 'Mentor davetleri ve saat planı' },
      { role: 'Lojistik sorumlusu', responsibilities: 'Mekân, yemek, internet, güvenlik' },
      { role: 'İletişim sorumlusu', responsibilities: 'Duyurular, sosyal medya, canlı paylaşımlar' },
      { role: 'Katılımcı deneyimi', responsibilities: 'Kayıt, karşılama, ekip eşleştirme' },
    ],
    resources: [
      'Bütün gece açık kalabilecek salon ve izin yazısı',
      'Güçlü Wi-Fi ve priz uzatmaları',
      '3 öğün + gece atıştırmalıkları',
      'Mentorlar (en az 6) ve jüri (3 kişi)',
      'Ödüller ve katılım sertifikaları',
    ],
    risks: [
      { risk: 'Gece boyunca kampüs izni alınamaması', mitigation: 'İzin sürecini 8 hafta önce başlatın; 12 saatlik yedek format hazırlayın.' },
      { risk: '25.000 TL bütçenin yemek giderlerine yetmemesi', mitigation: 'Yemek için ayni sponsorluk arayın; gece öğününü atıştırmalıkla sınırlayın.' },
      { risk: 'Yazılım bilmeyen katılımcıların geride kalması', mitigation: 'Açılışta 45 dakikalık YZ araçları atölyesi yapın; her ekibe mentor atayın.' },
    ],
    runOfShow: [
      { time: '10.00', activity: 'Kayıt ve karşılama' },
      { time: '10.30', activity: 'Açılış, tema ve kuralların anlatımı' },
      { time: '11.00', activity: 'YZ araçları hızlı başlangıç atölyesi' },
      { time: '12.00', activity: 'Ekiplerin çalışmaya başlaması' },
      { time: '18.00', activity: 'Mentor turu #1' },
      { time: '00.00', activity: 'Gece arası ve ara sunumlar' },
      { time: '08.00', activity: 'Kahvaltı ve mentor turu #2' },
      { time: '10.00', activity: 'Teslim ve final sunumları' },
      { time: '11.30', activity: 'Jüri değerlendirmesi ve ödül töreni' },
    ],
    kpis: [
      { metric: 'Final sunumu yapan ekip sayısı', target: '≥ 12' },
      { metric: 'Yazılım dışı bölümlerden katılım oranı', target: '≥ %40' },
      { metric: 'Katılımcı memnuniyeti', target: '≥ 4/5' },
      { metric: 'Kuluçka programına başvuran ekip', target: '≥ 2' },
    ],
  },

  sponsor: {
    valueProposition:
      'Girişimcilik ve yapay zekâya ilgi duyan yaklaşık 150 üniversite öğrencisine doğrudan ulaşma, staj ve işe alım için yetenek havuzu oluşturma ve kampüste yenilikçi bir marka olarak görünürlük kazanma fırsatı.',
    outreachEmail: {
      subject: 'İş birliği önerisi: Kampüste Yapay Zekâ Zirvesi (15 Ocak 2027)',
      body: `Sayın [Yetkili Adı],

İbn Haldun Üniversitesi Dijital Gelecek Kulübü olarak 15 Ocak 2027'de yaklaşık 150 öğrencinin katılmasını beklediğimiz "Fikirden Girişime: Kampüste Yapay Zekâ Zirvesi"ni düzenliyoruz.

[Şirket Adı]'nın yapay zekâ alanındaki çalışmalarının öğrencilerimiz için ilham verici olacağını düşünüyoruz. Etkinliğimizde sahnede kısa bir tanıtım, stant alanı, sosyal medya görünürlüğü ve öğrencilerle networking imkânı sunabiliriz. Karşılığında ikram ve ödül giderlerimize destek ile staj fırsatlarının paylaşılmasını rica ediyoruz.

Uygun olduğunuz bir zamanda 15 dakikalık bir görüşme yapmaktan memnuniyet duyarız.

Saygılarımızla,
[Ad Soyad] — Sponsorluk Sorumlusu
İHÜ Dijital Gelecek Kulübü`,
    },
    packages: [
      {
        name: 'Ana Destekçi',
        offer: ['Sahnede 5 dakikalık tanıtım', 'Stant alanı', 'Tüm görsellerde logo', 'Katılımcılarla özel networking oturumu'],
        ask: 'İkram ve ödül giderlerinin karşılanması (tutar kulüp tarafından belirlenir)',
      },
      {
        name: 'Destekçi',
        offer: ['Stant alanı', 'Sosyal medyada logo ve teşekkür paylaşımı'],
        ask: 'Ödül veya ayni destek',
      },
      {
        name: 'Kariyer Ortağı',
        offer: ['Staj ilanlarının katılımcılarla paylaşılması', 'Teşekkür paylaşımı'],
        ask: 'En az bir staj fırsatının duyurulması',
      },
    ],
    meetingAgenda: [
      'Kulübün ve etkinliğin kısa tanıtımı (3 dk)',
      'Hedef kitle ve beklenen katılım',
      'Paket seçenekleri ve şirketin beklentileri',
      'Staj/kariyer iş birliği olanakları',
      'Sonraki adımlar ve iletişim kişisi',
    ],
    followUpEmail: {
      subject: 'Görüşmemiz için teşekkürler — Kampüste Yapay Zekâ Zirvesi',
      body: `Sayın [Yetkili Adı],

Bugünkü görüşmemiz için teşekkür ederiz. Konuştuğumuz [paket adı] seçeneğinin detaylarını ekte bulabilirsiniz.

Etkinlik materyallerini 5 Ocak'ta yayınlamayı planladığımız için, 30 Aralık'a kadar dönüş yapabilirseniz logonuzu duyurulara ekleyebiliriz.

Saygılarımızla,
[Ad Soyad]`,
    },
    caution:
      'Bu bir taslaktır. Şirket adları, yetkili kişiler ve tutarlar sizin tarafınızdan araştırılıp doldurulmalıdır; hiçbir şirketle görüşme yapılmış ya da destek sözü alınmış değildir.',
  },

  team: {
    assignments: [
      { task: 'Afiş ve sosyal medya görselleri', assignee: 'Selin', reason: 'Grafik tasarım ve Canva deneyimi var; akşamları müsait.' },
      { task: 'Konuşmacı davet e-postaları', assignee: 'Burak', reason: 'İletişim ve İngilizce becerisi uygun; e-postalar cuma topluca gönderilebilir.' },
      { task: 'Bütçe ve harcama tablosu', assignee: 'Hatice', reason: 'Excel ve bütçe takibi deneyimi var; düzenli kısa zaman ayırabiliyor.' },
      { task: 'Etkinlik günü fotoğraf/video', assignee: 'Emre', reason: 'Çekim deneyimi var; etkinlik cuma olduğundan müsaitliği teyit edilmeli.' },
      { task: 'Kayıt masası ve karşılama', assignee: 'Kerem', reason: 'Deneyim gerektirmeyen, öğrenmeye uygun bir görev; deneyimli biriyle eşleştirilmeli.' },
    ],
    raci: [
      { task: 'Afiş ve görseller', responsible: 'Selin', accountable: 'Elif', consulted: 'Zeynep', informed: 'Tüm ekip' },
      { task: 'Konuşmacı davetleri', responsible: 'Burak', accountable: 'Zeynep', consulted: 'Ayşe', informed: 'Elif' },
      { task: 'Bütçe tablosu', responsible: 'Hatice', accountable: 'Zeynep', consulted: 'Ayşe', informed: 'Yönetim kurulu' },
      { task: 'Fotoğraf/video', responsible: 'Emre', accountable: 'Elif', consulted: '—', informed: 'Tüm ekip' },
      { task: 'Kayıt ve karşılama', responsible: 'Kerem', accountable: 'Yusuf', consulted: 'Mehmet', informed: 'Tüm ekip' },
    ],
    communicationPlan: [
      { when: 'Her pazartesi', channel: 'WhatsApp grubu', message: 'Haftalık görev hatırlatması ve öncelikler' },
      { when: 'Her perşembe', channel: '15 dk çevrim içi', message: 'Kısa durum toplantısı: ne bitti, nerede takıldık?' },
      { when: 'Etkinlikten 2 gün önce', channel: 'Yüz yüze', message: 'Görev provası ve etkinlik günü akışı' },
      { when: 'Etkinlikten sonra', channel: 'E-posta + WhatsApp', message: 'Teşekkür ve kısa geri bildirim formu' },
    ],
    engagementTips: [
      'Yeni gönüllüleri ilk görevde deneyimli bir "buddy" ile eşleştirin.',
      'Her gönüllünün katkısını etkinlik sonrası paylaşımda adıyla anın (izin alarak).',
      'Görevleri müsaitliğe göre küçük parçalara bölün; kimseyi aşırı yüklemeyin.',
      'Dönem sonunda katkı sertifikası ve referans mektubu imkânı sunun.',
    ],
    caution:
      'Bu öneriler yalnızca girilen bilgilerle sınırlıdır. Kişilerin yetkinlikleri hakkında değerlendirme yapmaz; son kararı ekip birlikte vermelidir.',
  },

  impact: {
    reportSummary:
      '15 Ocak 2027\'de düzenlenen zirveye 212 kayıt ve 148 katılım gerçekleşti (katılım oranı %70). 61 kişinin yanıtladığı ankette ortalama memnuniyet 4,4/5 oldu. Etkinlik sonrası 3 ekip ön kuluçka programına başvurdu, kulübe 27 yeni üye katıldı.',
    highlights: [
      'Fikir sunumları en çok olumlu geri bildirim alan bölüm oldu.',
      'Katılımcılar yapay zekâyı somut örneklerle görmeyi değerli buldu.',
      'Etkinlik, kulübün üye tabanını kısa sürede büyüttü (+27 üye).',
      'Sponsorların staj ilanı paylaşması kariyer etkisi yarattı.',
    ],
    indicators: [
      { indicator: 'Katılım oranı (katılım/kayıt)', value: '%70 (148/212)', status: 'Ölçüldü' },
      { indicator: 'Ortalama memnuniyet', value: '4,4 / 5 (61 yanıt)', status: 'Ölçüldü' },
      { indicator: 'Kuluçka programına başvuran ekip', value: '3', status: 'Ölçüldü' },
      { indicator: 'Yeni üye', value: '27', status: 'Ölçüldü' },
      { indicator: 'Staj ilanına başvuran öğrenci', value: 'Veri yok', status: 'Ölçülmedi' },
      { indicator: 'Katılımcıların sosyal medya erişimi', value: 'Yaklaşık 5.000 kişi (tahmini)', status: 'Tahmin' },
    ],
    improvements: [
      'Arka sıralar için ses sistemini önceden test edin.',
      'Networking süresini en az 45 dakikaya çıkarın.',
      'Anket yanıt oranını artırmak için çıkışta QR kod kullanın (bu etkinlikte %41).',
      'Staj ilanlarına başvuruyu ölçmek için sponsorlarla takip planı yapın.',
    ],
    impactSummary:
      'Zirve, katılımcıların yapay zekâyı somut ve erişilebilir biçimde deneyimlemesini sağladı; ölçülen veriler girişimcilik ilgisinin eyleme (kuluçka başvurusu, kulüp üyeliği) dönüştüğünü gösteriyor. Uzun vadeli etkiyi görmek için kuluçkaya başvuran ekiplerin 3 ay sonraki durumu izlenmelidir.',
  },
}
