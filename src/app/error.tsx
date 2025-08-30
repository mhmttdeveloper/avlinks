'use client'

import { useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { AlertCircle, RefreshCw } from 'lucide-react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="container flex min-h-[calc(100vh-8rem)] items-center justify-center">
      <div className="text-center">
        <div className="mb-8">
          <AlertCircle className="mx-auto h-16 w-16 text-destructive mb-4" />
          <h2 className="text-2xl font-semibold mb-2">Bir Hata Oluştu</h2>
          <p className="text-muted-foreground max-w-md">
            Beklenmeyen bir hata oluştu. Lütfen sayfayı yenilemeyi deneyin.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button onClick={reset}>
            <RefreshCw className="mr-2 h-4 w-4" />
            Tekrar Dene
          </Button>
          <Button variant="outline" asChild>
            <button onClick={() => window.location.href = '/'}>
              Ana Sayfaya Dön
            </button>
          </Button>
        </div>
      </div>
    </div>
  )
}
