import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ChevronRight, User, MapPin, Calendar, Mail, Globe, Shield, BookOpen, PenTool, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { formatDate } from '@/lib/utils'

// Mock data - gerçek uygulamada API'den gelecek
const usersData: Record<string, any> = {
  'ayse-yilmaz': {
    id: 'ayse-yilmaz',
    username: 'ayse-yilmaz',
    name: 'Prof. Dr. Ayşe Yılmaz',
    title: 'Bilişim Hukuku Uzmanı',
    profession: 'Hukuk Akademisyeni',
    bio: 'İstanbul Üniversitesi Hukuk Fakültesi öğretim üyesi. Bilişim hukuku, kişisel verilerin korunması ve siber güvenlik hukuku alanlarında uzman. 15 yıllık akademik deneyim.',
    location: 'İstanbul, Türkiye',
    joinDate: new Date('2023-01-15'),
    verified: true,
    verificationStatus: 'VERIFIED',
    role: 'AUTHOR',
    stats: {
      articles: 12,
      comments: 45,
      likes: 890,
      followers: 1250
    },
    contact: {
      email: 'ayse.yilmaz@example.com',
      website: 'https://ayse-yilmaz.akademi.com',
      twitter: '@ayseyilmaz_hukuk'
    },
    specialties: [
      'Bilişim Hukuku',
      'KVKK',
      'Siber Güvenlik Hukuku',
      'E-Ticaret Hukuku'
    ],
    recentArticles: [
      {
        id: 'dijital-cagda-kisisel-verilerin-korunmasi',
        title: 'Dijital Çağda Kişisel Verilerin Korunması',
        publishDate: new Date('2023-12-15'),
        views: 2340,
        likes: 156
      },
      {
        id: 'yapay-zeka-ve-hukuk',
        title: 'Yapay Zeka Teknolojileri ve Hukuki Düzenlemeler',
        publishDate: new Date('2023-11-28'),
        views: 1890,
        likes: 134
      }
    ]
  }
}

interface PageProps {
  params: {
    kullaniciadi: string
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const user = usersData[params.kullaniciadi]
  
  if (!user) {
    return {
      title: 'Kullanıcı Bulunamadı',
      description: 'Aradığınız kullanıcı bulunamadı.',
    }
  }

  return {
    title: `${user.name} - AvLinks Profili`,
    description: `${user.name} - ${user.title}. ${user.bio}`,
  }
}

export default function UserProfilePage({ params }: PageProps) {
  const user = usersData[params.kullaniciadi]

  if (!user) {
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
        <span className="text-foreground">Kullanıcı Profili</span>
      </nav>

      {/* Profile Header */}
      <div className="mb-8">
        <div className="rounded-lg border bg-card p-8">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Avatar and Basic Info */}
            <div className="flex flex-col items-center md:items-start">
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary text-primary-foreground text-2xl font-bold mb-4">
                <User className="h-12 w-12" />
              </div>
              
              {/* Verification Badge */}
              {user.verified && (
                <div className="flex items-center space-x-2 rounded-full bg-green-100 dark:bg-green-900/30 px-3 py-1 text-sm text-green-700 dark:text-green-300">
                  <Shield className="h-4 w-4" />
                  <span>Doğrulanmış Üye</span>
                </div>
              )}
            </div>

            {/* Profile Details */}
            <div className="flex-1">
              <div className="mb-4">
                <div className="flex items-center space-x-2 mb-2">
                  <h1 className="text-2xl font-bold">{user.name}</h1>
                  {user.verified && (
                    <div className="h-6 w-6 rounded-full bg-primary flex items-center justify-center">
                      <span className="text-primary-foreground text-sm">✓</span>
                    </div>
                  )}
                </div>
                <p className="text-lg text-muted-foreground mb-2">{user.title}</p>
                <p className="text-sm text-muted-foreground">{user.profession}</p>
              </div>

              <p className="text-muted-foreground mb-4 leading-relaxed">
                {user.bio}
              </p>

              {/* Meta Info */}
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-6">
                {user.location && (
                  <div className="flex items-center space-x-1">
                    <MapPin className="h-4 w-4" />
                    <span>{user.location}</span>
                  </div>
                )}
                <div className="flex items-center space-x-1">
                  <Calendar className="h-4 w-4" />
                  <span>{formatDate(user.joinDate)} tarihinde katıldı</span>
                </div>
              </div>

              {/* Contact Info */}
              <div className="flex flex-wrap gap-3">
                {user.contact.email && (
                  <Button variant="outline" size="sm">
                    <Mail className="mr-2 h-4 w-4" />
                    E-posta
                  </Button>
                )}
                {user.contact.website && (
                  <Button variant="outline" size="sm" asChild>
                    <a href={user.contact.website} target="_blank" rel="noopener noreferrer">
                      <Globe className="mr-2 h-4 w-4" />
                      Website
                    </a>
                  </Button>
                )}
                <Button variant="outline" size="sm">
                  <MessageCircle className="mr-2 h-4 w-4" />
                  Mesaj Gönder
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="rounded-lg border bg-card p-4 text-center">
              <div className="text-2xl font-bold text-primary">{user.stats.articles}</div>
              <div className="text-sm text-muted-foreground">Yazı</div>
            </div>
            <div className="rounded-lg border bg-card p-4 text-center">
              <div className="text-2xl font-bold text-primary">{user.stats.comments}</div>
              <div className="text-sm text-muted-foreground">Yorum</div>
            </div>
            <div className="rounded-lg border bg-card p-4 text-center">
              <div className="text-2xl font-bold text-primary">{user.stats.likes}</div>
              <div className="text-sm text-muted-foreground">Beğeni</div>
            </div>
            <div className="rounded-lg border bg-card p-4 text-center">
              <div className="text-2xl font-bold text-primary">{user.stats.followers}</div>
              <div className="text-sm text-muted-foreground">Takipçi</div>
            </div>
          </div>

          {/* Recent Articles */}
          <div className="rounded-lg border bg-card p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">Son Yazılar</h2>
              <Button variant="outline" size="sm">
                <BookOpen className="mr-2 h-4 w-4" />
                Tümünü Görüntüle
              </Button>
            </div>

            <div className="space-y-4">
              {user.recentArticles.map((article: any) => (
                <div
                  key={article.id}
                  className="group border-b border-border pb-4 last:border-b-0 last:pb-0"
                >
                  <h3 className="font-medium mb-2 group-hover:text-primary transition-colors">
                    <Link
                      href={`/yazi/${article.id}`}
                      className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
                    >
                      {article.title}
                    </Link>
                  </h3>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>{formatDate(article.publishDate)}</span>
                    <div className="flex items-center space-x-4">
                      <span>{article.views} okunma</span>
                      <span>❤️ {article.likes}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Activity Timeline */}
          <div className="rounded-lg border bg-card p-6">
            <h2 className="text-xl font-semibold mb-6">Son Aktiviteler</h2>
            <p className="text-muted-foreground text-center py-8">
              Aktivite timeline yakında eklenecek.
            </p>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Specialties */}
          <div className="rounded-lg border bg-card p-6">
            <h3 className="font-semibold mb-4">Uzmanlık Alanları</h3>
            <div className="flex flex-wrap gap-2">
              {user.specialties.map((specialty: string) => (
                <span
                  key={specialty}
                  className="rounded bg-primary/10 px-3 py-1 text-sm text-primary"
                >
                  {specialty}
                </span>
              ))}
            </div>
          </div>

          {/* Verification Status */}
          <div className="rounded-lg border bg-card p-6">
            <h3 className="font-semibold mb-4">Doğrulama Durumu</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">E-posta:</span>
                <div className="flex items-center space-x-1 text-green-600">
                  <Shield className="h-4 w-4" />
                  <span className="text-sm">Doğrulandı</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Meslek:</span>
                <div className="flex items-center space-x-1 text-green-600">
                  <Shield className="h-4 w-4" />
                  <span className="text-sm">Doğrulandı</span>
                </div>
              </div>
            </div>
          </div>

          {/* Achievements */}
          <div className="rounded-lg border bg-card p-6">
            <h3 className="font-semibold mb-4">Başarılar</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="h-8 w-8 rounded-full bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center">
                  <PenTool className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
                </div>
                <div>
                  <div className="font-medium text-sm">Aktif Yazar</div>
                  <div className="text-xs text-muted-foreground">10+ yazı yayınladı</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="h-8 w-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                  <MessageCircle className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <div className="font-medium text-sm">Topluluk Üyesi</div>
                  <div className="text-xs text-muted-foreground">Aktif katılım gösteriyor</div>
                </div>
              </div>
            </div>
          </div>

          {/* Similar Profiles */}
          <div className="rounded-lg border bg-card p-6">
            <h3 className="font-semibold mb-4">Benzer Profiller</h3>
            <p className="text-sm text-muted-foreground text-center py-4">
              Benzer profiller yakında önerilecek.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
