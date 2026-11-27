'use client'
import { Code, Laptop, Smartphone, Database, Layout, Server, BrainCircuit } from 'lucide-react'
import { useContext, useEffect } from 'react'
import { useInView } from 'react-intersection-observer'
import { observerContext } from '../SectionObserverProvider/SectionObserverProviderContext'
import SectionHeading from './SectionHeading'
import useReveal from './useReveal'

const skills = [
  { icon: Code, title: "Frontend", description: "Crafting responsive and interactive user interfaces with React and Next.js" },
  { icon: Server, title: "Backend", description: "Connecting frontend with backend services using Express" },
  { icon: BrainCircuit, title: "Machine Learning", description: "Understanding ML concepts and exploring their use in building smarter, data-driven applications" },
  { icon: Layout, title: "Mobile First Design", description: "Creating responsive layouts that work seamlessly across all devices" },
  { icon: Database, title: "Database Management", description: "Working with MongoDB for efficient data storage and retrieval" },
  { icon: Laptop, title: "API Integration", description: "Integrating and managing RESTful APIs and third-party services" },
  { icon: Smartphone, title: "Progressive Web Apps", description: "Building fast, reliable, and engaging web applications" },
]

export default function About() {
  const scope = useReveal()
  const { setCurrentSection } = useContext(observerContext)
  const { ref, inView } = useInView({ threshold: 0.25 })

  useEffect(() => {
    if (inView) setCurrentSection('#about')
  }, [inView, setCurrentSection])

  return (
    <section ref={ref} id="about" className="scroll-mt-10 bg-[#111111] py-20">
      <div ref={scope} className="mx-auto max-w-6xl">
        <SectionHeading label="About me">
          A developer who cares <br /> about the details
        </SectionHeading>

        <div className="mb-14 max-w-2xl space-y-4 leading-relaxed text-gray-400">
          <p data-reveal>
            Hello! I&apos;m a passionate frontend developer with a strong foundation in modern web technologies
            and machine learning. My journey started with curiosity about building interactive user experiences
            and has grown into a focus on efficient, scalable web applications. I also enjoy exploring how ML
            can support smarter digital solutions.
          </p>
          <p data-reveal>
            With hands-on experience in React and a solid understanding of backend technologies, I bridge the gap
            between design and functionality. I&apos;m committed to writing clean, maintainable code and staying
            up to date with the latest industry trends.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill) => (
            <div
              key={skill.title}
              data-reveal
              className="rounded-2xl border border-white/10 bg-[#161616] p-6 transition-colors duration-300 hover:border-pink-300/30"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-pink-300/10">
                <skill.icon className="h-5 w-5 text-pink-300" />
              </div>
              <h3 className="mb-2 text-lg font-medium text-white">{skill.title}</h3>
              <p className="text-sm leading-relaxed text-gray-400">{skill.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}