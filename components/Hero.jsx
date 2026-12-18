import dynamic from "next/dynamic";
import { useLanguage } from "@/contexts/LanguageContext";
import useDeferredCanvas from "@/utils/useDeferredCanvas";
import WhatsappIcon from "@/public/assets/icons/whatsapp.svg";
import ArrowIcon from "@/public/assets/icons/up-arrow.svg";
import RevealWords from "./RevealWords";
import styles from "./Hero.module.css";

const ComputersCanvas = dynamic(() => import("./canvas/Computers"), { ssr: false });

function HeroTitle({ greeting, name, isArabic }) {
  const length = (text) => isArabic ? text.trim().split(/\s+/).length : Array.from(text.replace(/\s/g, "")).length;
  const start = length(greeting);
  const total = start + length(name);

  return (
    <h1 className="text-4xl font-black leading-tight tracking-normal text-white sm:text-5xl lg:text-6xl" aria-label={`${greeting} ${name}`}>
      <span aria-hidden="true">
        <RevealWords text={greeting} isArabic={isArabic} total={total} />{" "}
        <span className="text-five"><RevealWords text={name} isArabic={isArabic} start={start} total={total} /></span>
      </span>
    </h1>
  );
}

function Hero({ loading, isMobile }) {
  const { t, isArabic } = useLanguage();
  const canvas = useDeferredCanvas();

  return (
    <section className="relative mx-auto flex w-full flex-col pt-28 sm:pt-32" dir={isArabic ? "rtl" : "ltr"}>
      <div data-hero-ready={!loading} className="relative z-10 mx-auto w-full max-w-5xl px-5 text-center sm:px-10">
        <HeroTitle greeting={t.hero.greeting} name={t.hero.name} isArabic={isArabic} />
        <p data-hero-copy className="mx-auto mt-5 max-w-3xl text-base leading-8 tracking-normal text-[#dfd9ff] sm:text-lg">
          {t.hero.description}
        </p>
        <div data-hero-actions className={styles.actions}>
          <a href="https://wa.me/201069033838" target="_blank" rel="noopener noreferrer"
            className={`${styles.button} ${styles.primary}`}>
            <WhatsappIcon aria-hidden="true" className={styles.whatsapp} />
            <span className={styles.label}>{t.hero.ctaPrimary}</span>
          </a>
          <a href="#projects"
            className={`${styles.button} ${styles.secondary}`}>
            <span className={styles.label}>{t.hero.ctaSecondary}</span>
            <ArrowIcon aria-hidden="true" className={`${styles.arrow} ${isArabic ? "-rotate-90" : "rotate-90"}`} />
          </a>
        </div>
      </div>
      <div ref={canvas.ref} className="relative mt-2 h-[240px] w-full sm:h-[300px] lg:h-[360px]">
        {!loading && canvas.ready && <ComputersCanvas isMobile={isMobile} active={canvas.visible} />}
      </div>
    </section>
  );
}

export default Hero;
