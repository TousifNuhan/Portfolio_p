'use client'
import { MessageSquareMore } from 'lucide-react'
import Link from 'next/link'
import React, { useContext } from 'react'
import { observerContext } from '../SectionObserverProvider/SectionObserverProviderContext'

const navItems = [
  { name: 'Home', link: '#home' },
  { name: 'Portfolio', link: '#portfolio' },
  { name: 'Research', link: '#research' },
  { name: 'Resume', link: '#resume' },
  { name: 'About Me', link: '#about' },
  { name: 'Contact', link: '#contact' },
]

const Header = () => {
  const { currentSection, setCurrentSection } = useContext(observerContext)

  return (
    <header className="fixed inset-x-0 top-4 z-50 hidden justify-center px-4 md:flex">
      <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/50 p-1.5 backdrop-blur-xl">
        <nav className="flex gap-1">
          {navItems.map((item) => {
            const active = currentSection === item.link
            return (
              <Link
                key={item.link}
                href={item.link}
                onClick={() => setCurrentSection(item.link)}
                className={`text-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  active ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                {item.name}
              </Link>
            )
          })}
        </nav>
        <Link
          href="#contact"
          className="flex items-center gap-2 text-nowrap rounded-full bg-gradient-to-r from-pink-300 via-purple-300 to-blue-300 px-4 py-2 text-sm font-bold text-black transition-transform duration-300 hover:scale-[1.03]"
        >
          Let&apos;s talk
          <MessageSquareMore size={16} />
        </Link>
      </div>
    </header>
  )
}

export default Header