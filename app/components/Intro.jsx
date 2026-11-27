"use client";
import { DownloadIcon, Facebook, Github, LayoutGrid, Linkedin, MapPin } from "lucide-react";
import { FaXTwitter } from "react-icons/fa6";
import Image from "next/image";
import Link from "next/link";
import React, { useContext, useEffect } from "react";
import { useInView } from "react-intersection-observer";
import { observerContext } from "../SectionObserverProvider/SectionObserverProviderContext";
import useReveal from "./useReveal";

const socials = [
  { label: "GitHub", href: "https://github.com/TousifNuhan", icon: <Github size={18} /> },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/gazi-mubtasim-tousif-nuhan/", icon: <Linkedin size={18} /> },
  { label: "Facebook", href: "https://www.facebook.com/tousif.nuhan.2024", icon: <Facebook size={18} /> },
  { label: "X", href: "https://x.com/Tousif_Nuhan", icon: <FaXTwitter size={18} /> },
];

const Intro = () => {
  const scope = useReveal();
  const { setCurrentSection } = useContext(observerContext);
  const { ref, inView } = useInView({ threshold: 0.5 });

  useEffect(() => {
    if (inView) setCurrentSection("#home");
  }, [inView, setCurrentSection]);

  return (
    <div id="home" ref={ref} className="relative mt-28 scroll-mt-24">
      <div aria-hidden className="pointer-events-none absolute -left-24 -top-20 h-80 w-80 rounded-full bg-pink-300/20 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute right-0 top-32 h-72 w-72 rounded-full bg-purple-400/15 blur-[120px]" />

      <div ref={scope} className="relative grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h1 data-reveal className="font-display mt-7 text-5xl font-semibold leading-[1.05] tracking-tight text-[#F3E3E8] md:text-6xl lg:text-7xl">
            Gazi Mubtasim <br /> Tousif Nuhan
          </h1>

          <p data-reveal className="mt-6 max-w-xl text-lg leading-relaxed text-gray-400 md:text-xl">
            MERN stack developer and machine learning engineer building fast,
            responsive web apps and data-driven tools.
          </p>

          <p data-reveal className="mt-4 flex items-center gap-2 text-sm text-gray-500">
            <MapPin size={16} /> Dhaka, Bangladesh
          </p>

          <div data-reveal className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="#portfolio"
              className="flex items-center gap-3 text-nowrap rounded-full bg-gradient-to-r from-pink-300 via-purple-300 to-blue-300 px-6 py-3 font-bold text-black transition-transform duration-300 hover:scale-[1.03]"
            >
              View my work
              <LayoutGrid size={18} />
            </Link>
            <a
              href="/Gazi Mubtasim Tousif Nuhan_CV.pdf"
              download="Gazi Mubtasim Tousif Nuhan's CV"
              className="flex items-center gap-3 text-nowrap rounded-full border border-white/15 px-6 py-3 text-gray-300 transition-colors hover:border-white/30 hover:text-white"
            >
              Download CV
              <DownloadIcon size={18} />
            </a>
          </div>

          <ul data-reveal className="mt-8 flex gap-3">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-gray-400 transition-colors hover:border-pink-300/40 hover:text-white"
                >
                  {s.icon}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal className="mx-auto w-64 lg:w-full lg:max-w-sm">
          <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-pink-300/20 via-transparent to-blue-300/20 p-2">
            <Image
              alt="Gazi Mubtasim Tousif Nuhan"
              src="https://i.ibb.co.com/KpH6hzZ5/Nuhan-img.png"
              width={480}
              height={560}
              priority
              className="aspect-[6/7] w-full rounded-[1.5rem] object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Intro;