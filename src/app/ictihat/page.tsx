import type { Metadata } from 'next'
import Link from 'next/link'
import { Search, Filter, Gavel, Calendar, Tag, TrendingUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { formatDate } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'İçtihat',
  description: 'Yargıtay ve Danıştay kararları, güncel içtihat gelişmeleri ve hukuki analizler.',
}

// Mock data - gerçek uygulamada API'den gelecek
const featuredCases = [
  {
    id: 'yargitay-11-hd-2023-1234',
    title: 'Sözleşmede Aşırı Yararlanma ve Dürüstlük Kuralı',
    court: 'Yargıtay 11. Hukuk Dairesi',
    number: '2023/1234 E., 2023/5678 K.',
    date: new Date('2023-10-15'),
    category: 'Borçlar Hukuku',
    summary: 'Sözleşme yapılırken taraflardan birinin diğerinin zor durumda bulunmasından yararlanması halinde aşırı yararlanma hükümlerinin uygulanması.',
    keywords: ['aşırı yararlanma', 'dürüstlük kuralı', 'sözleşme'],
    views: 1250,
  },
  {
    id: 'danistay-5-d-2023-2345',
    title: 'İdari İşlemin İptal Davasında Süre',
    court: 'Danıştay 5. Dairesi',
    number: '2023/2345 E., 2023/6789 K.',
    date: new Date('2023-11-02'),
    category: 'İdare Hukuku',
    summary: 'İdari işlemin iptali davasında dava açma süresinin başlangıcı ve sürenin kesilmesi halleri.',
    keywords: ['idari işlem', 'iptal davası', 'dava süresi'],
    views: 980,
  },
  {
    id: 'yargitay-15-hd-2023-3456',
    title: 'İş Sözleşmesinin Feshi ve Kıdem Tazminatı',
    court: 'Yargıtay 15. Hukuk Dairesi',
    number: '2023/3456 E., 2023/7890 K.',
    date: new Date('2023-11-20'),
    category: 'İş Hukuku',
    summary: 'İş sözleşmesinin haklı nedenle feshi halinde kıdem tazminatına hak kazanma şartları.',
    keywords: ['iş sözleşmesi', 'fesih', 'kıdem tazminatı'],
    views: 1580,
  },
  {
    id: 'yargitay-1-cd-2023-4567',
    title: 'Kasten Yaralama Suçunda Neticenin Ağırlaşması',
    court: 'Yargıtay 1. Ceza Dairesi',
    number: '2023/4567 E., 2023/8901 K.',
    date: new Date('2023-12-01'),
    category: 'Ceza Hukuku',
    summary: 'Kasten yaralama suçunda failin kastının belirlenmesi ve neticenin ağırlaşması halleri.',
    keywords: ['kasten yaralama', 'kast', 'netice'],
    views: 890,
  }
]

const courts = [
  'Yargıtay Hukuk Daireleri',
  'Yargıtay Ceza Daireleri',
  'Yargıtay Hukuk Genel Kurulu',
  'Yargıtay Ceza Genel Kurulu',
  'Danıştay',
  'Anayasa Mahkemesi',
  'Bölge Adliye Mahkemeleri',
  'Bölge İdare Mahkemeleri'
]

const categories = [
  'Medeni Hukuk',
  'Borçlar Hukuku',
  'Ceza Hukuku',
  'İdare Hukuku',
  'İş Hukuku',
  'Ticaret Hukuku',
  'İcra Hukuku',
  'Anayasa Hukuku'
]

export default function CaseLawPage() {
  return (
    <div className="container py-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          İçtihat
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Yargıtay ve Danıştay kararları, güncel içtihat gelişmeleri ve hukuki analizler.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="mb-8 space-y-4">
        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              placeholder="Karar numarası, mahkeme, konu veya anahtar kelime ara..."
              className="flex h-10 w-full rounded-md border border-input bg-background pl-10 pr-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>
          <Button variant="outline" className="shrink-0">
            <Filter className="mr-2 h-4 w-4" />
            Filtrele
          </Button>
        </div>

        {/* Quick Filters */}
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" className="h-8">
            <Gavel className="mr-1 h-3 w-3" />
            Yargıtay
          </Button>
          <Button variant="outline" size="sm" className="h-8">
            <Gavel className="mr-1 h-3 w-3" />
            Danıştay
          </Button>
          {categories.slice(0, 4).map((category) => (
            <Button
              key={category}
              variant="outline"
              size="sm"
              className="h-8"
            >
              <Tag className="mr-1 h-3 w-3" />
              {category}
            </Button>
          ))}
        </div>
      </div>

      {/* Featured Cases */}
      <div className="mb-12">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Öne Çıkan Kararlar</h2>
          <Button variant="outline" size="sm">
            <TrendingUp className="mr-2 h-4 w-4" />
            En Çok Okunanlar
          </Button>
        </div>
        
        <div className="grid gap-6 lg:grid-cols-2">
          {featuredCases.map((caseItem) => (
            <div
              key={caseItem.id}
              className="group relative overflow-hidden rounded-lg border bg-card p-6 hover:shadow-md transition-shadow"
            >
              <div className="mb-4 flex items-start justify-between">
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <span className="rounded bg-secondary px-2 py-1 text-xs font-medium">
                    {caseItem.category}
                  </span>
                  <span>•</span>
                  <span>{formatDate(caseItem.date)}</span>
                </div>
                <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                  <TrendingUp className="h-3 w-3" />
                  <span>{caseItem.views}</span>
                </div>
              </div>

              <h3 className="font-semibold leading-tight mb-2 group-hover:text-primary transition-colors">
                <Link href={`/ictihat/${caseItem.id}`} className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm">
                  {caseItem.title}
                  <span className="absolute inset-0" />
                </Link>
              </h3>

              <p className="text-sm text-muted-foreground mb-3">
                {caseItem.court} - {caseItem.number}
              </p>

              <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                {caseItem.summary}
              </p>

              <div className="flex flex-wrap gap-1">
                {caseItem.keywords.slice(0, 3).map((keyword) => (
                  <span
                    key={keyword}
                    className="rounded bg-primary/10 px-2 py-1 text-xs text-primary"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Browse by Court */}
      <div className="mb-12">
        <h2 className="mb-6 text-2xl font-semibold">Mahkemelere Göre Gözat</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {courts.map((court) => (
            <Button
              key={court}
              variant="outline"
              className="h-auto p-4 text-left justify-start"
              asChild
            >
              <Link href={`/ictihat?mahkeme=${encodeURIComponent(court.toLowerCase())}`}>
                <div>
                  <div className="font-medium">{court}</div>
                </div>
              </Link>
            </Button>
          ))}
        </div>
      </div>

      {/* Browse All Section */}
      <div className="rounded-lg border bg-card p-8 text-center">
        <h2 className="text-2xl font-semibold mb-4">Tüm İçtihatlara Gözat</h2>
        <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
          Binlerce mahkeme kararı ve içtihat. Gelişmiş arama ve filtreleme özellikleri ile aradığınızı kolayca bulun.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg">
            <Gavel className="mr-2 h-4 w-4" />
            Tüm Kararları Görüntüle
          </Button>
          <Button variant="outline" size="lg">
            <Search className="mr-2 h-4 w-4" />
            Gelişmiş Arama
          </Button>
        </div>
      </div>
    </div>
  )
}
