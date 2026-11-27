import About from "./components/About";
import Contact from "./components/Contact";
import Header from "./components/Header";
import Intro from "./components/Intro";
import { MobileNav } from "./components/MobileNav";
import Portfolio from "./components/Portfolio";
import Research from "./components/Research";
import Resume from "./components/Resume";

export default function Home() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl px-5 pb-28 pt-4 md:px-8 md:pb-16">
        <Intro />
        <Portfolio />
        <Research></Research>
        <Resume />
        <About />
        <Contact />
      </main>
      <div className="md:hidden">
        <MobileNav />
      </div>
    </>
  );
}