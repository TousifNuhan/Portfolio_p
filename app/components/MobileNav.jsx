"use client"

import { Home, User, Mail, GalleryVerticalEnd, FileUser, BookOpen } from 'lucide-react'
import Link from "next/link"
import { useContext } from 'react'
import { observerContext } from '../SectionObserverProvider/SectionObserverProviderContext'

const items = [
  { href: '#home', icon: Home, label: 'Home' },
  { href: '#portfolio', icon: GalleryVerticalEnd, label: 'Portfolio' },
  { href: '#research', icon: BookOpen, label: 'Research' },
  { href: '#resume', icon: FileUser, label: 'Resume' },
  { href: '#about', icon: User, label: 'About' },
  { href: '#contact', icon: Mail, label: 'Contact' },
]

export function MobileNav() {
  const { currentSection, setCurrentSection } = useContext(observerContext)

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around border-t border-gray-800 bg-black/90 px-2 py-3 backdrop-blur supports-[backdrop-filter]:bg-black/60">
      {items.map(({ href, icon: Icon, label }) => {
        const active = currentSection === href || (href === '#home' && currentSection === '/')
        return (
          <Link
            key={href}
            href={href}
            aria-label={label}
            onClick={() => setCurrentSection(href)}
            className={`flex min-w-[40px] flex-col items-center justify-center ${active ? 'text-white' : 'text-gray-400'}`}
          >
            <Icon size={20} />
          </Link>
        )
      })}
    </nav>
  )
}