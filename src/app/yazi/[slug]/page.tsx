import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ChevronRight, Calendar, User, Share2, Bookmark, MessageCircle, Heart, Clock, Eye } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { formatDate } from '@/lib/utils'

// Mock data - gerçek uygulamada API'den gelecek
const articlesData: Record<string, any> = {
  'dijital-cagda-kisisel-verilerin-korunmasi': {
    id: 'dijital-cagda-kisisel-verilerin-korunmasi',
    title: 'Dijital Çağda Kişisel Verilerin Korunması: KVKK\'nın Güncel Uygulamaları',
    author: {
      name: 'Prof. Dr. Ayşe Yılmaz',
      title: 'Bilişim Hukuku Uzmanı',
      bio: 'İstanbul Üniversitesi Hukuk Fakültesi öğretim üyesi. Bilişim hukuku alanında 15 yıllık deneyim.',
      verified: true
    },
    publishDate: new Date('2023-12-15'),
    lastUpdated: new Date('2023-12-16'),
    category: 'Bilişim Hukuku',
    readTime: 8,
    summary: 'Kişisel Verileri Koruma Kanunu\'nun dijital dönüşüm sürecindeki rolü ve güncel uygulama örnekleri üzerine kapsamlı bir analiz.',
    tags: ['KVKK', 'kişisel veri', 'dijital dönüşüm', 'bilişim hukuku'],
    content: `# Giriş

Dijital dönüşümün hızla yaşandığı günümüzde, kişisel verilerin korunması hem bireyler hem de kurumlar için kritik önem taşımaktadır. 6698 sayılı Kişisel Verileri Koruma Kanunu (KVKK), 2018 yılında yürürlüğe girmesiyle birlikte Türkiye'de veri koruma alanında yeni bir dönem başlatmıştır.

## KVKK'nın Temel İlkeleri

KVKK, kişisel verilerin işlenmesinde aşağıdaki temel ilkeleri benimser:

### 1. Hukuka ve Dürüstlük Kuralına Uygun Olma
Kişisel verilerin işlenmesi, hukuka uygun ve dürüst olmalıdır. Bu ilke, veri sorumlusunun kişisel verileri işlerken hem yasal düzenlemelere hem de etik kurallara uyması gerektiğini ifade eder.

### 2. Doğru ve Gerektiğinde Güncel Olma
İşlenen kişisel veriler doğru ve güncel olmalıdır. Veri sorumlusu, elindeki verilerin doğruluğunu kontrol etmeli ve gerektiğinde güncellemeli veya düzeltmelidir.

### 3. Belirli, Açık ve Meşru Amaçlar İçin İşlenme
Kişisel veriler, belirli, açık ve meşru amaçlar için işlenmelidir. Bu amaçlar, veri sahibine açık bir şekilde bildirilmelidir.

## Dijital Çağda Karşılaşılan Zorluklar

### Büyük Veri ve Yapay Zeka
Büyük veri analitiği ve yapay zeka teknolojilerinin yaygınlaşması, KVKK'nın uygulanmasında yeni zorluklar yaratmaktadır. Özellikle:

- **Otomatik karar verme süreçleri**: Yapay zeka algoritmalarının kişiler hakkında otomatik kararlar alması
- **Profilleme faaliyetleri**: Kişisel verilerin analiz edilerek bireysel profillerin oluşturulması
- **Veri minimizasyonu ilkesi**: Büyük veri uygulamalarında veri minimizasyonu ilkesinin uygulanması

### İnternet of Things (IoT)
Nesnelerin interneti teknolojisi, günlük yaşamımızda kullandığımız cihazların sürekli veri toplaması anlamına gelmektedir. Bu durum:

- Sürekli veri toplama ve işleme
- Açık rıza alma zorluğu
- Veri güvenliği riskleri

gibi konularda yeni düzenlemeler gerektirmektedir.

## Güncel Uygulama Örnekleri

### E-Ticaret Sektörü
E-ticaret şirketleri, KVKK uyumluluğu için:

1. **Gizlilik politikalarını güncellemişlerdir**
2. **Açık rıza mekanizmaları geliştirmişlerdir**
3. **Veri güvenliği önlemlerini artırmışlardır**

### Sağlık Sektörü
Sağlık alanında kişisel verilerin korunması özel önem taşımaktadır:

- Hassas veri kategorisinde yer alan sağlık verilerinin korunması
- Tıbbi araştırmalarda veri kullanımı
- Dijital sağlık uygulamalarında gizlilik

## Sonuç ve Öneriler

KVKK'nın etkin uygulanması için:

1. **Sürekli eğitim ve farkındalık** çalışmaları yapılmalıdır
2. **Teknolojik gelişmeler** takip edilmeli ve düzenlemeler güncellenmeli
3. **Sektörel rehberler** hazırlanarak uygulamada birlik sağlanmalıdır

Dijital çağda kişisel verilerin korunması, sadece hukuki bir yükümlülük değil, aynı zamanda toplumsal güvenin temel taşıdır.`,
    views: 2340,
    likes: 156,
    bookmarks: 89,
    comments: 23,
    relatedArticles: [
      'yeni-ticaret-kanunu-degisiklikleri',
      'is-hukukunda-uzaktan-calisma'
    ]
  }
}

interface PageProps {
  params: {
    slug: string
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const article = articlesData[params.slug]
  
  if (!article) {
    return {
      title: 'Yazı Bulunamadı',
      description: 'Aradığınız yazı bulunamadı.',
    }
  }

  return {
    title: article.title,
    description: article.summary,
    authors: [{ name: article.author.name }],
    publishedTime: article.publishDate.toISOString(),
    modifiedTime: article.lastUpdated.toISOString(),
  }
}

export default function ArticleDetailPage({ params }: PageProps) {
  const article = articlesData[params.slug]

  if (!article) {
    notFound()
  }

  return (
    <div className="container py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-6" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-foreground transition-colors">
          Ana Sayfa
        </Link>
        <ChevronRight className="h-4 w-4" />
        <Link href="/yazi" className="hover:text-foreground transition-colors">
          Yazılar
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-foreground">{article.category}</span>
      </nav>

      {/* Article Header */}
      <div className="mb-8">
        <div className="mb-4 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <span className="rounded bg-secondary px-2 py-1 text-xs font-medium">
            {article.category}
          </span>
          <span>•</span>
          <span className="flex items-center space-x-1">
            <Calendar className="h-3 w-3" />
            <span>{formatDate(article.publishDate)}</span>
          </span>
          <span>•</span>
          <span className="flex items-center space-x-1">
            <Clock className="h-3 w-3" />
            <span>{article.readTime} dakika okuma</span>
          </span>
          <span>•</span>
          <span className="flex items-center space-x-1">
            <Eye className="h-3 w-3" />
            <span>{article.views} okunma</span>
          </span>
        </div>

        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
          {article.title}
        </h1>

        <p className="text-lg text-muted-foreground mb-6">
          {article.summary}
        </p>

        {/* Author Info */}
        <div className="flex items-center space-x-4 mb-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <User className="h-6 w-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="font-semibold">{article.author.name}</h3>
              {article.author.verified && (
                <div className="h-4 w-4 rounded-full bg-primary flex items-center justify-center">
                  <span className="text-primary-foreground text-xs">✓</span>
                </div>
              )}
            </div>
            <p className="text-sm text-muted-foreground">{article.author.title}</p>
            <p className="text-sm text-muted-foreground">{article.author.bio}</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3">
          <Button variant="outline">
            <Heart className="mr-2 h-4 w-4" />
            Beğen ({article.likes})
          </Button>
          <Button variant="outline">
            <Share2 className="mr-2 h-4 w-4" />
            Paylaş
          </Button>
          <Button variant="outline">
            <Bookmark className="mr-2 h-4 w-4" />
            Kaydet ({article.bookmarks})
          </Button>
          <Button variant="outline">
            <MessageCircle className="mr-2 h-4 w-4" />
            Yorumlar ({article.comments})
          </Button>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-4">
        {/* Article Content */}
        <div className="lg:col-span-3">
          <div className="rounded-lg border bg-card p-8">
            <div className="prose prose-gray dark:prose-invert max-w-none">
              {article.content.split('\n\n').map((paragraph: string, index: number) => {
                if (paragraph.startsWith('# ')) {
                  return (
                    <h1 key={index} className="text-2xl font-bold mt-8 mb-4 first:mt-0">
                      {paragraph.replace('# ', '')}
                    </h1>
                  )
                }
                if (paragraph.startsWith('## ')) {
                  return (
                    <h2 key={index} className="text-xl font-semibold mt-6 mb-3">
                      {paragraph.replace('## ', '')}
                    </h2>
                  )
                }
                if (paragraph.startsWith('### ')) {
                  return (
                    <h3 key={index} className="text-lg font-medium mt-4 mb-2">
                      {paragraph.replace('### ', '')}
                    </h3>
                  )
                }
                if (paragraph.startsWith('- ')) {
                  const items = paragraph.split('\n').filter(line => line.startsWith('- '))
                  return (
                    <ul key={index} className="list-disc pl-6 mb-4 space-y-1">
                      {items.map((item, itemIndex) => (
                        <li key={itemIndex}>{item.replace('- ', '')}</li>
                      ))}
                    </ul>
                  )
                }
                if (paragraph.match(/^\d+\./)) {
                  const items = paragraph.split('\n').filter(line => line.match(/^\d+\./))
                  return (
                    <ol key={index} className="list-decimal pl-6 mb-4 space-y-1">
                      {items.map((item, itemIndex) => (
                        <li key={itemIndex}>{item.replace(/^\d+\.\s*/, '')}</li>
                      ))}
                    </ol>
                  )
                }
                if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                  return (
                    <p key={index} className="font-semibold mb-2">
                      {paragraph.replace(/\*\*/g, '')}
                    </p>
                  )
                }
                return (
                  <p key={index} className="text-base leading-relaxed mb-4 last:mb-0">
                    {paragraph}
                  </p>
                )
              })}
            </div>
          </div>

          {/* Tags */}
          <div className="mt-6">
            <h3 className="text-sm font-medium text-muted-foreground mb-3">Etiketler</h3>
            <div className="flex flex-wrap gap-2">
              {article.tags.map((tag: string) => (
                <span
                  key={tag}
                  className="rounded bg-primary/10 px-3 py-1 text-sm text-primary hover:bg-primary/20 transition-colors cursor-pointer"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Comments Section Placeholder */}
          <div className="mt-8 rounded-lg border bg-card p-8">
            <h3 className="text-lg font-semibold mb-4">
              Yorumlar ({article.comments})
            </h3>
            <p className="text-muted-foreground text-center py-8">
              Yorum sistemi yakında aktif olacak.
            </p>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Article Stats */}
          <div className="rounded-lg border bg-card p-6">
            <h3 className="font-semibold mb-4">İstatistikler</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Okunma:</span>
                <span>{article.views}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Beğeni:</span>
                <span>{article.likes}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Kaydetme:</span>
                <span>{article.bookmarks}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Yorum:</span>
                <span>{article.comments}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Okuma Süresi:</span>
                <span>{article.readTime} dk</span>
              </div>
            </div>
          </div>

          {/* Author Card */}
          <div className="rounded-lg border bg-card p-6">
            <h3 className="font-semibold mb-4">Yazar Hakkında</h3>
            <div className="flex items-center space-x-3 mb-3">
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
            <p className="text-sm text-muted-foreground mb-4">{article.author.bio}</p>
            <Button variant="outline" size="sm" className="w-full">
              Yazarın Diğer Yazıları
            </Button>
          </div>

          {/* Related Articles */}
          <div className="rounded-lg border bg-card p-6">
            <h3 className="font-semibold mb-4">İlgili Yazılar</h3>
            <p className="text-sm text-muted-foreground text-center py-4">
              İlgili yazılar yakında listelenecek.
            </p>
          </div>

          {/* Share */}
          <div className="rounded-lg border bg-card p-6">
            <h3 className="font-semibold mb-4">Paylaş</h3>
            <div className="space-y-2">
              <Button variant="outline" size="sm" className="w-full justify-start">
                Twitter
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                LinkedIn
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
