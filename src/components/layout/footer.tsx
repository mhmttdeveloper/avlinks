import Link from 'next/link'
import { Scale, Mail, Github, Twitter } from 'lucide-react'

const footerLinks = {
  platform: {
    title: 'Platform',
    links: [
      { name: 'Ana Sayfa', href: '/' },
      { name: 'Mevzuat', href: '/mevzuat' },
      { name: 'İçtihat', href: '/ictihat' },
      { name: 'Yazılar', href: '/yazi' },
    ],
  },
  account: {
    title: 'Hesap',
    links: [
      { name: 'Giriş Yap', href: '/giris' },
      { name: 'Kayıt Ol', href: '/kayit' },
      { name: 'Şifremi Unuttum', href: '/sifremi-unuttum' },
    ],
  },
  legal: {
    title: 'Hukuki',
    links: [
      { name: 'Kullanım Koşulları', href: '/kullanim-kosullari' },
      { name: 'Gizlilik Politikası', href: '/gizlilik-politikasi' },
      { name: 'KVKK', href: '/kvkk' },
      { name: 'İletişim', href: '/iletisim' },
    ],
  },
}

const socialLinks = [
  {
    name: 'Twitter',
    href: '#',
    icon: Twitter,
  },
  {
    name: 'GitHub',
    href: '#',
    icon: Github,
  },
  {
    name: 'E-posta',
    href: 'mailto:info@avlinks.com',
    icon: Mail,
  },
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t bg-background" role="contentinfo">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Logo ve Açıklama */}
          <div className="col-span-1 sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              className="flex items-center space-x-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
            >
              <Scale className="h-6 w-6" />
              <span className="font-bold">AvLinks</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground max-w-xs">
              Hukuk profesyonelleri için modern bir bilgi paylaşım platformu. 
              Mevzuat, içtihat ve uzman yazılarına kolayca erişin.
            </p>
            
            {/* Sosyal Medya */}
            <div className="mt-6 flex space-x-4">
              {socialLinks.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
                  aria-label={item.name}
                >
                  <item.icon className="h-5 w-5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Link Grupları */}
          {Object.entries(footerLinks).map(([key, section]) => (
            <div key={key}>
              <h3 className="font-semibold text-sm mb-4">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Alt Bilgi */}
        <div className="mt-12 pt-8 border-t flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          <p className="text-sm text-muted-foreground">
            © {currentYear} AvLinks. Tüm hakları saklıdır.
          </p>
          <p className="text-sm text-muted-foreground">
            Türkiye&apos;nin hukuk platformu
          </p>
        </div>
      </div>
    </footer>
  )
}
