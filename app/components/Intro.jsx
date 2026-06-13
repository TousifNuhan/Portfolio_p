"use client";
import { ArrowDown, DownloadIcon, LayoutGrid, Sparkles } from "lucide-react";
import Link from "next/link";
import React, { useContext, useEffect, useRef } from "react";
import "animate.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useInView } from "react-intersection-observer";
import { observerContext } from "../SectionObserverProvider/SectionObserverProviderContext";


const Intro = () => {
  gsap.registerPlugin(ScrollTrigger);
  const scrollRef = useRef(null);
  const { setCurrentSection } = useContext(observerContext);
  const { ref, inView } = useInView({
    threshold: 0.8,
  });

  useEffect(() => {
    if (inView) {
      setCurrentSection("#home");
    }
  }, [inView, setCurrentSection]);

  useEffect(() => {
    gsap.to(".section-title", {
      opacity: 1,
      y: 0,
      ease: "power1.inOut",
    });

    gsap.to(".designation", {
      opacity: 1,
      delay: 0.1,
      y: 0,
      ease: "power1.inOut",
    });

    const items = gsap.utils.toArray(scrollRef.current?.children);

    items.forEach((item) => {
      gsap.fromTo(
        item,
        {
          y: 50,
          opacity: 0.3,
        },
        {
          opacity: 1,
          y: 0,
          scrollTrigger: {
            trigger: item,
            start: "top 80%",
            end: "bottom 20%",
            onEnter: () => {
              gsap.to(item, {
                opacity: 1,
                stagger: 0.1,
                y: 0,
                ease: "power2.inOut",
              });
            },
            onLeaveBack: () => {
              gsap.to(item, {
                opacity: 0.3,
                y: 50,
              });
            },
          },
        },
      );
    });
  }, []);

  return (
    <div id="home" ref={ref} className="mt-24 scroll-mt-24">
      <div className="flex section-title opacity-30 translate-y-10 items-cent gap-3 text-sm w-fit px-3 py-2 rounded-full border border-gray-600 text-[#E9E9F1]">
        <Sparkles size={16} />
        <p className="font-semibold text-[#C7C6D3]">Let&apos;s meet!</p>
      </div>
      <h2 className="text-6xl mt-7 designation opacity-30 translate-y-10 font-semibold text-[#E1BAC5]">
        I&apos;m <br /> Gazi Mubtasim Tousif Nuhan <br />
        MERN Stack Developer & Machine Learning Engineer.
      </h2>
      <div className="flex items-center justify-between mt-10">
        <div ref={scrollRef} className="flex gap-3 items-center ">
          <Link
            href={"#portfolio"}
            className="flex text-nowrap items-center gap-3 px-4 py-2 w-fit border border-gray-600 rounded-full text-white"
          >
            My Works
            <LayoutGrid size={20} />
          </Link>
          <a
            href={"/Gazi Mubtasim Tousif Nuhan_CV.pdf"}
            download="Gazi Mubtasim Tousif Nuhan's CV"
            className="flex items-center text-nowrap gap-3 px-4 py-2 w-fit  rounded-full text-gray-400 hover:text-white"
          >
            Download CV
            <DownloadIcon size={20} />
          </a>
        </div>

        <Link href={"#portfolio"} className="hidden lg:block">
          <div className="relative h-32 w-32 cursor-pointer">
            {/* Circular rotating text */}
            <div className="relative h-32 w-32  rounded-full flex items-center justify-center">
              {/* Circular rotating text */}
              <svg
                className="absolute inset-0 h-full w-full"
                viewBox="0 0 100 100"
              >
                <path
                  id="textCircle"
                  d="M50,15 a35,35 0 1,1 0,70 a35,35 0 1,1 0,-70"
                  fill="none"
                />
                <text className="text-[9px] uppercase tracking-[0.32em] fill-white">
                  <textPath href="#textCircle" startOffset="0">
                    Scroll For More • Scroll For More •
                  </textPath>
                </text>
              </svg>

              {/* Center arrow */}
              <ArrowDown className="h-6 w-6 text-white " />
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Intro;
