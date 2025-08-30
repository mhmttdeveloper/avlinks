import type { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Scale } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Giriş Yap',
  description: 'AvLinks hesabınıza giriş yapın. Hukuk profesyonelleri için tasarlanmış platforma erişim.',
}

export default function LoginPage() {
  return (
    <div className="container relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center lg:px-0">
      <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
        {/* Logo */}
        <div className="flex flex-col space-y-2 text-center">
          <div className="mx-auto flex items-center space-x-2">
            <Scale className="h-6 w-6" />
            <span className="font-bold text-xl">AvLinks</span>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Hesabınıza giriş yapın
          </h1>
          <p className="text-sm text-muted-foreground">
            E-posta adresinizi ve şifrenizi girin
          </p>
        </div>

        {/* Login Form */}
        <div className="grid gap-6">
          <form>
            <div className="grid gap-4">
              <div className="grid gap-2">
                <label 
                  htmlFor="email"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  E-posta
                </label>
                <input
                  id="email"
                  placeholder="ornek@email.com"
                  type="email"
                  autoCapitalize="none"
                  autoComplete="email"
                  autoCorrect="off"
                  required
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center justify-between">
                  <label 
                    htmlFor="password"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Şifre
                  </label>
                  <Link
                    href="/sifremi-unuttum"
                    className="text-sm text-muted-foreground hover:text-primary underline-offset-4 hover:underline"
                  >
                    Şifremi unuttum
                  </Link>
                </div>
                <input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                />
              </div>
              <Button type="submit" className="w-full">
                Giriş Yap
              </Button>
            </div>
          </form>
          
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
                veya
              </span>
            </div>
          </div>
          
          {/* Social Login Placeholder */}
          <Button variant="outline" type="button" disabled>
            Google ile Giriş (Yakında)
          </Button>
        </div>
        
        <p className="px-8 text-center text-sm text-muted-foreground">
          Hesabınız yok mu?{' '}
          <Link
            href="/kayit"
            className="hover:text-primary underline underline-offset-4"
          >
            Kayıt olun
          </Link>
        </p>
      </div>
    </div>
  )
}
