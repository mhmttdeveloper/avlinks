import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ChevronRight, Calendar, Gavel, Share2, Bookmark, MessageCircle, Download, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { formatDate } from '@/lib/utils'

// Mock data - gerçek uygulamada API'den gelecek
const casesData: Record<string, any> = {
  'yargitay-11-hd-2023-1234': {
    id: 'yargitay-11-hd-2023-1234',
    title: 'Sözleşmede Aşırı Yararlanma ve Dürüstlük Kuralı',
    court: 'Yargıtay 11. Hukuk Dairesi',
    number: '2023/1234 E., 2023/5678 K.',
    date: new Date('2023-10-15'),
    category: 'Borçlar Hukuku',
    summary: 'Sözleşme yapılırken taraflardan birinin diğerinin zor durumda bulunmasından yararlanması halinde aşırı yararlanma hükümlerinin uygulanması.',
    keywords: ['aşırı yararlanma', 'dürüstlük kuralı', 'sözleşme', 'TBK m.28'],
    relatedLaws: [
      { law: 'TBK', article: 28, title: 'Aşırı yararlanma' },
      { law: 'TBK', article: 2, title: 'Dürüstlük kuralı' }
    ],
    content: `DAVA: Davacı, davalı ile aralarında akdedilen sözleşmenin aşırı yararlanma nedeniyle iptali talebinde bulunmuştur.

KARAR: Mahkememizce; Türk Borçlar Kanunu'nun 28. maddesi uyarınca, sözleşme yapılırken taraflardan birinin diğerinin zor durumda bulunmasından, düşüncesizliğinden veya deneyimsizliğinden yararlanarak, karşılıklı edimler arasında açık bir oransızlık bulunacak şekilde çıkar sağlaması halinde, zarar gören taraf durumun özelliklerini de göz önünde tutarak sözleşmenin uyarlanmasını veya sözleşmeden dönmeyi dava edebilir.

Somut olayda, davacının ekonomik sıkıntı içinde bulunduğu dönemde davalı tarafından bu durumun istismar edildiği, piyasa değerinin çok altında bir bedelle satış sözleşmesi yapıldığı tespit edilmiştir.

Bu durumda, TBK m.28 anlamında aşırı yararlanma koşulları oluşmuş olup, sözleşmenin iptali gerekmektedir.

SONUÇ: Davacının talebi kabul edilmiş, sözleşmenin iptali kararı verilmiştir.`,
    views: 1250,
    bookmarks: 89,
    comments: 15
  }
}

interface PageProps {
  params: {
    slug: string
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const caseData = casesData[params.slug]
  
  if (!caseData) {
    return {
      title: 'Karar Bulunamadı',
      description: 'Aradığınız karar bulunamadı.',
    }
  }

  return {
    title: `${caseData.title} - ${caseData.court}`,
    description: `${caseData.court} ${caseData.number} sayılı kararı. ${caseData.summary}`,
  }
}

export default function CaseDetailPage({ params }: PageProps) {
  const caseData = casesData[params.slug]

  if (!caseData) {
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
        <Link href="/ictihat" className="hover:text-foreground transition-colors">
          İçtihat
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-foreground">{caseData.court}</span>
      </nav>

      {/* Case Header */}
      <div className="mb-8">
        <div className="mb-4 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <span className="rounded bg-secondary px-2 py-1 text-xs font-medium">
            {caseData.category}
          </span>
          <span>•</span>
          <span className="flex items-center space-x-1">
            <Calendar className="h-3 w-3" />
            <span>{formatDate(caseData.date)}</span>
          </span>
          <span>•</span>
          <span>{caseData.views} görüntülenme</span>
        </div>

        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
          {caseData.title}
        </h1>

        <div className="mb-6 flex items-center space-x-2 text-lg font-medium text-muted-foreground">
          <Gavel className="h-5 w-5" />
          <span>{caseData.court}</span>
          <span>•</span>
          <span>{caseData.number}</span>
        </div>

        <p className="text-lg text-muted-foreground mb-6">
          {caseData.summary}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3">
          <Button>
            <Download className="mr-2 h-4 w-4" />
            PDF İndir
          </Button>
          <Button variant="outline">
            <Share2 className="mr-2 h-4 w-4" />
            Paylaş
          </Button>
          <Button variant="outline">
            <Bookmark className="mr-2 h-4 w-4" />
            Kaydet ({caseData.bookmarks})
          </Button>
          <Button variant="outline">
            <MessageCircle className="mr-2 h-4 w-4" />
            Yorumlar ({caseData.comments})
          </Button>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Case Content */}
        <div className="lg:col-span-2">
          <div className="rounded-lg border bg-card p-8">
            <h2 className="text-xl font-semibold mb-6">Karar Metni</h2>
            <div className="prose prose-gray dark:prose-invert max-w-none">
              {caseData.content.split('\n\n').map((paragraph: string, index: number) => (
                <div key={index} className="mb-4 last:mb-0">
                  {paragraph.startsWith('DAVA:') && (
                    <h3 className="text-lg font-semibold text-primary mb-2">DAVA</h3>
                  )}
                  {paragraph.startsWith('KARAR:') && (
                    <h3 className="text-lg font-semibold text-primary mb-2">KARAR</h3>
                  )}
                  {paragraph.startsWith('SONUÇ:') && (
                    <h3 className="text-lg font-semibold text-primary mb-2">SONUÇ</h3>
                  )}
                  <p className="text-base leading-relaxed">
                    {paragraph.replace(/^(DAVA:|KARAR:|SONUÇ:)\s*/, '')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Comments Section Placeholder */}
          <div className="mt-8 rounded-lg border bg-card p-8">
            <h3 className="text-lg font-semibold mb-4">
              Yorumlar ({caseData.comments})
            </h3>
            <p className="text-muted-foreground text-center py-8">
              Yorum sistemi yakında aktif olacak.
            </p>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Case Info */}
          <div className="rounded-lg border bg-card p-6">
            <h3 className="font-semibold mb-4">Karar Bilgileri</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Mahkeme:</span>
                <span className="text-right">{caseData.court}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Karar No:</span>
                <span>{caseData.number}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tarih:</span>
                <span>{formatDate(caseData.date)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Kategori:</span>
                <span>{caseData.category}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Görüntülenme:</span>
                <span>{caseData.views}</span>
              </div>
            </div>
          </div>

          {/* Keywords */}
          <div className="rounded-lg border bg-card p-6">
            <h3 className="font-semibold mb-4">Anahtar Kelimeler</h3>
            <div className="flex flex-wrap gap-2">
              {caseData.keywords.map((keyword: string) => (
                <span
                  key={keyword}
                  className="rounded bg-primary/10 px-2 py-1 text-xs text-primary"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </div>

          {/* Related Laws */}
          {caseData.relatedLaws && caseData.relatedLaws.length > 0 && (
            <div className="rounded-lg border bg-card p-6">
              <h3 className="font-semibold mb-4">İlgili Maddeler</h3>
              <div className="space-y-2">
                {caseData.relatedLaws.map((law: any, index: number) => (
                  <Link
                    key={index}
                    href={`/mevzuat/${law.law.toLowerCase()}/m-${law.article}`}
                    className="block rounded-md p-2 text-sm hover:bg-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">{law.law} Madde {law.article}</div>
                        <div className="text-muted-foreground">{law.title}</div>
                      </div>
                      <ExternalLink className="h-3 w-3 text-muted-foreground" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Similar Cases */}
          <div className="rounded-lg border bg-card p-6">
            <h3 className="font-semibold mb-4">Benzer Kararlar</h3>
            <p className="text-sm text-muted-foreground text-center py-4">
              Benzer kararlar yakında listelenecek.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
