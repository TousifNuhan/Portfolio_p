'use client'
import { Sparkles } from 'lucide-react'
import { useContext, useEffect, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import gsap from 'gsap';
import Image from 'next/image';
import { useInView } from 'react-intersection-observer';
import { observerContext } from '../SectionObserverProvider/SectionObserverProviderContext';
gsap.registerPlugin(ScrollTrigger)


const Resume = () => {
  const sectionRef = useRef(null)
  const containerRef = useRef(null)
  const { setCurrentSection } = useContext(observerContext);
  const { ref, inView } = useInView({
    threshold: 0.25
  });

  useEffect(() => {
    if (inView) {
      setCurrentSection('#resume')
    }
  }, [inView, setCurrentSection])


  // useEffect(() => {
  //     const observer = new IntersectionObserver(
  //         ([entry]) => {
  //             setIsInViewport((prev) => {
  //                 if (prev !== entry.isIntersecting) return entry.isIntersecting;
  //                 return prev; // Prevent unnecessary state updates
  //             });
  //         },
  //         { threshold: 0.1 } // Trigger when 10% of the element is in the viewport
  //     );

  //     if (elementRef.current) {
  //         observer.observe(elementRef.current);
  //     }


  //     return () => {
  //         if (elementRef.current) {
  //         observer.unobserve(elementRef.current);
  //         }

  //     };
  // }, []);


  useGSAP(() => {
    gsap.to('.resume-section', {
      scrollTrigger: {
        onEnter: () => {
          gsap.to('.resume-section', {
            opacity: 1,
            y: 0,
            ease: 'power1.inOut',
            start: 'top 80%',
            end: 'bottom 20%'
          })
        },
        onLeaveBack: () => {
          gsap.to('.resume-section', {
            opacity: 0.2,
            y: 52
          })
        }
      }
    })

    gsap.to('.resume-title', {
      scrollTrigger: {
        onEnter: () => {
          gsap.to('.resume-title', {
            opacity: 1,
            y: 0,
            ease: 'power1.inOut',
            delay: 0.5,
            start: 'top 80%',
            end: 'bottom 20%'
          })
        },
        onLeaveBack: () => {
          gsap.to('.resume-title', {
            opacity: 0.2,
            y: 52
          })
        }
      }
    })


    gsap.to('.resume-desc', {
      scrollTrigger: {
        onEnter: () => {
          gsap.to('.resume-desc', {
            opacity: 1,
            y: 0,
            ease: 'power1.inOut',
            delay: 0.5,
            start: 'top 80%',
            end: 'bottom 20%'
          })
        },
        onLeaveBack: () => {
          gsap.to('.resume-desc', {
            opacity: 0.2,
            y: 52
          })
        }
      }
    })

  }, [])

  useEffect(() => {
    if (!sectionRef.current || !containerRef.current) return

    const toolIcons = containerRef.current.querySelectorAll('.tool-icon')
    let floatingAnimation = gsap.core.Tween;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top center+=20%',
        end: 'bottom center',
        toggleActions: 'play none none reverse',
        onEnter: () => {
          startFloatingAnimation()
        },
        onLeaveBack: () => {
          if (floatingAnimation) floatingAnimation.kill()
        },
        markers: false // Set to true for debugging
      }
    })

    gsap.set(toolIcons, {
      opacity: 0,
      scale: 0.8,
      y: 50
    })

    tl.to(toolIcons, {
      opacity: 1,
      scale: 1,
      y: 0,
      duration: 1.2,
      stagger: {
        amount: 0.5,
        from: "start"
      },
      ease: "back.out(1.7)",
    })

    function startFloatingAnimation() {
      floatingAnimation = gsap.to(toolIcons, {
        y: "10",
        duration: 0.5,
        ease: "sine.inOut",
        stagger: {
          each: 0.1,
          repeat: -1,
          yoyo: true,
          from: "start"
        }
      })
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
      if (floatingAnimation) floatingAnimation.kill()
    }
  }, [])

  const education = [
    {
      period: "2023 - 2024",
      title: "Frontend Focused Full-Stack Development",
      institution: "Programming Hero",
      description: "Comprehensive training in full-stack development using MERN stack technologies."
    },
    {
      period: "2023 - Present",
      title: "Frontend Development",
      institution: "Self-Taught & Online Resources",
      description: "Mastereing modern web development technologies and best practices through hands-on projects and continuous learning."
    },
    {
      "period": "2022 - 2026",
      "title": "Bachelor of Science in Computer Science and Engineering",
      "institution": "International University of Business Agriculture and Technology",
      "description": "Focused on software development, data structures, algorithms, artificial intelligence, machine learning, database systems, and modern computing technologies, with hands-on experience in building full-stack and AI-powered applications."
    }

  ]

  const experience = [

    {
      period: "2024 - Present",
      title: "Frontend Developer Intern",
      company: "Squad Innovators",
      description: "Built and maintained web applications using React and Next.js, implementing responsive designs and functionalities and RESTful APIs."
    },
    {
      period: "2022 - 2023",
      title: "Wordpress Designer",
      company: "Freelance",
      description: "Designed responsive and interactive web applications using wordpress"
    },
  ]

  const tools = [
    { name: "React", icon: 'https://i.ibb.co.com/MkM5sLm/react.png' },
    { name: "Firebase", icon: 'https://i.ibb.co.com/kgMDwnt/firebase.png' },
    { name: "Express", icon: 'https://i.ibb.co.com/HtHwNN0/express.png' },
    { name: "MongoDB", icon: 'https://i.ibb.co.com/8rDBq4Z/mongo.png' },
    { name: "JWT", icon: 'https://i.ibb.co.com/HC4St2D/jwt-logo-65-D86-B4640-seeklogo-com.png' },
    { name: "Tailwind CSS", icon: 'https://i.ibb.co.com/bg8M708/tailwind.png' },
    { name: "Python", icon: "https://i.ibb.co.com/JwsRDNbN/5848152fcef1014c0b5e4967.png" },
    { name: "Pandas", icon: "https://i.ibb.co.com/PsmNm5fg/Pandas.png" },
    { name: "NumPy", icon: "https://i.ibb.co.com/MxtyrSBH/Num-Py.png" },
    { name: "Scikit-learn", icon: "https://i.ibb.co.com/twNW4qRb/scikit-learn.png" },
    { name: "Matplotlib", icon: "https://i.ibb.co.com/pH2csqB/Matplotlib.png" },
    { name: "Seaborn", icon: "https://i.ibb.co.com/39T5p5f8/Logo-seaborn.png" },
    { name: "Streamlit", icon: "https://i.ibb.co.com/8L8G1Hf8/Streamlit.png" },
    { name: "Vercel", icon: "https://i.ibb.co.com/chy47XQx/Icon.png" },
    { name: "Git", icon: "https://i.ibb.co.com/9HvfZfx2/Git.png" },
    { name: "GitHub", icon: "https://i.ibb.co.com/ZzTWvhQK/github-1.pnghttps://i.ibb.co.com/kVRzr7JQ/github-2.png" }
  ]

  return (
    <div ref={ref} id='resume'
      className="scroll-mt-10 bg-[#111111] text-gray-300 py-16">
      <div className={`flex resume-section items-center gap-3 text-sm w-fit px-3 py-2 rounded-full border border-gray-600 text-[#E9E9F1] opacity-20 translate-y-52`}  >
        <Sparkles size={16} />
        <p className='font-semibold text-[#C7C6D3]'>Resume</p>
      </div>
      <h2 className={`my-5 text-3xl md:text-4xl leading-[3rem] resume-title opacity-20 translate-y-52 font-bold text-[#E1BAC5]`}>Education and practical <br /> experience</h2>
      <p className=' mb-20 resume-desc opacity-20 translate-y-52'>Computer Science and Engineering student at IUBAT with a strong interest in software development, machine learning, artificial intelligence, and full-stack web applications. Passionate about building innovative solutions and continuously expanding technical expertise through academic projects and real-world experience.</p>
      <div className={`max-w-4xl mx-auto space-y-20 `}>
        {/* Work Experience Section */}


        {/* Education Section */}
        <section>
          <h2 className="text-4xl font-bold text-white mb-8">My education</h2>
          <div className="space-y-12">
            {education.map((item, index) => (
              <div key={index} className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-[200px_1fr] pb-12 border-b border-gray-600 gap-4 md:gap-8">
                <div className="text-gray-500">{item.period}</div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">{item.title}</h3>
                  <p className="text-gray-400 mb-2">Course by {item.institution}</p>
                  <p className="text-gray-500">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>



        {/* Tools Section */}
        <section ref={sectionRef}>
          <h2 className="text-4xl font-bold text-white mb-8">My favourite tools</h2>
          <div ref={containerRef} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {tools.map((tool, index) => (
              <div
                key={index}
                className="group tool-icon flex flex-col justify-between relative bg-[#1a1a1a] p-6 rounded-lg hover:bg-[#222222] transition-all duration-300"
              >
                {/* <tool.icon className="w-12 h-12 text-gray-400 group-hover:text-white transition-colors duration-300" /> */}
                <Image src={tool.icon} alt={tool.name} height={50} width={50} />
                <p className="mt-2 text-sm text-gray-500 group-hover:text-gray-300">{tool.name}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

export default Resume;