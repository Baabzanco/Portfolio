import React, { useEffect, useId, useRef } from 'react';
import gsap from 'gsap';
import { ArrowUp } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { siteConfig } from '../../data/siteConfig';
import { useSmoothScroll } from '../animations/SmoothScroll';
import { RegistrationMark } from './GridSystem';
import { buildCompoundTextPath } from '../graphics/UnifiedSvgType';

const FOOTER_WORDMARK_PATH = buildCompoundTextPath('AMIR MORADSALEH', {
  x: 600,
  y: 55,
  capHeight: 120,
  letterGap: 10,
  wordGap: 36,
  align: 'center',
});

export const Footer: React.FC = () => {
  const uid = useId().replace(/:/g, '');
  const inkFilterId = `footer-ink-filter-${uid}`;
  const inkMaskId = `footer-ink-mask-${uid}`;
  const wordmarkPathId = `footer-wordmark-path-${uid}`;

  const wordmarkRef = useRef<SVGSVGElement | null>(null);
  const blotMainRef = useRef<SVGCircleElement | null>(null);
  const blotTrailRef = useRef<SVGCircleElement | null>(null);
  const blotAccentRef = useRef<SVGCircleElement | null>(null);

  const location = useLocation();
  const navigate = useNavigate();
  const { scrollTo, reducedMotion } = useSmoothScroll();

  useEffect(() => {
    const svg = wordmarkRef.current;
    const main = blotMainRef.current;
    const trail = blotTrailRef.current;
    const accent = blotAccentRef.current;
    if (!svg || !main || !trail || !accent) return;

    if (reducedMotion) {
      main.setAttribute('cx', '600');
      main.setAttribute('cy', '115');
      main.setAttribute('r', '640');
      return;
    }

    let isHovered = false;
    const target = { x: 600, y: 115 };
    const current = {
      mainX: 600,
      mainY: 115,
      trailX: 600,
      trailY: 115,
      accentX: 600,
      accentY: 115,
      mainR: 0,
      trailR: 0,
      accentR: 0,
    };

    const toSvgCoords = (clientX: number, clientY: number) => {
      const rect = svg.getBoundingClientRect();
      if (!rect.width || !rect.height) return { x: 600, y: 115 };
      const x = ((clientX - rect.left) / rect.width) * 1200;
      const y = ((clientY - rect.top) / rect.height) * 230;
      return { x, y };
    };

    const handleMove = (e: PointerEvent) => {
      const coords = toSvgCoords(e.clientX, e.clientY);
      if (!isHovered) {
        isHovered = true;
        current.mainX = coords.x;
        current.mainY = coords.y;
        current.trailX = coords.x;
        current.trailY = coords.y;
        current.accentX = coords.x;
        current.accentY = coords.y;
      }
      target.x = coords.x;
      target.y = coords.y;
    };

    const handleEnter = (e: PointerEvent) => {
      const coords = toSvgCoords(e.clientX, e.clientY);
      isHovered = true;
      target.x = coords.x;
      target.y = coords.y;
      current.mainX = coords.x;
      current.mainY = coords.y;
      current.trailX = coords.x;
      current.trailY = coords.y;
      current.accentX = coords.x;
      current.accentY = coords.y;
    };

    const handleLeave = () => {
      isHovered = false;
    };

    const tick = () => {
      const targetMainR = isHovered ? 175 : 0;
      const targetTrailR = isHovered ? 125 : 0;
      const targetAccentR = isHovered ? 92 : 0;

      current.mainX += (target.x - current.mainX) * 0.22;
      current.mainY += (target.y - current.mainY) * 0.22;

      current.trailX += (target.x - 42 - current.trailX) * 0.1;
      current.trailY += (target.y + 12 - current.trailY) * 0.1;

      current.accentX += (target.x + 36 - current.accentX) * 0.15;
      current.accentY += (target.y - 10 - current.accentY) * 0.15;

      current.mainR += (targetMainR - current.mainR) * 0.14;
      current.trailR += (targetTrailR - current.trailR) * 0.11;
      current.accentR += (targetAccentR - current.accentR) * 0.13;

      main.setAttribute('cx', current.mainX.toFixed(2));
      main.setAttribute('cy', current.mainY.toFixed(2));
      main.setAttribute('r', Math.max(0, current.mainR).toFixed(2));

      trail.setAttribute('cx', current.trailX.toFixed(2));
      trail.setAttribute('cy', current.trailY.toFixed(2));
      trail.setAttribute('r', Math.max(0, current.trailR).toFixed(2));

      accent.setAttribute('cx', current.accentX.toFixed(2));
      accent.setAttribute('cy', current.accentY.toFixed(2));
      accent.setAttribute('r', Math.max(0, current.accentR).toFixed(2));
    };

    gsap.ticker.add(tick);
    svg.addEventListener('pointermove', handleMove);
    svg.addEventListener('pointerenter', handleEnter);
    svg.addEventListener('pointerleave', handleLeave);

    return () => {
      gsap.ticker.remove(tick);
      svg.removeEventListener('pointermove', handleMove);
      svg.removeEventListener('pointerenter', handleEnter);
      svg.removeEventListener('pointerleave', handleLeave);
    };
  }, [reducedMotion]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate(`/${href}`);
      return;
    }
    scrollTo(href, { offset: -64 });
  };

  return (
    <footer className="relative z-10 bg-[#F2F1E9] text-[#252522]">
      {/* Upper Digital Editorial Index Grid */}
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 py-14 lg:py-16 border-b border-[#C9C8BE]">
        <div className="grid grid-cols-12 gap-8 lg:gap-10">
          {/* Col 1: Identity & Statement */}
          <div className="col-span-12 lg:col-span-4">
            <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#77776F]">
              <RegistrationMark accent />
              <span>10 · Digital Index</span>
            </div>
            <p className="mt-4 font-display text-lg font-semibold tracking-[0.04em] text-[#252522]">
              {siteConfig.brand.name}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#77776F]">
              {siteConfig.brand.role}. Crafting expressive visual systems, motion choreography, and interactive websites.
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div className="col-span-6 sm:col-span-4 lg:col-span-3">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#77776F]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.navigation.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    data-cursor="link"
                    className="text-[#252522] hover:text-[#F04427] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Social Placeholders */}
          <div className="col-span-6 sm:col-span-4 lg:col-span-3">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#77776F]">
              Channels
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.contact.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    onClick={(e) => handleNavClick(e, social.href)}
                    data-cursor="link"
                    className="inline-flex items-baseline gap-2 text-[#252522] hover:text-[#F04427] transition-colors"
                  >
                    <span>{social.label}</span>
                    <span className="font-mono text-[10px] text-[#77776F]">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Direct Contact + Back to Top */}
          <div className="col-span-12 sm:col-span-4 lg:col-span-2 flex flex-col justify-between items-start lg:items-end">
            <div className="lg:text-right">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#77776F]">
                Direct
              </h3>
              <a
                href={`mailto:${siteConfig.contact.emailPlaceholder}`}
                data-cursor="link"
                className="mt-4 inline-block text-sm text-[#252522] hover:text-[#F04427] transition-colors break-all"
              >
                {siteConfig.contact.emailPlaceholder}
              </a>
            </div>

            <button
              type="button"
              onClick={() => scrollTo(0, { offset: 0 })}
              data-cursor="link"
              className="mt-8 inline-flex items-center gap-2 border border-[#C9C8BE] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#252522] hover:border-[#252522] hover:bg-[#252522] hover:text-[#F2F1E9] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Signature Oversized Outlined Editorial Wordmark with Organic Ink Reveal */}
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 pt-8 pb-6">
        <div className="border border-[#C9C8BE] bg-[#E8E7DE]/35 px-2 sm:px-4 py-4 sm:py-6 overflow-hidden">
          <svg
            ref={wordmarkRef}
            viewBox="0 0 1200 230"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            data-cursor="ink"
            className="w-full h-auto select-none cursor-crosshair"
            role="img"
            aria-label="AMIR MORADSALEH oversized outlined typography wordmark with interactive cursor ink reveal"
          >
            <defs>
              <filter
                id={inkFilterId}
                filterUnits="userSpaceOnUse"
                x="-80"
                y="-80"
                width="1360"
                height="390"
              >
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.022"
                  numOctaves="3"
                  seed="19"
                  result="noise"
                />
                <feDisplacementMap
                  in="SourceGraphic"
                  in2="noise"
                  scale="34"
                  xChannelSelector="R"
                  yChannelSelector="G"
                  result="displaced"
                />
                <feGaussianBlur in="displaced" stdDeviation="6" />
              </filter>

              <mask
                id={inkMaskId}
                maskUnits="userSpaceOnUse"
                x="0"
                y="0"
                width="1200"
                height="230"
              >
                <g filter={`url(#${inkFilterId})`}>
                  <circle ref={blotMainRef} cx="600" cy="115" r="0" fill="white" />
                  <circle ref={blotTrailRef} cx="600" cy="115" r="0" fill="white" />
                  <circle ref={blotAccentRef} cx="600" cy="115" r="0" fill="white" />
                </g>
              </mask>

              {/* Single unified compound vector path for AMIR MORADSALEH */}
              <path
                id={wordmarkPathId}
                d={FOOTER_WORDMARK_PATH.d}
                fillRule="evenodd"
              />
            </defs>

            {/* Fine editorial typography cap-height and baseline grid lines */}
            <g stroke="#C9C8BE" strokeWidth="0.8">
              <line x1="16" y1="55" x2="1184" y2="55" strokeDasharray="3 4" />
              <line x1="16" y1="175" x2="1184" y2="175" />
              <line x1="16" y1="115" x2="1184" y2="115" strokeDasharray="2 6" />
            </g>

            {/* Layer 1: Single-Piece Outlined Editorial Wordmark (zero internal seams) */}
            <use
              href={`#${wordmarkPathId}`}
              fill="none"
              stroke="#252522"
              strokeWidth="1.35"
              strokeLinejoin="miter"
            />

            {/* Layer 2: Organic Ink-Filled Letterforms revealed inside cursor mask */}
            <g mask={`url(#${inkMaskId})`}>
              <use href={`#${wordmarkPathId}`} fill="#252522" />
              <line x1="34" y1="175" x2="1166" y2="175" stroke="#F04427" strokeWidth="3" />
            </g>
          </svg>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="mt-5 pb-4 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] text-[#77776F]">
          <span>
            © {siteConfig.brand.year} {siteConfig.brand.name}. All rights reserved.
          </span>
          <span>
            FROM WIREFRAME TO EXPERIENCE · DIGITAL PORTFOLIO
          </span>
        </div>
      </div>
    </footer>
  );
};
