'use client'
import React, { createContext, useState } from 'react';

export const observerContext = createContext(null);
const SectionObserverProviderContext = ({children}) => {
    const [currentSection,setCurrentSection] = useState('#home');


    return <observerContext.Provider value={{currentSection,setCurrentSection}}>
        {children}
    </observerContext.Provider>
};

export default SectionObserverProviderContext;