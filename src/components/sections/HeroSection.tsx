import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight } from 'lucide-react';
import { TextReveal } from '../animations/TextReveal';
import { HeroBrowserWireframe } from '../graphics/DigitalInterfaceGraphics';
import { RegistrationMark } from '../layout/GridSystem';
import { useSmoothScroll } from '../animations/SmoothScroll';
import { useLanguage } from '../../i18n/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const visualFrameRef = useRef<HTMLDivElement | null>(null);
  const wireframeLayerRef = useRef<HTMLDivElement | null>(null);
  const renderLayerRef = useRef<HTMLDivElement | null>(null);
  const renderIntroRef = useRef<HTMLDivElement | null>(null);
  const metaRailRef = useRef<HTMLDivElement | null>(null);
  const ctaGroupRef = useRef<HTMLDivElement | null>(null);

  const [renderImgError, setRenderImgError] = useState(false);
  const { scrollTo, reducedMotion } = useSmoothScroll();
  const { t } = useLanguage();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const mm = gsap.matchMedia();

    // 1. Progressive mount drawing sequence (conflict-free with scroll scrub)
    const introCtx = gsap.context(() => {
      const drawLines = section.querySelectorAll<SVGGeometryElement>('.hero-draw-line');
      drawLines.forEach((line) => {
        const length = line.getTotalLength ? line.getTotalLength() : 280;
        gsap.set(line, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
      });

      const introTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      if (metaRailRef.current) {
        introTl.fromTo(
          metaRailRef.current,
          { opacity: 0, y: -10 },
          { opacity: 1, y: 0, duration: 0.65 },
          0.08
        );
      }

      if (drawLines.length) {
        introTl.to(
          drawLines,
          {
            strokeDashoffset: 0,
            duration: 1.45,
            stagger: 0.028,
            ease: 'power2.inOut',
          },
          0.16
        );
      }

      const annotations = section.querySelectorAll('.hero-annotation');
      if (annotations.length) {
        introTl.fromTo(
          annotations,
          { opacity: 0 },
          { opacity: 1, duration: 0.6, stagger: 0.08 },
          0.95
        );
      }

      const marker = section.querySelector('.hero-marker');
      if (marker) {
        introTl.fromTo(
          marker,
          { opacity: 0, scale: 0.55, transformOrigin: '234px 370px' },
          { opacity: 1, scale: 1, duration: 0.7, ease: 'back.out(1.6)' },
          1.12
        );
      }

      if (ctaGroupRef.current) {
        introTl.fromTo(
          ctaGroupRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.75 },
          0.72
        );
      }

      // Subtle preview of the finished digital interface behind the wireframe on load
      if (renderIntroRef.current) {
        introTl.fromTo(
          renderIntroRef.current,
          { opacity: 0.5, clipPath: 'inset(0% 0% 100% 0%)' },
          { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 1.25, ease: 'power3.out' },
          0.78
        );
      }
    }, sectionRef);

    // 2. Pinned scroll-choreographed transformation:
    // Keeps the Hero (and its adjacent typographic column) fixed until the
    // wireframe-to-live-website reveal completes, then releases normal scroll.
    mm.add(
      {
        isDesktop: '(min-width: 1024px)',
        isMobile: '(max-width: 1023px)',
      },
      (context) => {
        const isDesktop = Boolean(context.conditions?.isDesktop);
        const pinTrigger = isDesktop ? section : visualFrameRef.current || section;

        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: pinTrigger,
            start: isDesktop ? 'top top' : 'center center',
            end: isDesktop ? '+=115%' : '+=70%',
            pin: true,
            pinSpacing: true,
            scrub: 0.6,
            anticipatePin: 1,
          },
        });

        if (renderLayerRef.current) {
          scrollTl.fromTo(
            renderLayerRef.current,
            {
              opacity: 0.24,
              clipPath: 'inset(0% 0% 48% 0%)',
              scale: 1,
            },
            {
              opacity: 1,
              clipPath: 'inset(0% 0% 0% 0%)',
              scale: 1.03,
              duration: 0.86,
              ease: 'none',
            },
            0
          );
        }

        if (wireframeLayerRef.current) {
          scrollTl.fromTo(
            wireframeLayerRef.current,
            {
              opacity: 1,
              yPercent: 0,
              scale: 1,
            },
            {
              opacity: 0.16,
              yPercent: -3,
              scale: 1.02,
              duration: 0.86,
              ease: 'none',
            },
            0
          );
        }

        // Brief hold at 100% completion before unpinning so the finished frame settles cleanly
        scrollTl.to({}, { duration: 0.14 });
      }
    );

    return () => {
      mm.revert();
      introCtx.revert();
    };
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative z-10 pt-14 lg:pt-16 lg:min-h-[100svh] lg:flex lg:flex-col border-b border-[#C9C8BE]"
    >
      {/* Top editorial metadata rail */}
      <div
        ref={metaRailRef}
        className="border-b border-[#C9C8BE] bg-[#F2F1E9]/70"
      >
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-12 items-center gap-y-2 py-3 text-xs">
            <div className="col-span-12 flex items-center gap-3">
              <RegistrationMark accent />
              <span className="font-mono text-[11px] text-[#252522] tracking-[0.06em]">
                {t.brand.role}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main asymmetric Hero editorial grid */}
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 lg:flex-1 lg:flex">
        <div className="grid grid-cols-12 items-stretch w-full">
          {/* Start Typographic Column */}
          <div className="col-span-12 lg:col-span-6 flex flex-col justify-between py-10 sm:py-14 lg:py-16 lg:pe-10 lg:border-e lg:border-[#C9C8BE]">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#77776F] mb-5">
                {t.hero.eyebrow}
              </p>

              <TextReveal
                as="h1"
                trigger="mount"
                delay={0.25}
                stagger={0.05}
                text={t.hero.headline}
                highlightWords={t.hero.highlightWords}
                className="font-display text-[2.35rem] sm:text-[3.4rem] lg:text-[4.1rem] xl:text-[4.85rem] font-semibold leading-[0.96] tracking-[-0.03em] text-[#252522]"
              />

              <p className="mt-7 max-w-xl text-[15px] sm:text-base leading-[1.65] text-[#77776F]">
                {t.hero.supportingText}
              </p>
            </div>

            {/* CTAs + Scroll Prompt */}
            <div ref={ctaGroupRef} className="mt-10 lg:mt-14 pt-8 border-t border-[#C9C8BE]">
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => scrollTo('#work', { offset: -64 })}
                  data-cursor="link"
                  className="inline-flex items-center gap-3 bg-[#F04427] px-6 py-3.5 text-xs font-mono font-medium tracking-[0.1em] text-white hover:bg-[#252522] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowDownRight className="h-4 w-4 rtl:-scale-x-100" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollTo('#contact', { offset: -64 })}
                  data-cursor="link"
                  className="inline-flex items-center gap-2 border border-[#252522] px-6 py-3.5 text-xs font-mono font-medium tracking-[0.1em] text-[#252522] hover:bg-[#252522] hover:text-[#F2F1E9] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{t.hero.secondaryCta}</span>
                </button>
              </div>

              <div className="mt-8 flex items-center justify-end gap-4 font-mono text-[11px] tracking-[0.08em] text-[#77776F]">
                <button
                  type="button"
                  onClick={() => scrollTo('#philosophy', { offset: -64 })}
                  data-cursor="link"
                  className="inline-flex items-center gap-2 text-[#252522] hover:text-[#F04427] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{t.hero.scrollCta}</span>
                  <span aria-hidden="true">↓</span>
                </button>
              </div>
            </div>
          </div>

          {/* End Digital Interface Wireframe -> Live Website Composition */}
          <div className="col-span-12 lg:col-span-6 py-8 lg:py-12 lg:ps-10 flex flex-col justify-between">
            <div
              ref={visualFrameRef}
              dir="ltr"
              className="relative w-full aspect-[16/10] lg:aspect-auto lg:h-full min-h-[300px] sm:min-h-[380px] border border-[#C9C8BE] bg-[#E8E7DE]/60 overflow-hidden"
            >
              {/* Underlying finished website interface composition — progressively unveiled on scroll */}
              <div
                ref={renderLayerRef}
                className="absolute inset-0 will-change-transform"
              >
                <div ref={renderIntroRef} className="h-full w-full">
                  {!renderImgError ? (
                    <img
                      src={t.hero.image}
                      alt={t.hero.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setRenderImgError(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="h-full w-full ui-canvas-grid bg-[#E8E7DE]" />
                  )}
                </div>
              </div>

              {/* Foreground original SVG browser & interface wireframe */}
              <div
                ref={wireframeLayerRef}
                className="relative z-10 h-full w-full p-2 sm:p-4 will-change-transform"
              >
                <HeroBrowserWireframe />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
