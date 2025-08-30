import type { Metadata } from 'next'
import Link from 'next/link'
import { Search, Filter, PenTool, Calendar, Tag, TrendingUp, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { formatDate } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Yazılar',
  description: 'Hukuk uzmanlarından güncel konular hakkında derinlemesine analizler, makaleler ve yorumlar.',
}

// Mock data - gerçek uygulamada API'den gelecek
const featuredArticles = [
  {
    id: 'dijital-cagda-kisisel-verilerin-korunmasi',
    title: 'Dijital Çağda Kişisel Verilerin Korunması: KVKK\'nın Güncel Uygulamaları',
    author: {
      name: 'Prof. Dr. Ayşe Yılmaz',
      title: 'Bilişim Hukuku Uzmanı',
      verified: true
    },
    publishDate: new Date('2023-12-15'),
    category: 'Bilişim Hukuku',
    readTime: 8,
    summary: 'Kişisel Verileri Koruma Kanunu\'nun dijital dönüşüm sürecindeki rolü ve güncel uygulama örnekleri üzerine kapsamlı bir analiz.',
    tags: ['KVKK', 'kişisel veri', 'dijital dönüşüm', 'bilişim hukuku'],
    views: 2340,
    likes: 156,
    featured: true
  },
  {
    id: 'yeni-ticaret-kanunu-degisiklikleri',
    title: 'Yeni Ticaret Kanunu Değişiklikleri ve Şirketler Üzerindeki Etkileri',
    author: {
      name: 'Av. Mehmet Özkan',
      title: 'Ticaret Hukuku Uzmanı',
      verified: true
    },
    publishDate: new Date('2023-12-10'),
    category: 'Ticaret Hukuku',
    readTime: 12,
    summary: 'Son dönemde yapılan Türk Ticaret Kanunu değişikliklerinin şirketler üzerindeki pratik etkilerinin değerlendirilmesi.',
    tags: ['TTK', 'şirketler hukuku', 'yasal değişiklik'],
    views: 1890,
    likes: 134,
    featured: true
  },
  {
    id: 'is-hukukunda-uzaktan-calisma',
    title: 'İş Hukukunda Uzaktan Çalışma: Haklar ve Yükümlülükler',
    author: {
      name: 'Dr. Fatma Kaya',
      title: 'İş Hukuku Uzmanı',
      verified: true
    },
    publishDate: new Date('2023-12-05'),
    category: 'İş Hukuku',
    readTime: 10,
    summary: 'Pandemi sonrası yaygınlaşan uzaktan çalışma modelinin iş hukuku açısından değerlendirilmesi ve tarafların hak ve yükümlülükleri.',
    tags: ['uzaktan çalışma', 'iş sözleşmesi', 'çalışan hakları'],
    views: 1675,
    likes: 98,
    featured: false
  },
  {
    id: 'ceza-hukukunda-dijital-deliller',
    title: 'Ceza Hukukunda Dijital Delillerin Değerlendirilmesi',
    author: {
      name: 'Prof. Dr. Ali Demir',
      title: 'Ceza Hukuku Uzmanı',
      verified: true
    },
    publishDate: new Date('2023-11-28'),
    category: 'Ceza Hukuku',
    readTime: 15,
    summary: 'Dijital çağda ceza yargılamasında elektronik delillerin toplanması, değerlendirilmesi ve hukuki geçerliliği.',
    tags: ['dijital delil', 'ceza yargılaması', 'elektronik delil'],
    views: 1423,
    likes: 87,
    featured: false
  }
]

const categories = [
  'Medeni Hukuk',
  'Borçlar Hukuku',
  'Ceza Hukuku',
  'İdare Hukuku',
  'İş Hukuku',
  'Ticaret Hukuku',
  'Bilişim Hukuku',
  'Anayasa Hukuku'
]

export default function ArticlesPage() {
  return (
    <div className="container py-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Yazılar
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Hukuk uzmanlarından güncel konular hakkında derinlemesine analizler, makaleler ve yorumlar.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="mb-8 space-y-4">
        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              placeholder="Makale başlığı, yazar, konu veya anahtar kelime ara..."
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

      {/* Featured Article */}
      {featuredArticles.filter(article => article.featured).length > 0 && (
        <div className="mb-12">
          <h2 className="mb-6 text-2xl font-semibold">Öne Çıkan Yazı</h2>
          {featuredArticles
            .filter(article => article.featured)
            .slice(0, 1)
            .map((article) => (
              <div
                key={article.id}
                className="group relative overflow-hidden rounded-lg border bg-gradient-to-r from-primary/5 to-secondary/5 p-8 hover:shadow-lg transition-shadow"
              >
                <div className="grid gap-6 lg:grid-cols-3">
                  <div className="lg:col-span-2">
                    <div className="mb-4 flex items-center space-x-2 text-sm text-muted-foreground">
                      <span className="rounded bg-primary px-2 py-1 text-xs font-medium text-primary-foreground">
                        ÖNE ÇIKAN
                      </span>
                      <span className="rounded bg-secondary px-2 py-1 text-xs font-medium">
                        {article.category}
                      </span>
                      <span>•</span>
                      <span>{formatDate(article.publishDate)}</span>
                    </div>

                    <h3 className="text-2xl font-bold leading-tight mb-4 group-hover:text-primary transition-colors">
                      <Link href={`/yazi/${article.id}`} className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm">
                        {article.title}
                        <span className="absolute inset-0" />
                      </Link>
                    </h3>

                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {article.summary}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {article.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="rounded bg-primary/10 px-2 py-1 text-xs text-primary"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-1">
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
                          <User className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="flex items-center space-x-1">
                            <span className="font-medium">{article.author.name}</span>
                            {article.author.verified && (
                              <div className="h-4 w-4 rounded-full bg-primary flex items-center justify-center">
                                <span className="text-primary-foreground text-xs">✓</span>
                              </div>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">{article.author.title}</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <TrendingUp className="h-4 w-4" />
                          <span>{article.views} okunma</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <span>❤️ {article.likes}</span>
                        </div>
                      </div>

                      <div className="text-sm text-muted-foreground">
                        ⏱️ {article.readTime} dakika okuma
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
        </div>
      )}

      {/* All Articles */}
      <div className="mb-12">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Son Yazılar</h2>
          <Button variant="outline" size="sm">
            <TrendingUp className="mr-2 h-4 w-4" />
            En Çok Okunanlar
          </Button>
        </div>
        
        <div className="grid gap-6 lg:grid-cols-2">
          {featuredArticles.map((article) => (
            <div
              key={article.id}
              className="group relative overflow-hidden rounded-lg border bg-card p-6 hover:shadow-md transition-shadow"
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <span className="rounded bg-secondary px-2 py-1 text-xs font-medium">
                    {article.category}
                  </span>
                  <span>•</span>
                  <span>{formatDate(article.publishDate)}</span>
                </div>
                <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                  <TrendingUp className="h-3 w-3" />
                  <span>{article.views}</span>
                </div>
              </div>

              <h3 className="font-semibold leading-tight mb-3 group-hover:text-primary transition-colors">
                <Link href={`/yazi/${article.id}`} className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm">
                  {article.title}
                  <span className="absolute inset-0" />
                </Link>
              </h3>

              <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                {article.summary}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <User className="h-3 w-3" />
                  </div>
                  <div className="flex items-center space-x-1 text-sm">
                    <span className="font-medium">{article.author.name}</span>
                    {article.author.verified && (
                      <div className="h-3 w-3 rounded-full bg-primary flex items-center justify-center">
                        <span className="text-primary-foreground text-xs">✓</span>
                      </div>
                    )}
                  </div>
                </div>
                <div className="text-xs text-muted-foreground">
                  {article.readTime} dk okuma
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-1">
                {article.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="rounded bg-primary/10 px-2 py-1 text-xs text-primary"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Write Article CTA */}
      <div className="rounded-lg border bg-card p-8 text-center">
        <h2 className="text-2xl font-semibold mb-4">Siz de Yazın</h2>
        <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
          Hukuk alanındaki bilgi ve deneyimlerinizi toplulukla paylaşın. Uzman yazarlarımız arasına katılın.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg">
            <PenTool className="mr-2 h-4 w-4" />
            Yazı Yazmaya Başla
          </Button>
          <Button variant="outline" size="lg">
            Yazar Başvurusu
          </Button>
        </div>
      </div>
    </div>
  )
}
