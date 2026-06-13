"use client"

import { Home, User, Mail, GalleryVerticalEnd, FileUser } from 'lucide-react'
import Link from "next/link"
import { useContext } from 'react'
import { observerContext } from '../SectionObserverProvider/SectionObserverProviderContext'

export function MobileNav() {

  const {currentSection,setCurrentSection} = useContext(observerContext);
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around bg-black/90 backdrop-blur supports-[backdrop-filter]:bg-black/60 border-t border-gray-800 px-2 py-3">
      <Link 
        onClick={() => setCurrentSection('#home')}
        href="#home"
        className={`flex flex-col items-center justify-center min-w-[40px] ${
            currentSection === "/"  || currentSection === "#home" ? "text-white" : "text-gray-400"
        }`}
      >
        <Home size={20} />
      </Link>
      <Link 
        onClick={() => setCurrentSection('#portfolio')}
        href="#portfolio"
        className={`flex flex-col items-center justify-center min-w-[40px] ${
            currentSection === "#portfolio" ? "text-white" : "text-gray-400"
        }`}
      >
        <GalleryVerticalEnd size={20}/>
      </Link>
      <Link 
        onClick={() => setCurrentSection('#resume')}
        href="#resume"
        className={`flex flex-col items-center justify-center min-w-[40px] ${
            currentSection === "#resume" ? "text-white" : "text-gray-400"
        }`}
      >
        <FileUser size={20}/>
      </Link>
      <Link 
       onClick={() => setCurrentSection('#about')}
        href="#about"
        className={`flex flex-col items-center justify-center min-w-[40px] ${
            currentSection === "#about" ? "text-white" : "text-gray-400"
        }`}
      >
        <User size={20} />
      </Link>
      <Link 
        onClick={() => setCurrentSection('#contact')}
        href="#contact"
        className={`flex flex-col items-center justify-center min-w-[40px] ${
            currentSection === "#contact" ? "text-white" : "text-gray-400"
        }`}
      >
        <Mail size={20} />
      </Link>
     
    </nav>
  )
}

