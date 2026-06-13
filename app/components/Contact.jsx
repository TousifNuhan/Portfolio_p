"use client";
import { Navigation, Sparkles } from "lucide-react";
import React, { useContext, useEffect, useRef } from "react";
import emailjs from "@emailjs/browser";
import toast, { Toaster } from "react-hot-toast";
import { observerContext } from "../SectionObserverProvider/SectionObserverProviderContext";
import { useInView } from "react-intersection-observer";
export default function Contact() {
  const form = useRef();
  const { setCurrentSection } = useContext(observerContext);
  const { ref, inView } = useInView({
    threshold: 0.8,
  });

  useEffect(() => {
    if (inView) {
      setCurrentSection("#contact");
    }
  }, [inView, setCurrentSection]);

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs
      .sendForm(
        `${process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID}`,
        `${process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID}`,
        form.current,
        {
          publicKey: `${process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY}`,
        }
      )
      .then(
        () => {
          toast("Message Has Been Send Successfullly!");
          form.current.reset();
        },
        (error) => {
          toast.error("Error Occured Try Again");
        }
      );
  };

  return (
    <div id="contact" ref={ref}>
      <div className="mx-auto  space-y-8 my-8 md:my-0">
        <div className="space-y-2">
          <div
            className={`flex contact-section items-center gap-3 text-sm w-fit px-3 py-2 rounded-full border border-gray-600 text-[#E9E9F1] `}
          >
            <Sparkles size={16} />
            <p className="font-semibold text-[#C7C6D3]">Contact</p>
          </div>
          <h1 className="md:text-4xl text-3xl font-bold bg-gradient-to-r from-pink-200 to-purple-300 bg-clip-text text-transparent">
            Let&apos;s make something awesome together!
          </h1>
        </div>

        <form ref={form} onSubmit={sendEmail} className="space-y-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <input
                type="text"
                name="name"
                placeholder="Your Name*"
                required
                className="w-full px-3 py-2 bg-[#111111] border border-zinc-800 rounded-md text-zinc-400 placeholder-zinc-600 focus:outline-none focus:bg-[#111111] focus:ring-1 focus:ring-gray-700"
              />
            </div>
            <div>
              <input
                type="text"
                name="company"
                placeholder="Company Name"
                className="w-full px-3 py-2 bg-[#111111] border border-zinc-800 rounded-md text-zinc-400 placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-gray-700 focus:bg-[#111111]"
              />
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <input
                type="email"
                name="email"
                placeholder="Email Address*"
                required
                className="w-full px-3 py-2 bg-[#111111] border border-zinc-800 rounded-md text-zinc-400 placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-gray-700 focus:bg-[#111111]"
              />
            </div>
            <div>
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number*"
                required
                className="w-full px-3 py-2 bg-[#111111] border border-zinc-800 rounded-md text-zinc-400 placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-gray-700 focus:bg-[#111111]"
              />
            </div>
          </div>

          <div>
            <textarea
              name="message"
              placeholder="A Few Words*"
              required
              className="w-full px-3 py-2 bg-[#111111] border border-zinc-800 rounded-md text-zinc-400 placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-gray-700 min-h-[150px] focus:bg-[#111111]"
            ></textarea>
          </div>

          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-300 via-purple-300 to-blue-300 rounded-full text-black font-bold hover:scale-[1.03] backface-invisible focus:outline-none"
          >
            Send Message
            <Navigation size={18} />
          </button>
        </form>
        <Toaster
          toastOptions={{
            className: "",
            style: {
              background: "#161616",
              border: "1px solid #C7C6D3",
              padding: "10px 16px 10px 16px",
              color: "#C7C6D3",
            },
          }}
          containerStyle={{
            top: 120,
            left: 50,
            bottom: 20,
            // right: 20,
          }}
        />
      </div>
    </div>
  );
}
