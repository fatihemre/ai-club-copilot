/**
 * Formlardaki "Örnek veriyle doldur" butonlarının kullandığı sentetik girdiler.
 * Kişi adları kurgusaldır.
 */
import type { ModuleId, ModuleInput } from '../shared/schemas'

export const demoInputs: { [M in ModuleId]: ModuleInput<M> } = {
  meeting: {
    notes: `Etkinlik komitesi toplantısı — 22 Aralık
Katılanlar: Zeynep, Ayşe, Mehmet, Elif, Yusuf

Etkinlik komitesi 15 Ocak tarihinde girişimcilik etkinliği yapmaya karar verdi. Adı "Fikirden Girişime: Kampüste Yapay Zekâ Zirvesi" olacak, yaklaşık 150 kişi bekliyoruz.
Sponsorluk için Ayşe üç şirketle görüşecek.
Mekân için Mehmet üniversite yönetimiyle iletişime geçecek, konferans salonu ilk tercih.
Sosyal medya duyurularını Elif hazırlayacak. İlk duyuru 5 Ocak'ta yapılacak.
Yusuf gönüllü çağrısını açacak, en az 15 gönüllü lazım.
Konuşmacı listesi henüz netleşmedi, finaller haftasıyla çakışma ihtimali konuşuldu.`,
  },
  // @stage:communication
  communication: {
    eventName: 'Fikirden Girişime: Kampüste Yapay Zekâ Zirvesi',
    description:
      'Yapay zekâ ile ürün geliştiren genç girişimciler, yatırımcılar ve akademisyenlerle bir gün. Panel, 3 dakikalık fikir sunumları ve networking.',
    date: '15 Ocak 2027, Cuma · 13.00–18.00',
    location: 'İHÜ Başakşehir Kampüsü, Konferans Salonu',
    audience: 'Girişimcilikle ilgilenen üniversite öğrencileri',
    tone: 'Heyecanlı',
  },
  // @stage:end

  event: {
    idea: 'Öğrencilerin yapay zekâ ile 24 saatte sosyal fayda odaklı prototip geliştirdiği bir kampüs hackathonu',
    audience: 'Farklı bölümlerden lisans öğrencileri (yazılım bilmeyenler dahil)',
    participants: '80',
    budget: '25.000 TL',
    date: 'Mart 2027, ilk hafta sonu',
    duration: '24 saat',
  },
  sponsor: {
    event: 'Fikirden Girişime: Kampüste Yapay Zekâ Zirvesi — 15 Ocak 2027, ~150 katılımcı',
    sponsorCategory: 'Teknoloji şirketleri ve yerel teknoparklar',
    goal: 'İkram ve ödül bütçesinin karşılanması, öğrencilere staj fırsatı',
    audience: 'Girişimcilik ve yapay zekâya ilgi duyan üniversite öğrencileri',
    benefits: 'Sahnede 5 dk tanıtım, stant alanı, sosyal medyada logo, katılımcılarla networking',
  },
  team: {
    members: `Selin — grafik tasarım, Canva; hafta içi akşamları müsait
Burak — konuşmacılarla iletişim, İngilizce iyi; yalnız cuma müsait
Hatice — Excel, bütçe takibi; her gün 1-2 saat
Emre — fotoğraf/video çekimi; hafta sonları müsait
Kerem — yeni gönüllü, deneyimi yok ama çok istekli`,
    tasks: `Afiş ve sosyal medya görselleri
Konuşmacı davet e-postaları
Bütçe ve harcama tablosu
Etkinlik günü fotoğraf/video
Kayıt masası ve karşılama`,
  },
  impact: {
    event: 'Fikirden Girişime: Kampüste Yapay Zekâ Zirvesi — 15 Ocak 2027',
    participants: 'Kayıt: 212 · Katılım: 148 · 4 panelist · 9 fikir sunumu',
    feedback: `Anket yanıtı: 61 kişi. Ortalama memnuniyet 4,4/5.
"Fikir sunumları çok ilham vericiydi."
"Ses sistemi arka sıralarda kötüydü."
"Networking süresi kısaydı."
"Yapay zekâyı ilk kez bu kadar somut gördüm."`,
    outcomes: '3 ekip ön kuluçka programına başvurdu. Kulübe 27 yeni üye kaydı. 2 sponsor staj ilanı paylaştı.',
  },
}
