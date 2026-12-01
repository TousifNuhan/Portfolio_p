'use client'
import { useContext, useEffect } from 'react'
import Image from 'next/image'
import { useInView } from 'react-intersection-observer'
import { observerContext } from '../SectionObserverProvider/SectionObserverProviderContext'
import SectionHeading from './SectionHeading'
import useReveal from './useReveal'

const experience = [
  {
    period: "2024 - Present",
    title: "Frontend Developer Intern",
    org: "Squad Innovators",
    description: "Built and maintained web applications using React and Next.js, implementing responsive designs, functionality and RESTful APIs."
  },
  {
    period: "2022 - 2023",
    title: "WordPress Designer",
    org: "Freelance",
    description: "Designed responsive and interactive websites using WordPress."
  },
]

const education = [
  {
    period: "2022 - 2026",
    title: "BSc in Computer Science and Engineering",
    org: "International University of Business Agriculture and Technology",
    description: "Focused on software development, data structures, algorithms, artificial intelligence, machine learning and database systems, with hands-on experience building full-stack and AI-powered applications."
  },
  {
    period: "2023 - 2024",
    title: "Frontend Focused Full-Stack Development",
    org: "Programming Hero",
    description: "Comprehensive training in full-stack development using MERN stack technologies."
  },
  {
    period: "2023 - Present",
    title: "Frontend Development",
    org: "Self-taught and online resources",
    description: "Mastering modern web development technologies and best practices through hands-on projects and continuous learning."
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
  // fixed: this URL was two links stuck together
  { name: "GitHub", icon: "https://i.ibb.co.com/ZzTWvhQK/github-1.png" },
]

const certifications = [
  {
    date: 'Jul 2026',
    title: 'Web Application Development with Python, Level 4',
    issuer: 'National Skills Development Authority (NSDA), Bangladesh',
    duration: '360 hours',
    description: 'National Skills Certificate under the BNQF. Built Django applications with models, forms and user interfaces, and developed APIs with Django REST Framework.',
  },
  {
    date: 'Jul 2026',
    title: 'Web Design and Development for Freelancing, Level 3',
    issuer: 'National Skills Development Authority (NSDA), Bangladesh',
    duration: '360 hours',
    description: 'National Skills Certificate under the BNQF. Front-end development with HTML, CSS and JavaScript, plus image editing for web design.',
  },
  {
    date: 'Sep 2021',
    title: 'Graphic Design',
    issuer: 'BRAC Institute of Skills Development (BRAC ISD)',
    duration: '2 months',
    description: 'Training in Adobe Photoshop and Adobe Illustrator.',
  },
  {
    date: 'Dec 2019',
    title: 'Basic Course in Computer Office Application',
    issuer: 'Bangladesh Technical Education Board (National Skill Standard)',
    duration: '360 hours',
    description: 'Completed at East West Technical Institute, Dhaka. Microsoft Word, Excel and PowerPoint, with an A+ in the final exam.',
  },
]

function Timeline({ title, items }) {
  return (
    <section>
      <h3 data-reveal className="font-display mb-8 text-2xl font-semibold text-white md:text-3xl">{title}</h3>
      <ol className="ml-1 border-l border-white/10">
        {items.map((item) => (
          <li key={item.title} data-reveal className="relative pb-10 pl-8 last:pb-0">
            <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-pink-300 ring-4 ring-[#111111]" />
            <p className="text-sm text-gray-500">{item.period}</p>
            <h4 className="mt-1 text-xl font-semibold text-white">{item.title}</h4>
            <p className="mt-0.5 text-[#E1BAC5]">{item.org}</p>
            <p className="mt-3 max-w-2xl leading-relaxed text-gray-400">{item.description}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

const Resume = () => {
  const scope = useReveal()
  const { setCurrentSection } = useContext(observerContext)
  const { ref, inView } = useInView({ threshold: 0.25 })

  useEffect(() => {
    if (inView) setCurrentSection('#resume')
  }, [inView, setCurrentSection])

  return (
    <div ref={ref} id="resume" className="scroll-mt-10 bg-[#111111] py-20 text-gray-300">
      <div ref={scope}>
        <SectionHeading label="Resume">
          Education and practical <br /> experience
        </SectionHeading>
        <p data-reveal className="-mt-6 mb-20 max-w-2xl leading-relaxed text-gray-400">
          Computer Science and Engineering student at IUBAT with a strong interest in software development,
          machine learning, artificial intelligence, and full-stack web applications.
        </p>

        <div className="mx-auto max-w-4xl space-y-20">
          <Timeline title="Experience" items={experience} />
          <Timeline title="Education" items={education} />

          <section>
            <h3 data-reveal className="font-display mb-8 text-2xl font-semibold text-white md:text-3xl">
              Certifications
            </h3>
            <ul className="grid gap-4 md:grid-cols-2">
              {certifications.map((c) => (
                <li
                  key={c.title}
                  data-reveal
                  className="flex flex-col rounded-xl border border-white/10 bg-[#161616] p-5 transition-colors duration-300 hover:border-pink-300/30"
                >
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{c.date}</span>
                    <span className="rounded-full border border-white/10 px-2.5 py-1 text-gray-300">{c.duration}</span>
                  </div>
                  <h4 className="mt-3 text-lg font-semibold leading-snug text-white">{c.title}</h4>
                  <p className="mt-1 text-sm text-[#E1BAC5]">{c.issuer}</p>
                  <p className="mt-3 text-sm leading-relaxed text-gray-400">{c.description}</p>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 data-reveal className="font-display mb-8 text-2xl font-semibold text-white md:text-3xl">
              Tools I work with
            </h3>
            <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
              {tools.map((tool) => (
                <li
                  key={tool.name}
                  data-reveal
                  className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#161616] p-4 transition-colors duration-300 hover:border-pink-300/30 hover:bg-[#1c1c1c]"
                >
                  <Image src={tool.icon} alt="" height={32} width={32} className="h-8 w-8 object-contain" />
                  <span className="text-sm text-gray-300">{tool.name}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  )
}

export default Resume