import localFont from "next/font/local";
import {Nunito} from "next/font/google"
import "./globals.css";
import SectionObserverProviderContext from "./SectionObserverProvider/SectionObserverProviderContext";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

const nunitoFont = Nunito({
  subsets : ["latin"],
})

export const metadata = {
  title: "Gazi's Portfolio",
  description: "Showcasing projects and skills as a Frontend Based Mern Stack Developer and Machine Learning Engineer.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        suppressHydrationWarning 
        className={` ${nunitoFont.className} antialiased bg-[#111111]`}
      >
        <SectionObserverProviderContext>
        {children}
      </SectionObserverProviderContext>
      </body>
    </html>
  );
}
