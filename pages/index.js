import { useEffect, useState } from "react";
import Head from "next/head";

import {
  About,
  BuildWithUs,
  Contact,
  Experience,
  Feedbacks,
  Hero,
  Navbar,
  Works,
} from "@/components";
import HeroBackground from "@/components/HeroBackground";
import EarthContainer from "@/components/EarthContainer";
import PlayerContainer from "@/components/PlayerContainer";
import Services from "@/components/Services";
import TrustBar from "@/components/TrustBar";
import ProjectDemos from "@/components/ProjectDemos";
import WhyMe from "@/components/WhyMe";
import { projects } from "@/constants";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { useLanguage } from "@/contexts/LanguageContext";
import dynamic from "next/dynamic";
import useDeferredCanvas from "@/utils/useDeferredCanvas";
import usePortfolioReveals from "@/utils/usePortfolioReveals";
const StarsCanvas = dynamic(() => import("@/components/canvas/Stars"), { ssr: false });

function App({ loading }) {
  const { t } = useLanguage();
  const [selectedProjectIndex, setSelectedProjectIndex] = useState(null);
  const openProject = (name) => {
    const index = projects.findIndex((project) => project.name === name);
    if (index >= 0) setSelectedProjectIndex(index);
  };
  const contactCanvas = useDeferredCanvas();
  const revealRoot = usePortfolioReveals();

  const [isMobile, setIsMobile] = useState(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 768px)");
    setIsMobile(mediaQuery.matches);

    const handleMediaQueryChange = (event) => {
      setIsMobile(event.matches);
    };

    mediaQuery.addEventListener("change", handleMediaQueryChange);

    return () => {
      mediaQuery.removeEventListener("change", handleMediaQueryChange);
    };
  }, []);

  return (
    <>
      <Head>
        <title>{t.meta.title}</title>
        <meta name="description" content={t.meta.description} key="desc" />
        <meta property="og:title" content={t.meta.title} />
        <meta property="og:description" content={t.meta.description} />
        <meta property="twitter:title" content={t.meta.title} />
        <meta property="twitter:description" content={t.meta.description} />
      </Head>
      <main ref={revealRoot} className="relative z-0 w-full h-full">
      <div className=" bg-cover bg-no-repeat bg-center">
        <Navbar />
        <HeroBackground />
        <Hero loading={loading} isMobile={isMobile} />
      </div>
      <section className="relative z-0 flex md:flex-row flex-col-reverse w-full h-full overflow-hidden bg-bgPrimaryLight dark:bg-bgPrimaryDark">
        <About />
        {isMobile === false && <PlayerContainer isMobile={isMobile} />}
      </section>
      <TrustBar />
      <Services />
      <ProjectDemos />
      <Experience />
      <Works selectedIndex={selectedProjectIndex} onSelectProject={setSelectedProjectIndex} />
      <WhyMe onOpenProject={openProject} />
      <BuildWithUs />
      <Feedbacks onOpenProject={openProject} />
      <section ref={contactCanvas.ref} className="relative z-0 flex md:flex-row justify-between flex-col-reverse w-full h-full overflow-x-hidden sm:p-8 p-2 pb-8">
        <Contact />
        <EarthContainer isMobile={isMobile} />
        {contactCanvas.ready && <StarsCanvas active={contactCanvas.visible} />}
      </section>
      <Footer />
      <WhatsAppButton />
      </main>
    </>
  );
}

export default App;
