'use client'
import { useContext, useEffect } from 'react'
import { Check, MapPin } from 'lucide-react'
import { useInView } from 'react-intersection-observer'
import { observerContext } from '../SectionObserverProvider/SectionObserverProviderContext'
import SectionHeading from './SectionHeading'
import useReveal from './useReveal'

const ME = 'Gazi Mubtasim Tousif Nuhan'

// Add `pdf: '/papers/your-file.pdf'` (file in /public/papers) or `link: 'https://...'`
// to any paper once you're allowed to share it. A "Read paper" link appears automatically.
// When a paper is officially published, also add `published: true` to tick the last step.
const papers = [
  {
    title: 'Robust Ransomware Detection Through Cross-Family Evaluation and Behavioral Feature Analysis',
    venue: 'IEEE CSDE 2026',
    place: "Cox's Bazar, Bangladesh",
    date: '1–3 Nov 2026',
    role: 'First author',
    authors: [ME, 'Md Alomgir Hossain', 'Md Sajjad Hossain', 'Afsana Akter', 'Soyad Adnan Hossain Pranto', 'Shahi Pervez Pulok'],
    summary:
      'Most ransomware detectors are tested on families they have already seen. This paper tests seven classifiers on 15,638 Windows samples using cross-family and leave-one-family-out evaluation.',
    result:
      'Gradient Boosting lost only 1.8 F1 points on unseen families. Static features caught 16% of them, while dynamic behavioral features caught 95%.',
    tags: ['Cybersecurity', 'Machine Learning', 'Explainable AI'],
  },
  {
    title: 'An Explainable AI-Based Framework for Cardiovascular Disease Detection and Risk Prediction Using Machine Learning',
    venue: 'IEEE CSDE 2026',
    place: "Cox's Bazar, Bangladesh",
    date: '1–3 Nov 2026',
    role: 'First author',
    authors: [ME, 'Md Alomgir Hossain', 'Md Sajjad Hossain', 'Soyad Adnan Hossain Pranto', 'Abdullahi Saylici Hussein'],
    summary:
      'One pipeline that both detects heart disease and predicts a continuous risk score from the same 1,035-patient dataset. It fixes a target-leakage flaw in earlier work and explains predictions with SHAP and LIME.',
    result:
      'ExtraTrees reached 97.65% cross-validated accuracy, and Linear Regression was the best risk-score model (CV R² 0.979).',
    tags: ['Healthcare AI', 'ExtraTrees', 'SHAP & LIME'],
  },
  {
    title: 'Company-Specific Deep Learning Models for Next-Day Stock Price Prediction: A Comparative Study',
    venue: 'IEEE CSDE 2026',
    place: "Cox's Bazar, Bangladesh",
    date: '1–3 Nov 2026',
    role: 'Co-author',
    authors: ['Md Sajjad Hossain', 'Md Hasibul Islam', ME],
    summary:
      'A controlled comparison of GRU, CNN-GRU, CNN-LSTM and an Encoder-only Transformer, each trained separately on 14 Dhaka Stock Exchange companies using daily data from 2012 to 2025.',
    result:
      'The Transformer had the lowest error for 10 of 14 companies and GRU for the other four. Directional accuracy stayed below 50% for nine companies.',
    tags: ['Deep Learning', 'Time Series', 'Dhaka Stock Exchange'],
  },
  {
    title: 'Design and Implementation of a Cost-Effective Multi-Sensor Smart Helmet for a Real-Time Rider Safety Monitoring System',
    venue: 'BIDA 2026',
    place: 'Bengaluru, India',
    date: '11–12 Apr 2026',
    role: 'Co-author',
    authors: ['Nishat Salsabil Anisha', 'Md Alomgir Hossain', 'Ariful Haque Minhaj', 'Farhatul Hasan Shahil', 'Amena Afrin Alo', ME, 'Md Sajjad Hossain', 'Sadia Sultana Deya', 'Afsana Akter', 'Jannatul Ferdusi Tania'],
    summary:
      'An Arduino-based helmet that detects crashes, alcohol, overheating, fatigue and helmet use, then sends the rider’s GPS location by SMS. All processing happens on the device, so it works without internet.',
    result:
      '95.4% overall accuracy with a 166 ms response time, at about 6,459 BDT in parts. Tested in the lab only.',
    tags: ['Embedded Systems', 'IoT', 'Road Safety'],
  },
]

function Status({ published = false }) {
  const steps = [
    { label: 'Accepted', done: true },
    { label: 'Presented', done: true },
    { label: 'Published', done: published },
  ]
  return (
    <ol className="space-y-2 text-xs">
      {steps.map((step) => (
        <li key={step.label} className="flex items-center gap-2.5">
          <span
            className={`flex h-4 w-4 items-center justify-center rounded-full ${
              step.done
                ? 'bg-emerald-400/15 text-emerald-400'
                : 'border border-dashed border-white/25'
            }`}
          >
            {step.done && <Check size={10} strokeWidth={3} />}
          </span>
          <span className={step.done ? 'text-gray-300' : 'text-gray-500'}>{step.label}</span>
        </li>
      ))}
    </ol>
  )
}

function Authors({ list }) {
  return (
    <p className="mt-4 text-sm text-gray-500">
      {list.map((a, i) => (
        <span key={a}>
          {a === ME ? <strong className="font-semibold text-gray-300">{a}</strong> : a}
          {i < list.length - 1 ? ', ' : ''}
        </span>
      ))}
    </p>
  )
}

export default function Research() {
  const scope = useReveal()
  const { setCurrentSection } = useContext(observerContext)
  const { ref, inView } = useInView({ threshold: 0.25 })

  useEffect(() => {
    if (inView) setCurrentSection('#research')
  }, [inView, setCurrentSection])

  return (
    <section ref={ref} id="research" className="mt-24 scroll-mt-24">
      <div ref={scope}>
        <SectionHeading label="Research">
          Publications
        </SectionHeading>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {papers.map((p) => (
            <article key={p.title} data-reveal className="grid gap-5 py-9 md:grid-cols-[190px_1fr] md:gap-10">
              <div className="space-y-3 text-sm">
                <p className="font-semibold text-[#E1BAC5]">{p.venue}</p>
                {(p.place || p.date) && (
                  <p className="flex items-start gap-2 text-gray-500">
                    <MapPin size={14} className="mt-0.5 shrink-0" />
                    <span>
                      {p.place}
                      {p.place && p.date ? <br /> : null}
                      {p.date}
                    </span>
                  </p>
                )}
                <Status published={p.published} />
                <p className="text-gray-500">{p.role}</p>
              </div>

              <div>
                <h3 className="font-display text-xl font-semibold leading-snug text-[#F3E3E8] md:text-2xl">{p.title}</h3>
                <p className="mt-3 max-w-2xl leading-relaxed text-gray-400">{p.summary}</p>
                <p className="mt-3 max-w-2xl leading-relaxed text-gray-300">
                  <span className="font-semibold text-white">Key result: </span>
                  {p.result}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <li key={t} className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-300">
                      {t}
                    </li>
                  ))}
                </ul>

                <Authors list={p.authors} />

                {(p.pdf || p.link) && (
                  <a
                    href={p.pdf || p.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-block font-medium text-pink-300 hover:text-pink-200"
                  >
                    Read paper
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}