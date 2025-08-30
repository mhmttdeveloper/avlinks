'use client'

import * as React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Scale, User, BookOpen, FileText } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/components/theme-toggle'
import { cn } from '@/lib/utils'

const navigation = [
  {
    name: 'Ana Sayfa',
    href: '/',
    icon: BookOpen,
  },
  {
    name: 'Mevzuat',
    href: '/mevzuat',
    icon: Scale,
  },
  {
    name: 'İçtihat',
    href: '/ictihat',
    icon: FileText,
  },
  {
    name: 'Yazılar',
    href: '/yazi',
    icon: FileText,
  },
]

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false)
  const pathname = usePathname()

  const closeMenu = () => setIsOpen(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container flex h-16 items-center" aria-label="Ana navigasyon">
        {/* Logo */}
        <Link
          href="/"
          className="mr-8 flex items-center space-x-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
          onClick={closeMenu}
        >
          <Scale className="h-6 w-6" />
          <span className="hidden font-bold sm:inline-block">AvLinks</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex md:flex-1">
          <nav className="flex items-center space-x-6" role="navigation">
            {navigation.map((item) => {
              const isActive = pathname === item.href || 
                (item.href !== '/' && pathname.startsWith(item.href))
              
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    'flex items-center space-x-1 text-sm font-medium transition-colors hover:text-foreground/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm px-2 py-1',
                    isActive
                      ? 'text-foreground'
                      : 'text-foreground/60'
                  )}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <item.icon className="h-4 w-4" aria-hidden="true" />
                  <span>{item.name}</span>
                </Link>
              )
            })}
          </nav>
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex md:items-center md:space-x-2">
          <ThemeToggle />
          <Button variant="ghost" size="sm" asChild>
            <Link href="/giris">
              <User className="h-4 w-4 mr-2" />
              Giriş
            </Link>
          </Button>
          <Button size="sm" asChild>
            <Link href="/kayit">Kayıt Ol</Link>
          </Button>
        </div>

        {/* Mobile menu button */}
        <div className="flex flex-1 items-center justify-end md:hidden">
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            className="ml-2"
          >
            {isOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </Button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div
          id="mobile-menu"
          className="md:hidden border-t bg-background"
          role="navigation"
          aria-label="Mobil navigasyon"
        >
          <div className="container py-4 space-y-2">
            {navigation.map((item) => {
              const isActive = pathname === item.href || 
                (item.href !== '/' && pathname.startsWith(item.href))
              
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    'flex items-center space-x-3 rounded-md px-3 py-2 text-base font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                    isActive
                      ? 'bg-accent text-accent-foreground'
                      : 'text-foreground/80'
                  )}
                  onClick={closeMenu}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                  <span>{item.name}</span>
                </Link>
              )
            })}
            
            <div className="border-t pt-4 space-y-2">
              <Button variant="ghost" className="w-full justify-start" asChild>
                <Link href="/giris" onClick={closeMenu}>
                  <User className="h-5 w-5 mr-3" />
                  Giriş Yap
                </Link>
              </Button>
              <Button className="w-full" asChild>
                <Link href="/kayit" onClick={closeMenu}>
                  Kayıt Ol
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
