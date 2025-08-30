import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ChevronRight, BookOpen, Calendar, Search, Share2, Bookmark } from 'lucide-react'
import { Button } from '@/components/ui/button'

// Mock data - gerçek uygulamada API'den gelecek
const lawsData: Record<string, any> = {
  tbk: {
    id: 'tbk',
    title: 'Türk Borçlar Kanunu',
    number: '6098',
    year: '2011',
    publishDate: '04.02.2011',
    effectiveDate: '01.07.2012',
    category: 'Borçlar Hukuku',
    articleCount: 656,
    description: 'Türk medeni hukukunun temel kaynaklarından biri olan borçlar hukuku düzenlemeleri.',
    sections: [
      {
        title: 'BİRİNCİ KISIM - Genel Hükümler',
        articles: [
          { number: 1, title: 'Sözleşme serbestisi' },
          { number: 2, title: 'Dürüstlük kuralı' },
          { number: 3, title: 'Aşırı yararlanma' },
        ]
      },
      {
        title: 'İKİNCİ KISIM - Borç İlişkilerinin Genel Hükümleri',
        articles: [
          { number: 4, title: 'Borçlunun sorumluluğu' },
          { number: 5, title: 'Borcun konusu' },
          { number: 6, title: 'Para borçları' },
        ]
      }
    ]
  },
  tmk: {
    id: 'tmk',
    title: 'Türk Medeni Kanunu',
    number: '4721',
    year: '2001',
    publishDate: '08.12.2001',
    effectiveDate: '01.01.2002',
    category: 'Medeni Hukuk',
    articleCount: 1030,
    description: 'Kişi hukuku, aile hukuku, miras hukuku ve eşya hukukunu düzenleyen temel kanun.',
    sections: [
      {
        title: 'BİRİNCİ KİTAP - Kişiler Hukuku',
        articles: [
          { number: 1, title: 'Hak ehliyeti' },
          { number: 2, title: 'Hak ehliyetinin başlaması' },
          { number: 3, title: 'Hak ehliyetinin sona ermesi' },
        ]
      }
    ]
  }
}

interface PageProps {
  params: {
    law: string
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const law = lawsData[params.law]
  
  if (!law) {
    return {
      title: 'Kanun Bulunamadı',
      description: 'Aradığınız kanun bulunamadı.',
    }
  }

  return {
    title: `${law.title} (${law.number})`,
    description: `${law.title} - ${law.description} ${law.articleCount} madde ile kapsamlı düzenlemeler.`,
  }
}

export default function LawDetailPage({ params }: PageProps) {
  const law = lawsData[params.law]

  if (!law) {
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
        <Link href="/mevzuat" className="hover:text-foreground transition-colors">
          Mevzuat
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-foreground">{law.title}</span>
      </nav>

      {/* Law Header */}
      <div className="mb-8">
        <div className="mb-4 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <span className="rounded bg-secondary px-2 py-1 text-xs font-medium">
            {law.category}
          </span>
          <span>•</span>
          <span>Kanun No: {law.number}</span>
          <span>•</span>
          <span>Yürürlük: {law.effectiveDate}</span>
        </div>

        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
          {law.title}
        </h1>

        <p className="text-lg text-muted-foreground mb-6">
          {law.description}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3">
          <Button>
            <Search className="mr-2 h-4 w-4" />
            Madde Ara
          </Button>
          <Button variant="outline">
            <Share2 className="mr-2 h-4 w-4" />
            Paylaş
          </Button>
          <Button variant="outline">
            <Bookmark className="mr-2 h-4 w-4" />
            Kaydet
          </Button>
        </div>
      </div>

      {/* Law Info */}
      <div className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border bg-card p-4">
          <div className="flex items-center space-x-2 text-sm font-medium text-muted-foreground">
            <BookOpen className="h-4 w-4" />
            <span>Madde Sayısı</span>
          </div>
          <p className="mt-1 text-2xl font-semibold">{law.articleCount}</p>
        </div>

        <div className="rounded-lg border bg-card p-4">
          <div className="flex items-center space-x-2 text-sm font-medium text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>Yayım Tarihi</span>
          </div>
          <p className="mt-1 text-lg font-medium">{law.publishDate}</p>
        </div>

        <div className="rounded-lg border bg-card p-4">
          <div className="flex items-center space-x-2 text-sm font-medium text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>Yürürlük Tarihi</span>
          </div>
          <p className="mt-1 text-lg font-medium">{law.effectiveDate}</p>
        </div>

        <div className="rounded-lg border bg-card p-4">
          <div className="flex items-center space-x-2 text-sm font-medium text-muted-foreground">
            <BookOpen className="h-4 w-4" />
            <span>Kanun No</span>
          </div>
          <p className="mt-1 text-lg font-medium">{law.number}</p>
        </div>
      </div>

      {/* Search within Law */}
      <div className="mb-8">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            placeholder={`${law.title} içinde ara...`}
            className="flex h-10 w-full rounded-md border border-input bg-background pl-10 pr-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          />
        </div>
      </div>

      {/* Law Sections */}
      <div className="space-y-8">
        {law.sections.map((section: any, sectionIndex: number) => (
          <div key={sectionIndex} className="rounded-lg border bg-card">
            <div className="border-b p-6">
              <h2 className="text-xl font-semibold">{section.title}</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {section.articles.map((article: any) => (
                  <div key={article.number} className="group">
                    <Link
                      href={`/mevzuat/${law.id}/m-${article.number}`}
                      className="block rounded-md p-4 hover:bg-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      <div className="flex items-start space-x-4">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-medium text-primary">
                          {article.number}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-medium group-hover:text-primary transition-colors">
                            Madde {article.number}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {article.title}
                          </p>
                        </div>
                        <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Related Laws */}
      <div className="mt-12 rounded-lg border bg-card p-8 text-center">
        <h2 className="text-2xl font-semibold mb-4">İlgili Kanunlar</h2>
        <p className="text-muted-foreground mb-6">
          {law.category} alanında diğer önemli düzenlemeler
        </p>
        <Button variant="outline">
          İlgili Kanunları Görüntüle
        </Button>
      </div>
    </div>
  )
}
