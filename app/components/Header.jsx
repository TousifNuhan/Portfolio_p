'use client'
import { MessageSquareMore } from 'lucide-react';
import Link from 'next/link';
import React, { useContext } from 'react';
import { observerContext } from '../SectionObserverProvider/SectionObserverProviderContext';

const Header = () => {
    const {currentSection,setCurrentSection} = useContext(observerContext);

      
    const navItems = [
    {
        name : 'Home',
        link : '#home'
    },
    {
        name : 'Portfolio',
        link : '#portfolio'
    },
    {
        name : 'Resume',
        link : '#resume'
    },
    {
        name : 'About Me',
        link : '#about'
    },
    {
        name : 'Contact',
        link : '#contact'
    },
]

    return (
        <div className='fixed lg:w-[61%] z-50  hidden md:block'>
            <div className='flex  justify-between gap-3'>
            <div className="flex  gap-3">
                {
                    navItems.map((item,idx) => {
                        return <Link onClick={() => setCurrentSection(item.link)} className={`text-gray-400 text-nowrap backdrop-blur-xl font-bold ${currentSection === item.link ? 'text-white border border-gray-700 ' : 'border-none'} py-3 px-5 rounded-full bg-transparent`} key={idx} href={item.link}>{item.name}</Link>
                    })
                } 
            </div> 
            <Link href={'#contact'}>
            <button className="px-4 text-nowrap flex items-center gap-3  py-3 font-bold text-black bg-gradient-to-r from-pink-300 via-purple-300 to-blue-300 rounded-full shadow-md hover:scale-[1.03] hover:shadow-lg transition-transform duration-300 ">
            Let&apos;s talk
            <MessageSquareMore />
            </button>
            </Link>
            
            </div>
           
        </div>
    );
};

export default Header;