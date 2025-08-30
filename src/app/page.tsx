import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Scale, BookOpen, FileText, Users, Search, Shield } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="container">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              Hukuk Dünyasının
              <span className="text-primary"> Dijital Merkezi</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground max-w-2xl mx-auto">
              Mevzuat, içtihat ve uzman yazılarına tek platformdan erişin. 
              Hukuk profesyonelleri için tasarlanmış modern bilgi paylaşım deneyimi.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Button size="lg" asChild>
                <Link href="/kayit">
                  Hemen Başla
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/mevzuat">
                  <Scale className="mr-2 h-4 w-4" />
                  Mevzuatı Keşfet
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 sm:py-32">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Hukuki Bilgiye Kolay Erişim
            </h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              AvLinks ile hukuki araştırmalarınızı hızlandırın, uzmanlarla bağlantı kurun
            </p>
          </div>
          
          <div className="mx-auto mt-16 max-w-5xl">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {/* Feature 1 */}
              <div className="relative overflow-hidden rounded-lg border bg-card p-8">
                <div className="flex items-center space-x-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <Scale className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold">Kapsamlı Mevzuat</h3>
                </div>
                <p className="mt-4 text-sm text-muted-foreground">
                  Güncel kanunlar, yönetmelikler ve tebliğler. Madde bazında arama ve referans sistemi.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="relative overflow-hidden rounded-lg border bg-card p-8">
                <div className="flex items-center space-x-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <FileText className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold">Zengin İçtihat</h3>
                </div>
                <p className="mt-4 text-sm text-muted-foreground">
                  Yargıtay ve Danıştay kararları, detaylı analiz ve yorumlarla birlikte.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="relative overflow-hidden rounded-lg border bg-card p-8">
                <div className="flex items-center space-x-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold">Uzman Yazıları</h3>
                </div>
                <p className="mt-4 text-sm text-muted-foreground">
                  Deneyimli hukukçulardan güncel konular hakkında derinlemesine analizler.
                </p>
              </div>

              {/* Feature 4 */}
              <div className="relative overflow-hidden rounded-lg border bg-card p-8">
                <div className="flex items-center space-x-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <Search className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold">Güçlü Arama</h3>
                </div>
                <p className="mt-4 text-sm text-muted-foreground">
                  Gelişmiş arama algoritması ile aradığınız hukuki bilgiyi hızlıca bulun.
                </p>
              </div>

              {/* Feature 5 */}
              <div className="relative overflow-hidden rounded-lg border bg-card p-8">
                <div className="flex items-center space-x-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <Users className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold">Profesyonel Topluluk</h3>
                </div>
                <p className="mt-4 text-sm text-muted-foreground">
                  Doğrulanmış hukuk profesyonelleriyle bilgi paylaşımı ve networking.
                </p>
              </div>

              {/* Feature 6 */}
              <div className="relative overflow-hidden rounded-lg border bg-card p-8">
                <div className="flex items-center space-x-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <Shield className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold">Güvenilir İçerik</h3>
                </div>
                <p className="mt-4 text-sm text-muted-foreground">
                  Editör denetimli içerik sistemi ile kaliteli ve doğru bilgi garantisi.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-16 sm:py-24">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
              Hukuki Araştırmalarınızı Güçlendirin
            </h2>
            <p className="mt-6 text-lg leading-8 text-primary-foreground/90">
              Binlerce hukukçunun güvendiği platforma katılın. Ücretsiz hesap oluşturun ve hemen başlayın.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/kayit">
                  Ücretsiz Kayıt Ol
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
                <Link href="/giris">
                  Giriş Yap
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
