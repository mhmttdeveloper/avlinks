import type { Metadata } from 'next'
import Link from 'next/link'
import { Search, Filter, BookOpen, Calendar, Tag } from 'lucide-react'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = {
  title: 'Mevzuat',
  description: 'Türkiye Cumhuriyeti mevzuatına erişim. Kanunlar, yönetmelikler ve tebliğler madde bazında aranabilir.',
}

// Mock data - gerçek uygulamada API'den gelecek
const featuredLaws = [
  {
    id: 'tbk',
    title: 'Türk Borçlar Kanunu',
    number: '6098',
    year: '2011',
    articleCount: 656,
    category: 'Borçlar Hukuku',
    description: 'Türk medeni hukukunun temel kaynaklarından biri olan borçlar hukuku düzenlemeleri.',
  },
  {
    id: 'tmk',
    title: 'Türk Medeni Kanunu',
    number: '4721',
    year: '2001',
    articleCount: 1030,
    category: 'Medeni Hukuk',
    description: 'Kişi hukuku, aile hukuku, miras hukuku ve eşya hukukunu düzenleyen temel kanun.',
  },
  {
    id: 'tck',
    title: 'Türk Ceza Kanunu',
    number: '5237',
    year: '2004',
    articleCount: 345,
    category: 'Ceza Hukuku',
    description: 'Suçlar ve cezalar hakkında genel hükümler ile özel suç tipleri.',
  },
  {
    id: 'huk',
    title: 'Hukuk Muhakemeleri Kanunu',
    number: '6100',
    year: '2011',
    articleCount: 518,
    category: 'Usul Hukuku',
    description: 'Medeni yargılama usulü ve hukuk mahkemelerinde görülen davaların usulü.',
  },
  {
    id: 'iik',
    title: 'İcra ve İflas Kanunu',
    number: '2004',
    year: '1932',
    articleCount: 371,
    category: 'İcra Hukuku',
    description: 'İcra ve iflas hukukuna ilişkin düzenlemeler ve usul kuralları.',
  },
  {
    id: 'vuk',
    title: 'Vergi Usul Kanunu',
    number: '213',
    year: '1961',
    articleCount: 524,
    category: 'Vergi Hukuku',
    description: 'Vergi hukukunun genel usul ve esasları hakkında düzenlemeler.',
  },
]

const categories = [
  'Medeni Hukuk',
  'Borçlar Hukuku',
  'Ceza Hukuku',
  'Usul Hukuku',
  'İdare Hukuku',
  'Vergi Hukuku',
  'İş Hukuku',
  'Ticaret Hukuku',
  'İcra Hukuku',
  'Anayasa Hukuku',
]

export default function LegislationPage() {
  return (
    <div className="container py-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Mevzuat
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Türkiye Cumhuriyeti mevzuatına kolayca erişin. Kanunlar, yönetmelikler ve tebliğler madde bazında aranabilir.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="mb-8 space-y-4">
        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              placeholder="Kanun adı, madde numarası veya anahtar kelime ara..."
              className="flex h-10 w-full rounded-md border border-input bg-background pl-10 pr-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>
          <Button variant="outline" className="shrink-0">
            <Filter className="mr-2 h-4 w-4" />
            Filtrele
          </Button>
        </div>

        {/* Category Tags */}
        <div className="flex flex-wrap gap-2">
          {categories.slice(0, 6).map((category) => (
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
          <Button variant="ghost" size="sm" className="h-8 text-muted-foreground">
            +{categories.length - 6} daha...
          </Button>
        </div>
      </div>

      {/* Featured Laws Grid */}
      <div className="mb-12">
        <h2 className="mb-6 text-2xl font-semibold">Öne Çıkan Kanunlar</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredLaws.map((law) => (
            <div
              key={law.id}
              className="group relative overflow-hidden rounded-lg border bg-card p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="mb-2 flex items-center space-x-2 text-sm text-muted-foreground">
                    <span className="rounded bg-secondary px-2 py-1 text-xs font-medium">
                      {law.category}
                    </span>
                    <span>•</span>
                    <span>Kanun No: {law.number}</span>
                  </div>
                  
                  <h3 className="font-semibold leading-tight group-hover:text-primary transition-colors">
                    <Link href={`/mevzuat/${law.id}`} className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm">
                      {law.title}
                      <span className="absolute inset-0" />
                    </Link>
                  </h3>
                  
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                    {law.description}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-1">
                    <BookOpen className="h-4 w-4" />
                    <span>{law.articleCount} madde</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>{law.year}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Browse All Section */}
      <div className="rounded-lg border bg-card p-8 text-center">
        <h2 className="text-2xl font-semibold mb-4">Tüm Mevzuata Gözat</h2>
        <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
          Binlerce kanun, yönetmelik ve tebliğe erişim. Gelişmiş arama ve filtreleme özellikleri ile aradığınızı kolayca bulun.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg">
            <BookOpen className="mr-2 h-4 w-4" />
            Tüm Kanunları Görüntüle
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
