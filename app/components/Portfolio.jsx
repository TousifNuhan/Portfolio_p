'use client'
import { Sparkles, ExternalLink, Github, Globe } from 'lucide-react';
import { useContext, useEffect, useRef, useState } from 'react';
import 'animate.css';
import Link from 'next/link'
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { observerContext } from '../SectionObserverProvider/SectionObserverProviderContext';
import { useInView } from 'react-intersection-observer';
gsap.registerPlugin(ScrollTrigger);


const Portfolio = () => {
  const elementRef = useRef(null);
  const [hoveredProject, setHoveredProject] = useState(null);
  const { setCurrentSection } = useContext(observerContext);
  const { ref, inView } = useInView({
    threshold: 0.25
  });

  useEffect(() => {
    if (inView) {
      setCurrentSection('#portfolio')
    }
  }, [inView, setCurrentSection])


  const projects = [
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
      title: "Cluster Analysis",
      description: "An interactive machine learning application that performs K-Means clustering, visualizes customer segments, identifies optimal clusters using the Elbow Method, and provides real-time data analysis.",
      image: "https://i.ibb.co.com/xtFQ9c3n/Cluster-Analysis-Streamlit.png",
      technologies: ["Python", "Streamlit", "Pandas", "Scikit-learn", "Matplotlib", "NumPy"],
      liveUrl: "https://cluster-analysis0.streamlit.app/",
      sourceCode: "https://github.com/TousifNuhan/Cluster-Analysis",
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
      title: "Tourism Spot Management System",
      description: "A tourism management web application that helps users discover, add, and manage tourist destinations across Europe with detailed travel information.",
      image: "https://i.ibb.co.com/5X4r4MHZ/r.png",
      technologies: ["React", "Firebase", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
      liveUrl: "https://assignment-10-f230e.web.app/",
      sourceCode: "https://github.com/TousifNuhan/Assignment10_Client",
      category: "Full Stack"
    },
  ]

  useGSAP(() => {
    gsap.to('.portfolio-section', {
      scrollTrigger: {
        onEnter: () => {
          gsap.to('.portfolio-section', {
            opacity: 1,
            y: 0,
            ease: 'power1.inOut',
            start: 'top 80%',
            end: 'bottom 20%'
          })
        },
        onLeaveBack: () => {
          gsap.to('.portfolio-section', {
            opacity: 0.3,
            y: 52
          })
        }
      }
    })

    gsap.to('.portfolio-title', {
      scrollTrigger: {
        onEnter: () => {
          gsap.to('.portfolio-title', {
            opacity: 1,
            y: 0,
            ease: 'power1.inOut',
            delay: 0.5,
            start: 'top 80%',
            end: 'bottom 20%'
          })
        },
        onLeaveBack: () => {
          gsap.to('.portfolio-title', {
            opacity: 0.3,
            y: 52
          })
        }
      }
    })

  }, [])

  useGSAP(() => {
    const items = gsap.utils.toArray(elementRef.current.children);
    items.forEach((item) => {
      gsap.fromTo(item, {
        y: 50,
        opacity: 0
      }, {
        opacity: 1,
        y: 0,
        scrollTrigger: {
          trigger: item,
          start: 'top 80%',
          end: 'bottom 20%',
          onEnter: () => {
            gsap.to(item, {
              opacity: 1,
              stagger: 0.1,
              y: 0,
              ease: 'power2.inOut'
            })
          },
          onLeaveBack: () => {
            gsap.to(item, {
              opacity: 0,
              y: 50,
            })
          }
        }
      }
      )
    })
  }, [])

  return (
    <div
      ref={ref}
      className="mt-20 scroll-mt-24"
      id='portfolio'
    >
      <div className={`flex items-center gap-3 portfolio-section opacity-30 translate-y-52 text-sm w-fit px-3 py-2 rounded-full border border-gray-600 text-[#E9E9F1] `}  >
        <Sparkles size={16} />
        <p className='font-semibold text-[#C7C6D3]'>Portfolio</p>
      </div>
      <h2 className={`mt-5 text-3xl md:text-4xl font-bold portfolio-title opacity-30 translate-y-52 text-[#E1BAC5] `}>Check out my featured <br /> projects</h2>
      <div className="py-16 ">
        <div className="container  mx-auto ">
          <div ref={elementRef} className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2  gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className={`rounded-xl bg-[#161616] p-items overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl hover:shadow-[#E1BAC5]/10 }`}
                onMouseEnter={() => setHoveredProject(index)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                <div className="relative  aspect-video">
                  <Image
                    src={project.image}
                    alt={project.title}
                    height={500}
                    width={500}
                    // style={{objectFit : 'cover'}}
                    className="w-full h-full object-cover"
                  />
                  {hoveredProject === index && (
                    <div className="absolute inset-0 bg-gray-400 bg-opacity-75 flex items-center justify-center gap-4 transition-opacity duration-300">
                      <Link
                        href={project.liveUrl}
                        target="_blank"
                        className="p-2 bg-white rounded-full hover:bg-gray-100 transition-colors"
                      >
                        <Globe className="h-6 w-6 text-gray-900" />
                      </Link>
                      <Link
                        href={project.sourceCode}
                        target="_blank"
                        className="p-2 bg-white rounded-full hover:bg-gray-100 transition-colors"
                      >
                        <Github className="h-6 w-6 text-gray-900" />
                      </Link>
                    </div>
                  )}
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-white bg-opacity-90 rounded-full text-sm font-medium text-gray-700">
                      {project.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-[#E9E9F1]">{project.title}</h3>
                  <p className="text-gray-300 mb-4">{project.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-[#111111] rounded-full text-sm font-medium text-white"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <div className="flex justify-between items-center">
                    <Link
                      href={project.liveUrl}
                      target="_blank"
                      className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-medium"
                    >
                      Live Demo
                      <ExternalLink className="h-4 w-4" />
                    </Link>
                    <Link
                      href={project.sourceCode}
                      target="_blank"
                      className="flex items-center gap-2 text-gray-400 hover:text-gray-300 font-medium"
                    >
                      Source Code
                      <Github className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
