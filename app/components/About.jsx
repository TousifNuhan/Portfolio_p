'use client'
import { Code, Laptop, Smartphone, Database, Layout, Server, Sparkles, BrainCircuit  } from 'lucide-react'
import { useContext, useEffect } from 'react';
import { observerContext } from '../SectionObserverProvider/SectionObserverProviderContext';
import { useInView } from 'react-intersection-observer';


export default function About() {
  const {setCurrentSection} = useContext(observerContext);
    const { ref, inView } = useInView({
      threshold : 0.25
    });

    useEffect(() => {
      if(inView){
        setCurrentSection('#about')
      }
    },[inView,setCurrentSection])



  const skills = [
    {
      icon: Code,
      title: "Frontend",
      description: "Crafting responsive and interactive user interfaces with React and Next.js"
    },
    {
      icon: Server,
      title: "Backend",
      description: "Connecting frontend with backend services using Express"
    },
    {
      icon: BrainCircuit,
      title: "Machine Learning",
      description: "Understanding ML concepts and exploring their use in building smarter, data-driven applications"
    },
    {
      icon: Layout,
      title: "Mobile First Design",
      description: "Creating responsive layouts that work seamlessly across all devices"
    },
    {
      icon: Database,
      title: "Database Management",
      description: "Working with MongoDB for efficient data storage and retrieval"
    },
    {
      icon: Laptop,
      title: "API Integration",
      description: "Integrating and managing RESTful APIs and third-party services"
    },
    {
      icon: Smartphone,
      title: "Progressive Web Apps",
      description: "Building fast, reliable, and engaging web applications"
    }
  ]

  return (
    <section ref={ref} id='about' className="py-20 bg-[#111111]">
      <div className="max-w-6xl mx-auto ">
      <div className={`flex my-5 items-center gap-3 text-sm w-fit px-3 py-2 rounded-full border border-gray-600 text-[#E9E9F1] `}  >
        <Sparkles size={16} /> 
        <p className='font-semibold text-[#C7C6D3]'>About me</p>
      </div>
        
        <div className="mb-12 max-w-3xl">
          <p className="text-gray-400 mb-4">
            
            Hello! I&apos;m a passionate frontend developer with a strong foundation in modern web technologies and machine learning. My journey in web development started with curiosity about building interactive user experiences and has grown into a focus on creating efficient and scalable web applications. I also have a solid understanding of ML concepts and enjoy exploring how they can support smarter digital solutions.
          </p>
          <p className="text-gray-400">
            With years of experience in React and a solid understanding of backend technologies, I bridge the gap between design and functionality. I&apos;m committed to writing clean, maintainable code and staying updated with the latest industry trends.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <div 
              key={index}
              className="bg-[#1A1A1A] p-6 rounded-lg hover:bg-[#222222] transition-all duration-300"
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-[#2A2A2A] rounded-lg flex items-center justify-center">
                  <skill.icon className="w-6 h-6 text-emerald-500" />
                </div>
              </div>
              <h3 className="text-white text-lg font-medium mb-2">{skill.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {skill.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}