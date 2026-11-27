'use client'
import { ExternalLink, Github } from 'lucide-react'
import { useContext, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useInView } from 'react-intersection-observer'
import { observerContext } from '../SectionObserverProvider/SectionObserverProviderContext'
import SectionHeading from './SectionHeading'
import useReveal from './useReveal'

const projects = [
  {
    title: "Learning Management System",
    description: "A MERN stack learning platform with separate dashboards for students, teachers and admins. Students enroll in courses, submit assignments and download certificates, while teachers create courses and grade work. Includes JWT authentication, SSLCommerz payments in BDT and course recommendations powered by Gemini embeddings.",
    image: "https://i.ibb.co.com/WpdqHH25/Ed-Careee.png", 
    technologies: ["React", "Node.js", "Express", "MongoDB", "JWT", "SSLCommerz", "Gemini Embeddings"],
    liveUrl: "https://edcare-56e4b.web.app/", 
    sourceCode: "https://github.com/TousifNuhan/LMS_EdCare-Client",
    category: "Full Stack"
  },
  {
    title: "Cluster Analysis",
    description: "An interactive machine learning application that performs K-Means clustering, visualizes customer segments, identifies optimal clusters using the Elbow Method, and provides real-time data analysis.",
    image: "https://i.ibb.co.com/xtFQ9c3n/Cluster-Analysis-Streamlit.png",
    technologies: ["Python", "Streamlit", "Pandas", "Scikit-learn", "Matplotlib", "NumPy"],
    liveUrl: "https://cluster-analysis0.streamlit.app/",
    sourceCode: "https://github.com/TousifNuhan/Cluster-Analysis",
    category: "Machine Learning"
  },
  {
    title: "Restaurant Management System",
    description: "A full-stack restaurant management platform that enables users to browse menus, manage food items, place orders, and streamline restaurant operations through an intuitive and responsive interface.",
    image: "https://i.ibb.co.com/Y7NvtF8b/Central-Park-BD-06-10-2026-08-37-PM.png",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Firebase", "Tailwind CSS"],
    liveUrl: "https://restaurant-management-sy-3ba18.web.app/",
    sourceCode: "https://github.com/TousifNuhan/Restaurant-Management-System",
    category: "Full Stack"
  },
  {
    title: "Fake vs Real News Classifier",
    description: "An AI-powered news classification system that uses NLP and Machine Learning to identify whether a news article is fake or real with confidence scoring.",
    image: "https://i.ibb.co.com/MxDhSKmz/Streamlit.png",
    technologies: ["Python", "Streamlit", "Scikit-learn", "NLTK", "Pandas"],
    liveUrl: "https://fake-vs-real-text-prediction.streamlit.app/",
    sourceCode: "https://github.com/TousifNuhan/Fake_News_Detection_Naive_Bayes",
    category: "Machine Learning"
  },
  {
    title: "Online Group Study Management System",
    description: "A collaborative online group study platform where users can create assignments, submit solutions, review peers' work, and track academic progress.",
    image: "https://i.ibb.co.com/VcP5zshs/Banner.png",
    technologies: ["React", "Firebase", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    liveUrl: "https://assignment11-9d1be.web.app/",
    sourceCode: "https://github.com/TousifNuhan/Assignment11",
    category: "Full Stack"
  },
  
]

const Portfolio = () => {
  const scope = useReveal()
  const { setCurrentSection } = useContext(observerContext)
  const { ref, inView } = useInView({ threshold: 0.25 })

  useEffect(() => {
    if (inView) setCurrentSection('#portfolio')
  }, [inView, setCurrentSection])

  return (
    <div ref={ref} id="portfolio" className="mt-24 scroll-mt-24">
      <div ref={scope}>
        <SectionHeading label="Portfolio">
          Check out my featured <br /> projects
        </SectionHeading>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {projects.map((project, index) => {
            const featured = index === 0
            return (
              <article
                key={project.title}
                data-reveal
                className={`group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#161616] transition-[border-color,box-shadow] duration-300 hover:border-pink-300/30 hover:shadow-xl hover:shadow-pink-300/5 ${
                  featured ? 'lg:col-span-2 lg:grid lg:grid-cols-[1.15fr_1fr]' : ''
                }`}
              >
                <div className="relative overflow-hidden">
                  <Image
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    width={800}
                    height={450}
                    className="aspect-video h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                  />
                  <span className="absolute right-4 top-4 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                    {project.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6 md:p-8">
                  <h3 className="font-display text-2xl font-semibold text-[#F3E3E8]">{project.title}</h3>
                  <p className="mt-3 leading-relaxed text-gray-400">{project.description}</p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <li key={tech} className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-300">
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex items-center justify-between pt-6">
                    <Link
                      href={project.liveUrl}
                      target="_blank"
                      className="flex items-center gap-2 font-medium text-pink-300 hover:text-pink-200"
                    >
                      Live demo <ExternalLink className="h-4 w-4" />
                    </Link>
                    <Link
                      href={project.sourceCode}
                      target="_blank"
                      className="flex items-center gap-2 font-medium text-gray-400 hover:text-white"
                    >
                      Source code <Github className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Portfolio