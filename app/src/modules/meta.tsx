/**
 * Modüllerin başlık, tema ve açıklamaları. Sidebar ve Dashboard bu listeyi kullanır.
 * Altı modül, etkinliğin altı çalışma temasına karşılık gelir.
 */
import { Megaphone } from 'lucide-react'
import type { ReactNode } from 'react'
import { BrandIcon } from '../components/ui/Icon'

/** Ürünün altı modülü (altı tema). Henüz yazılmamış olanlar sidebar'da "Yakında" görünür. */
export type ModuleKey = 'meeting' | 'communication' | 'event' | 'sponsor' | 'team' | 'impact'

export type ModuleMeta = {
  id: ModuleKey
  number: string
  /** Etkinliğin çalışma teması */
  theme: string
  /** Sidebar'daki kısa ad */
  nav: string
  /** Sayfa başlığı (bir kelime <em> ile vurgulanır) */
  heading: ReactNode
  description: string
  /** Dashboard kartı için tek cümlelik fayda */
  pitch: string
  icon: (size?: number) => ReactNode
}

export const moduleMetas: ModuleMeta[] = [
  {
    id: 'meeting',
    number: '01',
    theme: 'Ekip ve Yönetişim',
    nav: 'Toplantı Asistanı',
    heading: (
      <>
        Notlardan <em>karara</em>
      </>
    ),
    description: 'Toplantı notlarını yapıştırın; özet, kararlar, görevler, sorumlular ve riskler tek ekranda.',
    pitch: 'Dağınık notları görev tablosuna çevirin.',
    icon: (s = 20) => <BrandIcon name="file-text" size={s} />,
  },
  {
    id: 'communication',
    number: '02',
    theme: 'İletişim ve Sosyal Medya',
    nav: 'İletişim Asistanı',
    heading: (
      <>
        Bir etkinlik, <em>altı</em> içerik
      </>
    ),
    description: 'Etkinlik bilgisini bir kez girin; Instagram, hikâye, WhatsApp, e-posta ve LinkedIn içerikleri hazır.',
    pitch: 'Tek bilgiden tüm kanallara duyuru.',
    icon: (s = 20) => <Megaphone size={s} strokeWidth={1.5} />,
  },
  {
    id: 'event',
    number: '03',
    theme: 'Etkinlik ve Sosyal Etki',
    nav: 'Etkinlik Tasarımı',
    heading: (
      <>
        Fikirden <em>plana</em>
      </>
    ),
    description: 'Bir etkinlik fikrini hedefler, hazırlık takvimi, görev dağılımı, riskler ve gün akışıyla uygulanabilir bir plana dönüştürün.',
    pitch: 'Fikri takvimli bir plana dönüştürün.',
    icon: (s = 20) => <BrandIcon name="calendar" size={s} />,
  },
  {
    id: 'sponsor',
    number: '04',
    theme: 'Paydaş İlişkileri ve Kaynak Geliştirme',
    nav: 'Sponsorluk Asistanı',
    heading: (
      <>
        Kaynak geliştirmede <em>güçlü</em> ilk adım
      </>
    ),
    description: 'Değer önerisi, ilk temas e-postası, sponsorluk paketleri, görüşme gündemi ve takip e-postası taslakları.',
    pitch: 'Sponsorluk dosyasını dakikalar içinde taslaklayın.',
    icon: (s = 20) => <BrandIcon name="handshake" size={s} />,
  },
  {
    id: 'team',
    number: '05',
    theme: 'Üye ve Gönüllü Yönetimi',
    nav: 'Ekip Yönetimi',
    heading: (
      <>
        Doğru göreve <em>doğru</em> gönüllü
      </>
    ),
    description: 'Ekip ve görev listesinden görev dağılımı, sorumluluk matrisi, iletişim planı ve motivasyon önerileri.',
    pitch: 'Görevleri yetkinliğe göre dağıtın.',
    icon: (s = 20) => <BrandIcon name="users" size={s} />,
  },
  {
    id: 'impact',
    number: '06',
    theme: 'Etkinlik ve Sosyal Etki',
    nav: 'Sosyal Etki',
    heading: (
      <>
        Etkiyi <em>ölçün</em>, hikâyeyi anlatın
      </>
    ),
    description: 'Katılım, geri bildirim ve sonuçlardan değerlendirme raporu. Ölçülmeyen göstergeler açıkça "tahmin" olarak işaretlenir.',
    pitch: 'Geri bildirimden etki raporuna.',
    icon: (s = 20) => <BrandIcon name="chart-line" size={s} />,
  },
]

export const metaById = Object.fromEntries(moduleMetas.map((m) => [m.id, m])) as Record<ModuleKey, ModuleMeta>
