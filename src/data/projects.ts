/**
 * Editable portfolio project data for Amir Moradsaleh.
 * Note: All entries are clearly marked placeholder case-study templates.
 * No real clients, awards, or performance statistics have been fabricated.
 */

import { portfolioAssets } from './assets';

export interface ProjectCaseStudy {
  slug: string;
  number: string;
  title: string;
  category: string;
  year: string;
  statusNote: string;
  shortDescription: string;
  heroImage: string;
  heroImageAlt: string;
  aspectClass: string;
  gridSpanClass: string;
  offsetClass?: string;
  coordinates: string;
  overview: string;
  objectives: string[];
  creativeDirection: string;
  processSteps: {
    phase: string;
    title: string;
    detail: string;
  }[];
  interfacePreviewNotes: {
    label: string;
    caption: string;
    layoutType: 'editorial-grid' | 'commerce-ui' | 'spatial-browser' | 'dashboard-ui';
  }[];
  interactionDemo: {
    title: string;
    description: string;
    states: string[];
  };
  techStack: string[];
  outcome: string;
}

export const projects: ProjectCaseStudy[] = [
  {
    slug: 'digital-commerce',
    number: '01',
    title: 'DIGITAL COMMERCE',
    category: 'E-Commerce UI & Editorial Direction',
    year: '2026',
    statusNote: '',
    shortDescription:
      'A minimalist editorial e-commerce website interface balancing tactile product presentation, crisp Swiss typography, and frictionless variant selection.',
    heroImage: portfolioAssets.workDigitalCommerceUi,
    heroImageAlt:
      'Minimalist editorial e-commerce website interface displaying product photography, Swiss typography, color swatches, and a vermilion Add to Bag button',
    aspectClass: 'aspect-[16/10]',
    gridSpanClass: 'lg:col-span-7',
    coordinates: 'UI 01 · COMMERCE',
    overview:
      'An exploration of digital commerce stripped of promotional clutter. Instead of crowded retail templates, products are presented inside a calm editorial grid with instant variant feedback and streamlined purchase flows.',
    objectives: [
      'Establish an unhurried editorial storefront rhythm that highlights product craft.',
      'Unify imagery, specifications, variant swatches, and checkout inside one clean grid.',
      'Deliver instant client-side transitions across desktop and mobile viewports.',
    ],
    creativeDirection:
      'Grounded in Swiss editorial web typography, warm ivory paper surfaces, fine hairline dividers, and a high-intent vermilion accent reserved strictly for primary purchase actions.',
    processSteps: [
      {
        phase: '01 · Structure',
        title: 'Storefront Information Design',
        detail:
          'Mapped product discovery, collection filtering, and product detail screens into a clean 12-column responsive layout.',
      },
      {
        phase: '02 · Visual System',
        title: 'Design Tokens & Editorial Type Scale',
        detail:
          'Defined reusable pricing, variant swatch, and product card components with disciplined spacing and contrast.',
      },
      {
        phase: '03 · Interaction',
        title: 'Instant Variant & Bag Feedback',
        detail:
          'Prototyped zero-reload media crossfades and an inline slide-over shopping bag interaction.',
      },
    ],
    interfacePreviewNotes: [
      {
        label: 'View A — Product Detail Screen',
        caption: 'Split-screen layout pairing studio product imagery against tabular specs and instant add-to-bag controls.',
        layoutType: 'commerce-ui',
      },
      {
        label: 'View B — Collection Grid',
        caption: 'Filterable editorial catalog with restrained hairline framing and crisp hover preview states.',
        layoutType: 'editorial-grid',
      },
    ],
    interactionDemo: {
      title: 'Interactive Variant & Purchase State Preview',
      description:
        'Demonstrates immediate surface and state switching without jarring page reloads.',
      states: ['Default View', 'Variant Selected', 'Added to Bag'],
    },
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'GSAP ScrollTrigger', 'Design Tokens'],
    outcome:
      'A disciplined e-commerce interface system uniting editorial pacing, clear product hierarchy, and responsive interactive states.',
  },
];

export function getProjectBySlug(slug: string | undefined): ProjectCaseStudy | undefined {
  if (!slug) return undefined;
  return projects.find((project) => project.slug === slug);
}
