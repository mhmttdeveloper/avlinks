import type { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Scale } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Kayıt Ol',
  description: 'AvLinks\'e ücretsiz kayıt olun. Hukuk profesyonelleri için tasarlanmış platforma katılın.',
}

const professions = [
  'Avukat',
  'Hakim',
  'Savcı',
  'Hukuk Akademisyeni',
  'Hukuk Öğrencisi',
  'Hukuk Müşaviri',
  'Noter',
  'İcra Müdürü',
  'Diğer'
]

export default function RegisterPage() {
  return (
    <div className="container relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center lg:px-0">
      <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[400px]">
        {/* Logo */}
        <div className="flex flex-col space-y-2 text-center">
          <div className="mx-auto flex items-center space-x-2">
            <Scale className="h-6 w-6" />
            <span className="font-bold text-xl">AvLinks</span>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Hesap oluşturun
          </h1>
          <p className="text-sm text-muted-foreground">
            Hukuk profesyonelleri topluluğuna katılın
          </p>
        </div>

        {/* Register Form */}
        <div className="grid gap-6">
          <form>
            <div className="grid gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <label 
                    htmlFor="firstName"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Ad
                  </label>
                  <input
                    id="firstName"
                    placeholder="Adınız"
                    type="text"
                    autoCapitalize="words"
                    autoComplete="given-name"
                    autoCorrect="off"
                    required
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  />
                </div>
                <div className="grid gap-2">
                  <label 
                    htmlFor="lastName"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Soyad
                  </label>
                  <input
                    id="lastName"
                    placeholder="Soyadınız"
                    type="text"
                    autoCapitalize="words"
                    autoComplete="family-name"
                    autoCorrect="off"
                    required
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  />
                </div>
              </div>
              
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
                <label 
                  htmlFor="profession"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Meslek
                </label>
                <select
                  id="profession"
                  required
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <option value="">Mesleğinizi seçin</option>
                  {professions.map((profession) => (
                    <option key={profession} value={profession.toLowerCase()}>
                      {profession}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-2">
                <label 
                  htmlFor="password"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Şifre
                </label>
                <input
                  id="password"
                  type="password"
                  autoComplete="new-password"
                  required
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                />
                <p className="text-xs text-muted-foreground">
                  En az 8 karakter, büyük harf, küçük harf ve rakam içermelidir
                </p>
              </div>

              <div className="grid gap-2">
                <label 
                  htmlFor="confirmPassword"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Şifre Tekrar
                </label>
                <input
                  id="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  required
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                />
              </div>

              <div className="flex items-center space-x-2">
                <input
                  id="terms"
                  type="checkbox"
                  required
                  className="h-4 w-4 rounded border border-primary text-primary focus:ring-2 focus:ring-primary"
                />
                <label 
                  htmlFor="terms"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  <Link href="/kullanim-kosullari" className="text-primary hover:underline">
                    Kullanım koşulları
                  </Link>
                  {' '}ve{' '}
                  <Link href="/gizlilik-politikasi" className="text-primary hover:underline">
                    gizlilik politikası
                  </Link>
                  nı kabul ediyorum
                </label>
              </div>

              <Button type="submit" className="w-full">
                Kayıt Ol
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
          
          {/* Social Register Placeholder */}
          <Button variant="outline" type="button" disabled>
            Google ile Kayıt Ol (Yakında)
          </Button>
        </div>
        
        <p className="px-8 text-center text-sm text-muted-foreground">
          Zaten hesabınız var mı?{' '}
          <Link
            href="/giris"
            className="hover:text-primary underline underline-offset-4"
          >
            Giriş yapın
          </Link>
        </p>
      </div>
    </div>
  )
}
