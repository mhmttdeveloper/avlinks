import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Home } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="container flex min-h-[calc(100vh-8rem)] items-center justify-center">
      <div className="text-center">
        <div className="mb-8">
          <h1 className="text-6xl font-bold text-muted-foreground">404</h1>
          <h2 className="mt-4 text-2xl font-semibold">Sayfa Bulunamadı</h2>
          <p className="mt-2 text-muted-foreground">
            Aradığınız sayfa mevcut değil veya kaldırılmış olabilir.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild>
            <Link href="/">
              <Home className="mr-2 h-4 w-4" />
              Ana Sayfaya Dön
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <button onClick={() => window.history.back()}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Geri Git
            </button>
          </Button>
        </div>
      </div>
    </div>
  )
}
