import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ChevronRight, ChevronLeft, Share2, Bookmark, MessageCircle, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'

// Mock data - gerçek uygulamada API'den gelecek
const lawsData: Record<string, any> = {
  tbk: {
    id: 'tbk',
    title: 'Türk Borçlar Kanunu',
    number: '6098',
    articles: {
      1: {
        number: 1,
        title: 'Sözleşme serbestisi',
        content: `Taraflar, bir sözleşmenin içeriğini kanunda öngörülen sınırlar içinde özgürce belirleyebilirler.

Taraflar, kanunun emredici hükümlerine aykırı olmamak kaydıyla, kanunda öngörülmeyen türde sözleşmeler kurabilir veya kanunda düzenlenen sözleşme türlerini değiştirebilirler.`,
        previousArticle: null,
        nextArticle: 2,
        relatedArticles: [2, 3, 26],
        comments: 12,
        bookmarks: 45
      },
      2: {
        number: 2,
        title: 'Dürüstlük kuralı',
        content: `Herkes, hukuki ilişkilerinde dürüstlük kurallarına uygun olarak hareket etmek zorundadır.

Bir hakkın açıkça kötüye kullanılması hukuk düzeninin koruması altında değildir.`,
        previousArticle: 1,
        nextArticle: 3,
        relatedArticles: [1, 3, 4],
        comments: 18,
        bookmarks: 67
      },
      3: {
        number: 3,
        title: 'Aşırı yararlanma',
        content: `Bir sözleşme yapılırken taraflardan birinin diğerinin zor durumda bulunmasından, düşüncesizliğinden veya deneyimsizliğinden yararlanarak, karşılıklı edimler arasında açık bir oransızlık bulunacak şekilde çıkar sağlaması hâlinde, zarar gören taraf, durumun özelliklerini de göz önünde tutarak, sözleşmenin uyarlanmasını veya sözleşmeden dönmeyi dava edebilir.

Dava, sözleşme yapıldığı tarihten başlayarak bir yıl geçmekle düşer.`,
        previousArticle: 2,
        nextArticle: 4,
        relatedArticles: [1, 2, 27, 138],
        comments: 24,
        bookmarks: 89
      }
    }
  }
}

interface PageProps {
  params: {
    law: string
    no: string
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const law = lawsData[params.law]
  const articleNumber = parseInt(params.no)
  
  if (!law || !law.articles[articleNumber]) {
    return {
      title: 'Madde Bulunamadı',
      description: 'Aradığınız madde bulunamadı.',
    }
  }

  const article = law.articles[articleNumber]

  return {
    title: `${law.title} Madde ${article.number} - ${article.title}`,
    description: `${law.title} ${article.number}. madde: ${article.title}. Tam metin ve açıklamalar.`,
  }
}

export default function ArticleDetailPage({ params }: PageProps) {
  const law = lawsData[params.law]
  const articleNumber = parseInt(params.no)

  if (!law || !law.articles[articleNumber]) {
    notFound()
  }

  const article = law.articles[articleNumber]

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
        <Link href={`/mevzuat/${law.id}`} className="hover:text-foreground transition-colors">
          {law.title}
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-foreground">Madde {article.number}</span>
      </nav>

      {/* Article Navigation */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          {article.previousArticle && (
            <Button variant="outline" size="sm" asChild>
              <Link href={`/mevzuat/${law.id}/m-${article.previousArticle}`}>
                <ChevronLeft className="mr-2 h-4 w-4" />
                Önceki Madde
              </Link>
            </Button>
          )}
        </div>
        <div className="text-sm text-muted-foreground">
          Madde {article.number} / {law.title}
        </div>
        <div>
          {article.nextArticle && (
            <Button variant="outline" size="sm" asChild>
              <Link href={`/mevzuat/${law.id}/m-${article.nextArticle}`}>
                Sonraki Madde
                <ChevronRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          )}
        </div>
      </div>

      {/* Article Header */}
      <div className="mb-8">
        <div className="mb-4 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <span className="rounded bg-secondary px-2 py-1 text-xs font-medium">
            {law.title}
          </span>
          <span>•</span>
          <span>Kanun No: {law.number}</span>
        </div>

        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl mb-2">
          Madde {article.number}
        </h1>
        <h2 className="text-xl text-muted-foreground mb-6">
          {article.title}
        </h2>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3">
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

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Article Content */}
        <div className="lg:col-span-2">
          <div className="rounded-lg border bg-card p-8">
            <div className="prose prose-gray dark:prose-invert max-w-none">
              {article.content.split('\n\n').map((paragraph: string, index: number) => (
                <p key={index} className="text-base leading-relaxed mb-4 last:mb-0">
                  {paragraph}
                </p>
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
          {/* Quick Info */}
          <div className="rounded-lg border bg-card p-6">
            <h3 className="font-semibold mb-4">Madde Bilgileri</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Kanun:</span>
                <span>{law.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Madde No:</span>
                <span>{article.number}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Kaydetme:</span>
                <span>{article.bookmarks}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Yorum:</span>
                <span>{article.comments}</span>
              </div>
            </div>
          </div>

          {/* Related Articles */}
          {article.relatedArticles && article.relatedArticles.length > 0 && (
            <div className="rounded-lg border bg-card p-6">
              <h3 className="font-semibold mb-4">İlgili Maddeler</h3>
              <div className="space-y-2">
                {article.relatedArticles.map((relatedNo: number) => (
                  <Link
                    key={relatedNo}
                    href={`/mevzuat/${law.id}/m-${relatedNo}`}
                    className="block rounded-md p-2 text-sm hover:bg-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    <div className="flex items-center justify-between">
                      <span>Madde {relatedNo}</span>
                      <ExternalLink className="h-3 w-3 text-muted-foreground" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Back to Law */}
          <div className="rounded-lg border bg-card p-6">
            <h3 className="font-semibold mb-4">Kanun</h3>
            <Button variant="outline" className="w-full" asChild>
              <Link href={`/mevzuat/${law.id}`}>
                {law.title} Tümü
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
