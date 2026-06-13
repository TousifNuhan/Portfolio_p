import About from "./components/About";
import Contact from "./components/Contact";
import Header from "./components/Header";
import Intro from "./components/Intro";
import { MobileNav } from "./components/MobileNav";
import Portfolio from "./components/Portfolio";
import Resume from "./components/Resume";
import SidebarProfile from "./components/SidebarProfile";

export default function Home() {
  return (
    <div className="py-7 px-6 lg:px-12">
      <div className="hidden lg:hidden md:block">
           <Header />
      </div>
      <main className="grid grid-cols-1 md:grid-cols-7  md:gap-32 lg:gap-0 items-center sm:items-start">
          <div className="col-span-1 md:mt-20 lg:mt-0 md:col-span-3 lg:col-span-2">
            <SidebarProfile   />
          </div>
          <div className="col-span-1 md:col-span-4 lg:col-span-5">
            <div className="md:hidden block lg:block">
            <Header />
            </div>
            <Intro />
            <Portfolio />
            <Resume />
            <About/>
            <Contact />
          </div>
      </main>
      <div className="block md:hidden">
        <MobileNav />
      </div>
    </div>
  );
}
