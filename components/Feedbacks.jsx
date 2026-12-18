import { useRef, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import ArrowIcon from "@/public/assets/icons/up-arrow.svg";
import ProjectReference from "./ProjectReference";
import styles from "./ClientSections.module.css";

export default function Feedbacks({ onOpenProject }) {
  const { t, direction } = useLanguage();
  const content = t.feedback;
  const hasDrafts = content.items.some((item) => item.draft);
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const rtl = direction === "rtl";

  const offset = (card, track) => {
    const edge = rtl ? "right" : "left";
    return card.getBoundingClientRect()[edge] - track.getBoundingClientRect()[edge];
  };

  const syncActive = ({ currentTarget: track }) => {
    const distances = Array.from(track.children, (card) => Math.abs(offset(card, track)));
    setActive(distances.indexOf(Math.min(...distances)));
  };

  const move = (step) => {
    const track = trackRef.current;
    const next = track?.children[active + step];
    if (next) track.scrollBy({ left: offset(next, track) });
  };

  return (
    <section id="feedback" dir={direction} aria-labelledby="feedback-title" className="relative px-5 py-16 sm:px-8 md:py-24">
      <div className="mx-auto max-w-[1160px]">
        <div data-reveal className="mb-8 max-w-3xl md:mb-12">
          <p className="sectionSubText">{content.eyebrow}</p>
          <h2 id="feedback-title" className="sectionHeadText mt-2">{content.title}</h2>
          {hasDrafts && <p className="mt-5 border-s-2 border-primary/50 ps-4 text-sm leading-7 text-ctnPrimaryLight dark:text-ctnPrimaryDark">{content.draftNotice}</p>}
        </div>

        <div ref={trackRef} id="feedback-track" onScroll={syncActive} className={styles.reviewTrack}>
          {content.items.map((item) => (
            <div
              key={item.projectName}
              className="min-w-0"
            >
              <article className={`${styles.review} flex h-full flex-col bg-bgSecondaryLight p-4 dark:bg-bgSecondaryDark sm:p-5`}>
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold leading-6 text-ctnPrimaryLight dark:text-ctnPrimaryDark">{item.name}</p>
                    <p className="text-xs leading-5 text-ctnSecondaryLight dark:text-ctnSecondaryDark">{item.role}</p>
                  </div>
                  <span aria-hidden="true" className="h-7 text-4xl leading-none text-primary/60">&ldquo;</span>
                </div>
                <blockquote className="flex-1 text-[13px] leading-6 text-ctnPrimaryLight dark:text-ctnPrimaryDark">{item.text}</blockquote>
                <div className="mt-4 border-t border-primary/15 pt-3">
                  <ProjectReference projectName={item.projectName} label={content.openProject} onOpenProject={onOpenProject} />
                </div>
              </article>
            </div>
          ))}
        </div>
        {content.items.length > 1 && (
          <div className={styles.reviewControls}>
            {[-1, 1].map((step) => (
              <button
                key={step}
                type="button"
                aria-label={step < 0 ? content.previousReview : content.nextReview}
                aria-controls="feedback-track"
                aria-disabled={!content.items[active + step]}
                onClick={() => move(step)}
                className={styles.reviewArrow}
              >
                <ArrowIcon aria-hidden="true" className={(step > 0) === rtl ? "-rotate-90" : "rotate-90"} />
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
