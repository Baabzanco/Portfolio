import { portfolioAssets } from '../data/assets';
import type { CapabilityItem, ChallengeItem, ProcessStage } from '../data/siteConfig';
import type { ProjectCaseStudy } from '../data/projects';

export type Language = 'en' | 'fa';

export interface SiteDictionary {
  meta: {
    title: string;
    description: string;
  };
  brand: {
    name: string;
    role: string;
    primaryStatement: string;
    supportingStatement: string;
    availability: string;
    location: string;
    year: string;
  };
  nav: {
    items: { label: string; href: string }[];
    cta: string;
    ctaMobile: string;
    openMenu: string;
    closeMenu: string;
    switchToFa: string;
    switchToEn: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    highlightWords: string[];
    supportingText: string;
    primaryCta: string;
    secondaryCta: string;
    scrollCta: string;
    image: string;
    imageAlt: string;
  };
  philosophy: {
    sectionNumber: string;
    sectionLabel: string;
    eyebrow: string;
    headline: string;
    highlightWords: string[];
    supportingCopy: string;
    annotations: { label: string; value: string }[];
  };
  challenges: {
    sectionNumber: string;
    sectionLabel: string;
    closingStatement: string;
    highlightWords: string[];
    items: ChallengeItem[];
  };
  process: {
    sectionNumber: string;
    sectionLabel: string;
    stageOfLabel: (current: string, total: string) => string;
    totalStages: string;
    stages: ProcessStage[];
  };
  selectedWork: {
    sectionNumber: string;
    sectionLabel: string;
    eyebrow: string;
    headline: string;
    intro: string;
    projectPrefix: string;
    viewLabel: string;
    cursorLabel: string;
  };
  experience: {
    sectionNumber: string;
    sectionLabel: string;
    eyebrow: string;
    headline: string;
    highlightWords: string[];
    intro: string;
    viewportLabel: string;
    inspectorLabel: string;
    viewports: { id: 'desktop' | 'tablet' | 'mobile'; label: string }[];
    inspectModes: { id: 'surface' | 'grid' | 'motion'; label: string }[];
    tokensTitle: string;
    tokensCore: string;
    viewportMetrics: Record<'desktop' | 'tablet' | 'mobile', string>;
    motionSpecTitle: string;
    motionFps: string;
    previewNavItems: string[];
    specimenPrefix: string;
    specimens: {
      label: string;
      metric: string;
      headline: string;
    }[];
  };
  capabilities: {
    sectionNumber: string;
    sectionLabel: string;
    eyebrow: string;
    headline: string;
    disciplinePrefix: string;
    items: CapabilityItem[];
  };
  about: {
    sectionNumber: string;
    sectionLabel: string;
    eyebrow: string;
    headline: string;
    portraitImage: string;
    portraitAlt: string;
    workingMethodLabel: string;
    workingMethodValue: string;
    workingMethodRange: string;
    introduction: string;
    philosophy: string;
    designInterestsTitle: string;
    designInterests: string[];
    technicalInterestsTitle: string;
    technicalInterests: string[];
    locationLabel: string;
    availabilityLabel: string;
    cta: string;
  };
  contact: {
    sectionNumber: string;
    sectionLabel: string;
    eyebrow: string;
    headline: string;
    highlightWords: string[];
    supportingCopy: string;
    primaryCta: string;
    closeBriefCta: string;
    secondaryCta: string;
    copiedLabel: string;
    email: string;
    socials: { label: string; href: string }[];
    cardRows: {
      webDesign: string;
      interaction: string;
      development: string;
      ready: string;
      active: string;
      idle: string;
      year: string;
      openBrief: string;
    };
    brief: {
      title: string;
      subtitle: string;
      recordedEyebrow: string;
      thankYou: (name: string) => string;
      recordedBodyPrefix: string;
      composeAnother: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      scopeLabel: string;
      scopeOptions: string[];
      messageLabel: string;
      messagePlaceholder: string;
      directPrefix: string;
      submitCta: string;
    };
  };
  footer: {
    indexLabel: string;
    description: string;
    navigationTitle: string;
    channelsTitle: string;
    directTitle: string;
    topButton: string;
    copyright: string;
    tagline: string;
  };
  projectDetail: {
    notFoundCode: string;
    notFoundTitle: string;
    returnPortfolio: string;
    backToWork: string;
    projectPrefix: string;
    overviewHeaderNumber: string;
    overviewHeaderLabel: string;
    projectOverview: string;
    creativeDirection: string;
    designObjectives: string;
    techStack: string;
    processHeaderNumber: string;
    processHeaderLabel: string;
    processMeta: string;
    previewsHeaderNumber: string;
    previewsHeaderLabel: string;
    previewsMeta: string;
    screenPrefix: string;
    swissGridTag: string;
    uiSpecTag: string;
    interactionEyebrow: string;
    statePrefix: string;
    finalOutcome: string;
    nextCaseStudy: string;
    nextCursorLabel: string;
  };
  projects: ProjectCaseStudy[];
}

export const translations: Record<Language, SiteDictionary> = {
  en: {
    meta: {
      title: 'Amir Moradsaleh — Independent Web & Digital Experience Designer',
      description:
        'Experimental digital portfolio of Amir Moradsaleh, exploring interface systems, scroll-driven storytelling, interaction design, and creative web development.',
    },
    brand: {
      name: 'AMIR MORADSALEH',
      role: 'Independent Web Designer & Digital Experience Designer',
      primaryStatement:
        'I design digital experiences that turn complex ideas into intuitive, memorable interactions.',
      supportingStatement:
        'From visual systems and interaction design to development and immersive storytelling, I build websites with purpose, precision, and character.',
      availability: 'Available for select collaborations',
      location: 'Remote · Worldwide',
      year: String(new Date().getFullYear()),
    },
    nav: {
      items: [
        { label: 'Work', href: '#work' },
        { label: 'Process', href: '#process' },
        { label: 'Capabilities', href: '#capabilities' },
        { label: 'About', href: '#about' },
        { label: 'Contact', href: '#contact' },
      ],
      cta: "Let's Talk",
      ctaMobile: "LET'S TALK",
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      switchToFa: 'تغییر زبان به فارسی',
      switchToEn: 'Switch language to English',
    },
    hero: {
      eyebrow: 'From Wireframe to Experience · Digital Design',
      headline: 'DESIGNING DIGITAL EXPERIENCES THAT MOVE PEOPLE.',
      highlightWords: ['MOVE'],
      supportingText:
        'Independent web designer exploring the intersection of design, technology, interaction, and digital storytelling.',
      primaryCta: 'EXPLORE SELECTED WORK',
      secondaryCta: "LET'S TALK",
      scrollCta: 'SCROLL TO EXPLORE',
      image: portfolioAssets.heroInterfaceComposition,
      imageAlt:
        'Minimalist experimental website interface displayed on a frameless studio screen showing Swiss editorial typography and vermilion accent button',
    },
    philosophy: {
      sectionNumber: '02',
      sectionLabel: 'Philosophy',
      eyebrow: 'Design Perspective',
      headline: 'THE WEB DESERVES MORE THAN TEMPLATES.',
      highlightWords: ['TEMPLATES'],
      supportingCopy:
        'Every digital experience is an opportunity to rethink how people interact with information, ideas, and technology.',
      annotations: [
        { label: 'Principle 01', value: 'Interface structure precedes visual ornament' },
        { label: 'Principle 02', value: 'Motion clarifies hierarchy, state, and intent' },
        { label: 'Principle 03', value: 'Clean frontend engineering sustains bold art direction' },
      ],
    },
    challenges: {
      sectionNumber: '03',
      sectionLabel: 'Design Challenges',
      closingStatement: 'EVERY DETAIL HAS A PURPOSE.',
      highlightWords: ['PURPOSE'],
      items: [
        {
          id: 'clarity',
          number: '01',
          title: 'CLARITY',
          description: 'Making complex information understandable.',
          detailLabel: 'Typography & Hierarchy',
          interactiveHint: '',
        },
        {
          id: 'structure',
          number: '02',
          title: 'STRUCTURE',
          description: 'Creating coherent systems and intuitive navigation.',
          detailLabel: 'Modular UI Grid',
          interactiveHint: '',
        },
        {
          id: 'interaction',
          number: '03',
          title: 'INTERACTION',
          description: 'Designing meaningful responses to user behavior.',
          detailLabel: 'Tactile UI States',
          interactiveHint: '',
        },
        {
          id: 'performance',
          number: '04',
          title: 'PERFORMANCE',
          description: 'Making visual ambition work smoothly in the real world.',
          detailLabel: '60fps Browser Craft',
          interactiveHint: '',
        },
      ],
    },
    process: {
      sectionNumber: '04',
      sectionLabel: 'The Creation of a Digital Experience',
      stageOfLabel: (current, total) => `Stage ${current} of ${total}`,
      totalStages: '06',
      stages: [
        {
          id: 'concept',
          number: '01',
          title: 'CONCEPT',
          subtitle: 'Blank Canvas & Visual Direction',
          description:
            'Every website begins as a blank browser frame, a clear creative hypothesis, and an intentional visual direction tailored to the story.',
          coordinates: 'VIEWPORT 1440 · STAGE 01',
        },
        {
          id: 'structure',
          number: '02',
          title: 'STRUCTURE',
          subtitle: 'Website Grid, Navigation & Layout',
          description:
            'Drawing the modular column grid, top navigation bar, content regions, and visual rhythm that keep complex pages intuitive.',
          coordinates: '12-COL GRID · MARGIN 40PX',
        },
        {
          id: 'design',
          number: '03',
          title: 'DESIGN',
          subtitle: 'Typography, Color & UI Components',
          description:
            'Introducing expressive display type, calibrated color contrast, photography frames, and cohesive interface components.',
          coordinates: 'TYPE 4.5REM · TOKEN SYSTEM',
        },
        {
          id: 'interaction',
          number: '04',
          title: 'INTERACTION',
          subtitle: 'Hover States, Cursors & Micro-Motion',
          description:
            'Bringing buttons, navigation links, cursor cues, and subtle motion pathways to life so every gesture earns an immediate response.',
          coordinates: 'EASE EXPO.OUT · LIVE CURSOR',
        },
        {
          id: 'development',
          number: '05',
          title: 'DEVELOPMENT',
          subtitle: 'Responsive Behavior & Production Polish',
          description:
            'Translating static screens into responsive React components, synchronized scroll choreography, and crisp multi-device adaptability.',
          coordinates: 'DESKTOP ↔ MOBILE · 60FPS',
        },
        {
          id: 'experience',
          number: '06',
          title: 'EXPERIENCE',
          subtitle: 'Polished Interactive Website Revealed',
          description:
            'Wireframes give way to a complete, expressive digital experience built with clarity, responsiveness, and unmistakable character.',
          coordinates: 'BUILD READY · LIVE WEB',
        },
      ],
    },
    selectedWork: {
      sectionNumber: '05',
      sectionLabel: 'Selected Work',
      eyebrow: 'Portfolio Archive',
      headline: 'SELECTED WORK. DISTINCT EXPERIENCES.',
      intro:
        'A selection of digital experiences shaped by design, strategy, and thoughtful execution.',
      projectPrefix: 'PROJECT',
      viewLabel: 'View',
      cursorLabel: 'VIEW CASE',
    },
    experience: {
      sectionNumber: '06',
      sectionLabel: 'The Digital Experience',
      eyebrow: 'Design × Frontend Engineering',
      headline: 'DESIGN IS NOT STATIC.',
      highlightWords: ['STATIC'],
      intro:
        'Great websites come alive through responsive breakpoints, thoughtful UI tokens, and deliberate motion. Switch viewports and inspect the live interface layers below.',
      viewportLabel: 'Responsive Viewport',
      inspectorLabel: 'UI Inspector',
      viewports: [
        { id: 'desktop', label: 'Desktop' },
        { id: 'tablet', label: 'Tablet' },
        { id: 'mobile', label: 'Mobile' },
      ],
      inspectModes: [
        { id: 'surface', label: 'Live UI' },
        { id: 'grid', label: 'Grid' },
        { id: 'motion', label: 'Motion' },
      ],
      tokensTitle: 'DESIGN TOKENS',
      tokensCore: '3 CORE',
      viewportMetrics: {
        desktop: '1440px · 12-Col Layout',
        tablet: '834px · 8-Col Layout',
        mobile: '390px · 4-Col Stack',
      },
      motionSpecTitle: 'MOTION SPEC',
      motionFps: '60 FPS',
      previewNavItems: ['Work', 'Systems', 'Motion'],
      specimenPrefix: 'Specimen',
      specimens: [
        {
          label: 'Responsive Grid',
          metric: '12 Columns · Fluid Breakpoints',
          headline: 'Modular web layouts adapt seamlessly across desktop, tablet, and mobile.',
        },
        {
          label: 'Interactive States',
          metric: '180ms Ease · GPU Composited',
          headline: 'Hover feedback, focus states, and micro-motion guide attention naturally.',
        },
        {
          label: 'Typography Scale',
          metric: 'Ratio 1.414 · Balanced Measure',
          headline: 'Expressive display headlines paired with calm, scannable interface copy.',
        },
      ],
    },
    capabilities: {
      sectionNumber: '07',
      sectionLabel: 'Capabilities',
      eyebrow: 'What I Do',
      headline: 'SYSTEMS, INTERFACES & INTERACTIVE CRAFT.',
      disciplinePrefix: 'DISCIPLINE',
      items: [
        {
          id: 'web-design',
          number: '01',
          title: 'WEB DESIGN',
          shortDescription:
            'Visual direction, layout systems, typography, and digital interfaces.',
          extendedDescription:
            'Crafting cohesive digital identities for the browser—grounded in Swiss typographic discipline, asymmetric editorial grids, and reusable design systems.',
          deliverables: [
            'Digital Art Direction & Visual Systems',
            'Modular Grid & Layout Systems',
            'Responsive Interface Design',
            'Design Tokens & Component Libraries',
          ],
          diagramSpec: '12-COL WEB · TYPE RATIO 1.414',
        },
        {
          id: 'creative-development',
          number: '02',
          title: 'CREATIVE DEVELOPMENT',
          shortDescription:
            'Interactive frontend experiences and custom web implementations.',
          extendedDescription:
            'Bridging visual craft and production frontend engineering with clean React and TypeScript code, custom SVG graphics, and fluid browser performance.',
          deliverables: [
            'React, Next.js & TypeScript Frontend',
            'Custom SVG & Interactive UI Graphics',
            'Performance-Tuned Production Code',
            'Accessible Semantic Web Standards',
          ],
          diagramSpec: 'TSX / SVG / GPU COMPOSITOR',
        },
        {
          id: 'interaction-design',
          number: '03',
          title: 'INTERACTION DESIGN',
          shortDescription:
            'Motion systems, transitions, and meaningful interface behavior.',
          extendedDescription:
            'Choreographing micro-interactions, page transitions, and responsive state feedback that guide attention and make websites feel alive and tactile.',
          deliverables: [
            'Motion Systems & Easing Curves',
            'Custom Cursor & Hover States',
            'Interactive UI Prototypes',
            'State & Feedback Choreography',
          ],
          diagramSpec: 'TIMING 180MS · CUBIC-BEZIER',
        },
        {
          id: 'digital-experience',
          number: '04',
          title: 'DIGITAL EXPERIENCE',
          shortDescription:
            'End-to-end thinking across structure, content, design, and technology.',
          extendedDescription:
            'Unifying content strategy, information design, responsive UX, and frontend engineering into a coherent digital flagship across every viewport.',
          deliverables: [
            'Information & UX Strategy',
            'Editorial Flow & Content Pacing',
            'Multi-Device Responsive Systems',
            'Launch Quality Verification',
          ],
          diagramSpec: 'DESKTOP · TABLET · MOBILE',
        },
        {
          id: 'experimental-web',
          number: '05',
          title: 'EXPERIMENTAL WEB',
          shortDescription:
            'Scroll-driven storytelling and unconventional digital experiences.',
          extendedDescription:
            'Pushing browser storytelling with scroll-pinned sequences, organic SVG ink masks, kinetic typography, and interactive editorial compositions.',
          deliverables: [
            'Scroll-Pinned Visual Narratives',
            'SVG Path & Ink Mask Choreography',
            'Interactive Editorial Showcases',
            'Creative Coding Experiments',
          ],
          diagramSpec: 'SCRUB 0.00—1.00 · KINETIC UI',
        },
      ],
    },
    about: {
      sectionNumber: '08',
      sectionLabel: 'About',
      eyebrow: 'Independent Practice',
      headline: 'DESIGNING WITH CURIOSITY. BUILDING WITH INTENTION.',
      portraitImage: portfolioAssets.aboutEditorialPortrait,
      portraitAlt: 'Amir Moradsaleh — Studio Portrait',
      workingMethodLabel: 'Working Method',
      workingMethodValue: 'Concept → Grid → Type → Motion → Production Code',
      workingMethodRange: '01—06',
      introduction:
        'Amir Moradsaleh is an independent web designer and digital experience designer focused on creating expressive, thoughtful websites where editorial clarity meets interactive frontend craft.',
      philosophy:
        'Every website starts by stripping away generic templates—organizing information cleanly, defining a distinct visual voice, and using motion to make every interaction memorable.',
      designInterestsTitle: 'Design & Direction Focus',
      designInterests: [
        'Editorial Web Grids & Swiss Typography',
        'Scroll-Driven Digital Storytelling',
        'Design Systems & Interface Craft',
        'Interactive Micro-States & Prototyping',
      ],
      technicalInterestsTitle: 'Frontend & Interaction Craft',
      technicalInterests: [
        'Modern Frontend Engineering (React, TypeScript)',
        'GSAP ScrollTrigger & Smooth Choreography',
        'Interactive SVG, Masks & Optical Filters',
        'Responsive Performance & Browser Craft',
      ],
      locationLabel: 'Location',
      availabilityLabel: 'Availability',
      cta: 'Get in Touch',
    },
    contact: {
      sectionNumber: '09',
      sectionLabel: 'Next Project',
      eyebrow: 'Start a Dialogue',
      headline: "HAVE AN IDEA? LET'S MAKE IT REAL.",
      highlightWords: ['REAL'],
      supportingCopy:
        "Have a project in mind or looking to create something different? Let's start a conversation.",
      primaryCta: 'START A PROJECT',
      closeBriefCta: 'CLOSE PROJECT BRIEF',
      secondaryCta: 'EMAIL ME',
      copiedLabel: 'COPIED',
      email: 'hello@amirmoradsaleh.com',
      socials: [
        { label: 'LinkedIn', href: '#contact' },
        { label: 'Instagram', href: '#contact' },
        { label: 'GitHub', href: '#contact' },
        { label: 'Read.cv', href: '#contact' },
      ],
      cardRows: {
        webDesign: '01 · WEB DESIGN',
        interaction: '02 · INTERACTION',
        development: '03 · DEVELOPMENT',
        ready: 'READY',
        active: 'ACTIVE',
        idle: 'IDLE',
        year: '2026',
        openBrief: 'OPEN BRIEF',
      },
      brief: {
        title: 'Project Brief',
        subtitle: 'DIRECT INQUIRY DRAFT',
        recordedEyebrow: 'Brief Recorded Locally',
        thankYou: (name) => `Thank you, ${name}. Your project outline is ready.`,
        recordedBodyPrefix: 'Connect this form to your preferred email endpoint or send directly to',
        composeAnother: 'Compose Another Brief',
        nameLabel: 'Your Name',
        namePlaceholder: 'Full name or studio',
        emailLabel: 'Email Address',
        emailPlaceholder: 'you@studio.com',
        scopeLabel: 'Primary Discipline',
        scopeOptions: [
          'Web Design & Creative Development',
          'Brand Digital Flagship',
          'Interaction Design & Motion Choreography',
          'Experimental Web Experience',
        ],
        messageLabel: 'Project Overview & Ambition',
        messagePlaceholder: 'Share your goals, timeline, and what you want to build together...',
        directPrefix: 'Or write directly to',
        submitCta: 'SEND PROJECT BRIEF',
      },
    },
    footer: {
      indexLabel: '10 · Digital Index',
      description:
        'Independent Web Designer & Digital Experience Designer. Crafting expressive visual systems, motion choreography, and interactive websites.',
      navigationTitle: 'Navigation',
      channelsTitle: 'Channels',
      directTitle: 'Direct',
      topButton: 'Top',
      copyright: `© ${new Date().getFullYear()} AMIR MORADSALEH. All rights reserved.`,
      tagline: 'FROM WIREFRAME TO EXPERIENCE · DIGITAL PORTFOLIO',
    },
    projectDetail: {
      notFoundCode: '404 · Case Study Not Found',
      notFoundTitle: 'This project route does not exist.',
      returnPortfolio: 'Return to Portfolio',
      backToWork: 'Back to Selected Work',
      projectPrefix: 'PROJECT',
      overviewHeaderNumber: '01',
      overviewHeaderLabel: 'Overview & Objectives',
      projectOverview: 'Project Overview',
      creativeDirection: 'Creative Direction',
      designObjectives: 'Design Objectives',
      techStack: 'Technology Stack',
      processHeaderNumber: '02',
      processHeaderLabel: 'Design & Build Process',
      processMeta: '03 PHASES',
      previewsHeaderNumber: '03',
      previewsHeaderLabel: 'Interface Previews & Interaction Demo',
      previewsMeta: 'LIVE SPECIMEN',
      screenPrefix: 'SCREEN',
      swissGridTag: 'SWISS 12-COL',
      uiSpecTag: 'UI SPEC',
      interactionEyebrow: 'Interaction Demonstration',
      statePrefix: 'STATE',
      finalOutcome: 'Final Outcome',
      nextCaseStudy: 'Next Case Study · Project',
      nextCursorLabel: 'NEXT CASE',
    },
    projects: [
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
            caption:
              'Split-screen layout pairing studio product imagery against tabular specs and instant add-to-bag controls.',
            layoutType: 'commerce-ui',
          },
          {
            label: 'View B — Collection Grid',
            caption:
              'Filterable editorial catalog with restrained hairline framing and crisp hover preview states.',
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
    ],
  },

  fa: {
    meta: {
      title: 'امیر مرادصالح — طراح مستقل وب و تجربه دیجیتال',
      description:
        'پورتفولیوی دیجیتال امیر مرادصالح؛ طراحی سیستم‌های رابط کاربری، روایتگری تعاملی با اسکرول، طراحی تعامل و توسعه خلاقانه وب.',
    },
    brand: {
      name: 'امیر مرادصالح',
      role: 'طراح مستقل وب و تجربه دیجیتال',
      primaryStatement:
        'من تجربه‌های دیجیتالی طراحی می‌کنم که ایده‌های پیچیده را به تعامل‌هایی شهودی و ماندگار تبدیل می‌کنند.',
      supportingStatement:
        'از سیستم‌های بصری و طراحی تعامل تا توسعه فرانت‌اند و روایتگری تعاملی، وب‌سایت‌هایی با هدف، دقت و هویت متمایز می‌سازم.',
      availability: 'آماده پذیرش پروژه‌های منتخب',
      location: 'ریموت · همکاری بین‌المللی',
      year: '۱۴۰۵',
    },
    nav: {
      items: [
        { label: 'پروژه‌ها', href: '#work' },
        { label: 'فرآیند', href: '#process' },
        { label: 'توانمندی‌ها', href: '#capabilities' },
        { label: 'درباره من', href: '#about' },
        { label: 'تماس', href: '#contact' },
      ],
      cta: 'گفتگو کنیم',
      ctaMobile: 'شروع گفتگو',
      openMenu: 'باز کردن منوی ناوبری',
      closeMenu: 'بستن منوی ناوبری',
      switchToFa: 'تغییر زبان به فارسی',
      switchToEn: 'Switch language to English',
    },
    hero: {
      eyebrow: 'از وایرفریم تا تجربه زنده · طراحی دیجیتال',
      headline: 'طراحی تجربه‌های دیجیتال که مخاطب را همراه می‌کنند.',
      highlightWords: ['همراه'],
      supportingText:
        'طراح مستقل وب در مرز میان طراحی بصری، فناوری، طراحی تعامل و روایتگری دیجیتال.',
      primaryCta: 'مشاهده پروژه‌های منتخب',
      secondaryCta: 'گفتگو کنیم',
      scrollCta: 'اسکرول برای کاوش',
      image: portfolioAssets.heroInterfaceComposition,
      imageAlt:
        'نمای یک وب‌سایت مینیمال و مدرن با تایپوگرافی ادیتوریال و دکمه تاکیدی نارنجی',
    },
    philosophy: {
      sectionNumber: '۰۲',
      sectionLabel: 'دیدگاه طراحی',
      eyebrow: 'نگرش به وب',
      headline: 'وب شایسته چیزی فراتر از قالب‌های آماده است.',
      highlightWords: ['قالب‌های'],
      supportingCopy:
        'هر تجربه دیجیتال فرصتی است برای بازاندیشی در نحوه ارتباط انسان با اطلاعات، ایده‌ها و فناوری.',
      annotations: [
        { label: 'اصل ۰۱', value: 'ساختار رابط کاربری بر تزئینات بصری مقدم است' },
        { label: 'اصل ۰۲', value: 'حرکت، سلسله‌مراتب، وضعیت و هدف را شفاف می‌کند' },
        { label: 'اصل ۰۳', value: 'مهندسی تمیز فرانت‌اند، پشتوانه کارگردانی هنری جسورانه است' },
      ],
    },
    challenges: {
      sectionNumber: '۰۳',
      sectionLabel: 'چالش‌های طراحی',
      closingStatement: 'هر جزئیات هدفی دارد.',
      highlightWords: ['هدفی'],
      items: [
        {
          id: 'clarity',
          number: '۰۱',
          title: 'وضوح',
          description: 'تبدیل اطلاعات پیچیده به محتوایی شفاف و قابل درک.',
          detailLabel: 'تایپوگرافی و سلسله‌مراتب',
          interactiveHint: '',
        },
        {
          id: 'structure',
          number: '۰۲',
          title: 'ساختار',
          description: 'خلق سیستم‌های منسجم و ناوبری شهودی.',
          detailLabel: 'گرید ماژولار رابط کاربری',
          interactiveHint: '',
        },
        {
          id: 'interaction',
          number: '۰۳',
          title: 'تعامل',
          description: 'طراحی پاسخ‌های معنادار و دقیق به رفتار کاربر.',
          detailLabel: 'وضعیت‌های تعاملی رابط',
          interactiveHint: '',
        },
        {
          id: 'performance',
          number: '۰۴',
          title: 'عملکرد',
          description: 'اجرای روان و بی‌نقص ایده‌های بصری در مرورگرهای واقعی.',
          detailLabel: 'اجرای ۶۰ فریم در مرورگر',
          interactiveHint: '',
        },
      ],
    },
    process: {
      sectionNumber: '۰۴',
      sectionLabel: 'شکل‌گیری یک تجربه دیجیتال',
      stageOfLabel: (current, total) => `مرحله ${current} از ${total}`,
      totalStages: '۰۶',
      stages: [
        {
          id: 'concept',
          number: '۰۱',
          title: 'کانسپت',
          subtitle: 'بوم خالی و جهت‌گیری بصری',
          description:
            'هر وب‌سایت با یک قاب خالی مرورگر، یک فرضیه خلاقانه شفاف و جهت‌گیری بصری متناسب با داستان برند آغاز می‌شود.',
          coordinates: 'VIEWPORT 1440 · STAGE 01',
        },
        {
          id: 'structure',
          number: '۰۲',
          title: 'ساختار',
          subtitle: 'گرید صفحه، ناوبری و چیدمان',
          description:
            'ترسیم گرید ستونی ماژولار، نوار ناوبری، نواحی محتوا و ریتم بصری که صفحات پیچیده را ساده و خوانا نگه می‌دارد.',
          coordinates: '12-COL GRID · MARGIN 40PX',
        },
        {
          id: 'design',
          number: '۰۳',
          title: 'طراحی',
          subtitle: 'تایپوگرافی، رنگ و کامپوننت‌ها',
          description:
            'معرفی تایپوگرافی شاخص، کنتراست رنگی دقیق، قاب‌بندی تصاویر و کامپوننت‌های یکپارچه رابط کاربری.',
          coordinates: 'TYPE 4.5REM · TOKEN SYSTEM',
        },
        {
          id: 'interaction',
          number: '۰۴',
          title: 'تعامل',
          subtitle: 'حالت‌های هاور، نشانگر و میکروانیمیشن',
          description:
            'جان بخشیدن به دکمه‌ها، لینک‌ها، نشانگر موس و مسیرهای حرکتی ظریف تا هر حرکت کاربر پاسخی فوری و طبیعی دریافت کند.',
          coordinates: 'EASE EXPO.OUT · LIVE CURSOR',
        },
        {
          id: 'development',
          number: '۰۵',
          title: 'توسعه',
          subtitle: 'واکنش‌گرایی و پیاده‌سازی نهایی',
          description:
            'تبدیل طرح‌های ایستا به کامپوننت‌های واکنش‌گرا در React، هماهنگ‌سازی انیمیشن‌های اسکرول و سازگاری کامل با تمام نمایشگرها.',
          coordinates: 'DESKTOP ↔ MOBILE · 60FPS',
        },
        {
          id: 'experience',
          number: '۰۶',
          title: 'تجربه نهایی',
          subtitle: 'وب‌سایت تعاملی آماده انتشار',
          description:
            'وایرفریم‌ها جای خود را به تجربه‌ای کامل، روان و متمایز می‌دهند که با وضوح، سرعت و شخصیت منحصر‌به‌فرد ساخته شده است.',
          coordinates: 'BUILD READY · LIVE WEB',
        },
      ],
    },
    selectedWork: {
      sectionNumber: '۰۵',
      sectionLabel: 'پروژه‌های منتخب',
      eyebrow: 'آرشیو آثار',
      headline: 'آثار منتخب؛ تجربه‌های متمایز.',
      intro:
        'گزیده‌ای از تجربه‌های دیجیتال که بر پایه طراحی دقیق، استراتژی روشن و اجرای باکیفیت شکل گرفته‌اند.',
      projectPrefix: 'پروژه',
      viewLabel: 'مشاهده',
      cursorLabel: 'مشاهده پروژه',
    },
    experience: {
      sectionNumber: '۰۶',
      sectionLabel: 'تجربه دیجیتال',
      eyebrow: 'طراحی × مهندسی فرانت‌اند',
      headline: 'طراحی هرگز ایستا نیست.',
      highlightWords: ['ایستا'],
      intro:
        'وب‌سایت‌های ماندگار با چیدمان واکنش‌گرا، توکن‌های دقیق رابط کاربری و حرکت هدفمند جان می‌گیرند. در آزمایشگاه زیر ابعاد نمایشگر و لایه‌های رابط را بررسی کنید.',
      viewportLabel: 'نمایشگر واکنش‌گرا',
      inspectorLabel: 'بازبینی لایه‌ها',
      viewports: [
        { id: 'desktop', label: 'دسکتاپ' },
        { id: 'tablet', label: 'تبلت' },
        { id: 'mobile', label: 'موبایل' },
      ],
      inspectModes: [
        { id: 'surface', label: 'رابط زنده' },
        { id: 'grid', label: 'گرید' },
        { id: 'motion', label: 'موشن' },
      ],
      tokensTitle: 'توکن‌های طراحی',
      tokensCore: '۳ رنگ اصلی',
      viewportMetrics: {
        desktop: '۱۴۴۰ پیکسل · گرید ۱۲ ستونه',
        tablet: '۸۳۴ پیکسل · گرید ۸ ستونه',
        mobile: '۳۹۰ پیکسل · چیدمان ۴ ستونه',
      },
      motionSpecTitle: 'مشخصات حرکت',
      motionFps: '۶۰ فریم',
      previewNavItems: ['پروژه‌ها', 'سیستم‌ها', 'موشن'],
      specimenPrefix: 'نمونه',
      specimens: [
        {
          label: 'گرید واکنش‌گرا',
          metric: '۱۲ ستون · نقاط شکست روان',
          headline: 'چیدمان‌های ماژولار وب به‌صورت یکپارچه با دسکتاپ، تبلت و موبایل تطبیق می‌یابند.',
        },
        {
          label: 'وضعیت‌های تعاملی',
          metric: '۱۸۰ میلی‌ثانیه · شتاب‌دهی GPU',
          headline: 'بازخورد هاور، حالت‌های فوکوس و ریزحرکت‌ها توجه کاربر را به‌طور طبیعی هدایت می‌کنند.',
        },
        {
          label: 'مقیاس تایپوگرافی',
          metric: 'نسبت ۱.۴۱۴ · خوانایی متعادل',
          headline: 'تیترهای نمایشی قدرتمند در کنار متون رابط کاربری آرام و سریع‌الخوان.',
        },
      ],
    },
    capabilities: {
      sectionNumber: '۰۷',
      sectionLabel: 'توانمندی‌ها',
      eyebrow: 'حوزه‌های تخصص',
      headline: 'سیستم‌های طراحی، رابط کاربری و اجرای تعاملی.',
      disciplinePrefix: 'تخصص',
      items: [
        {
          id: 'web-design',
          number: '۰۱',
          title: 'طراحی وب‌سایت',
          shortDescription:
            'کارگردانی بصری، سیستم‌های چیدمان، تایپوگرافی و طراحی رابط دیجیتال.',
          extendedDescription:
            'خلق هویت‌های دیجیتال منسجم برای مرورگر با تکیه بر انضباط تایپوگرافی سوئیسی، گریدهای ادیتوریال نامتقارن و سیستم‌های طراحی مقیاس‌پذیر.',
          deliverables: [
            'کارگردانی هنری دیجیتال و سیستم بصری',
            'سیستم‌های گرید و چیدمان ماژولار',
            'طراحی رابط کاربری واکنش‌گرا',
            'توکن‌های طراحی و کتابخانه کامپوننت',
          ],
          diagramSpec: '12-COL WEB · TYPE RATIO 1.414',
        },
        {
          id: 'creative-development',
          number: '۰۲',
          title: 'توسعه خلاقانه فرانت‌اند',
          shortDescription:
            'پیاده‌سازی تجربه‌های تعاملی و وب‌سایت‌های اختصاصی با کد تمیز.',
          extendedDescription:
            'پیوند دادن ظرافت بصری با مهندسی دقیق فرانت‌اند با React و TypeScript، گرافیک‌های وکتور SVG و عملکرد روان در مرورگر.',
          deliverables: [
            'توسعه فرانت‌اند با React، Next.js و TypeScript',
            'گرافیک‌های SVG اختصاصی و رابط‌های تعاملی',
            'کد بهینه‌شده برای سرعت و عملکرد بالا',
            'رعایت استانداردهای دسترس‌پذیری وب',
          ],
          diagramSpec: 'TSX / SVG / GPU COMPOSITOR',
        },
        {
          id: 'interaction-design',
          number: '۰۳',
          title: 'طراحی تعامل و موشن',
          shortDescription:
            'سیستم‌های حرکتی، ترنزیشن‌ها و رفتار معنادار رابط کاربری.',
          extendedDescription:
            'طراحی میکروانیمیشن‌ها، جابه‌جایی‌های صفحه و بازخوردهای زنده رابط کاربری که نگاه مخاطب را هدایت کرده و تجربه وب را ملموس می‌کنند.',
          deliverables: [
            'سیستم‌های حرکتی و منحنی‌های سرعت',
            'نشانگرهای اختصاصی و وضعیت‌های هاور',
            'پروتوتایپ‌های تعاملی رابط کاربری',
            'طراحی بازخورد و تغییر وضعیت المان‌ها',
          ],
          diagramSpec: 'TIMING 180MS · CUBIC-BEZIER',
        },
        {
          id: 'digital-experience',
          number: '۰۴',
          title: 'طراحی تجربه دیجیتال',
          shortDescription:
            'نگاه یکپارچه از ساختار و محتوا تا طراحی و پیاده‌سازی فنی.',
          extendedDescription:
            'هم‌افزایی استراتژی محتوا، معماری اطلاعات، تجربه کاربری واکنش‌گرا و مهندسی فرانت‌اند برای ساخت یک پایگاه دیجیتال منسجم در تمام دستگاه‌ها.',
          deliverables: [
            'استراتژی تجربه کاربری و معماری اطلاعات',
            'ریتم ادیتوریال و چیدمان محتوا',
            'سیستم‌های واکنش‌گرا برای تمام نمایشگرها',
            'کنترل کیفیت و بهینه‌سازی پیش از انتشار',
          ],
          diagramSpec: 'DESKTOP · TABLET · MOBILE',
        },
        {
          id: 'experimental-web',
          number: '۰۵',
          title: 'تجربه‌های وب خلاقانه',
          shortDescription:
            'روایتگری مبتنی بر اسکرول و تجربه‌های دیجیتال غیرمتعارف.',
          extendedDescription:
            'گسترش مرزهای روایتگری در وب با سکانس‌های همگام با اسکرول، ماسک‌های ارگانیک SVG، تایپوگرافی پویا و ترکیب‌بندی‌های تعاملی.',
          deliverables: [
            'روایت‌های بصری قفل‌شده روی اسکرول',
            'ماسک‌های جوهری و انیمیشن مسیرهای SVG',
            'ویترین‌های تعاملی و ادیتوریال',
            'آزمایش‌های کدنویسی خلاقانه',
          ],
          diagramSpec: 'SCRUB 0.00—1.00 · KINETIC UI',
        },
      ],
    },
    about: {
      sectionNumber: '۰۸',
      sectionLabel: 'درباره من',
      eyebrow: 'فعالیت مستقل',
      headline: 'طراحی با کنجکاوی؛ ساخت با هدفمندی.',
      portraitImage: portfolioAssets.aboutEditorialPortrait,
      portraitAlt: 'پرتره استودیویی امیر مرادصالح',
      workingMethodLabel: 'روش کار',
      workingMethodValue: 'ایده ← گرید ← تایپوگرافی ← حرکت ← کد نهایی',
      workingMethodRange: '۰۱—۰۶',
      introduction:
        'امیر مرادصالح طراح مستقل وب و تجربه دیجیتال است که بر ساخت وب‌سایت‌های متمایز و اندیشیده تمرکز دارد؛ جایی که وضوح ادیتوریال با مهارت مهندسی فرانت‌اند تلاقی می‌کند.',
      philosophy:
        'هر وب‌سایت با کنار گذاشتن قالب‌های تکراری آغاز می‌شود — سازماندهی شفاف اطلاعات، تعریف یک صدای بصری منحصربه‌فرد و استفاده هوشمندانه از حرکت برای ماندگار کردن هر تعامل.',
      designInterestsTitle: 'تمرکز طراحی و کارگردانی بصری',
      designInterests: [
        'گریدهای ادیتوریال وب و تایپوگرافی سوئیسی',
        'روایتگری دیجیتال همگام با اسکرول',
        'سیستم‌های طراحی و ظرافت رابط کاربری',
        'میکروتعامل‌ها و پروتوتایپ‌سازی زنده',
      ],
      technicalInterestsTitle: 'مهارت فرانت‌اند و تعامل',
      technicalInterests: [
        'مهندسی مدرن فرانت‌اند (React، TypeScript)',
        'هماهنگ‌سازی GSAP ScrollTrigger و اسکرول روان',
        'گرافیک SVG تعاملی، ماسک‌ها و فیلترهای بصری',
        'بهینه‌سازی عملکرد و کیفیت اجرا در مرورگر',
      ],
      locationLabel: 'موقعیت',
      availabilityLabel: 'وضعیت همکاری',
      cta: 'در ارتباط باشید',
    },
    contact: {
      sectionNumber: '۰۹',
      sectionLabel: 'پروژه بعدی',
      eyebrow: 'شروع یک گفتگو',
      headline: 'ایده‌ای در سر دارید؟ بیایید واقعی‌اش کنیم.',
      highlightWords: ['واقعی‌اش'],
      supportingCopy:
        'پروژه‌ای در ذهن دارید یا به‌دنبال خلق یک تجربه دیجیتال متفاوت هستید؟ بیایید گفتگو را آغاز کنیم.',
      primaryCta: 'شروع پروژه',
      closeBriefCta: 'بستن فرم پروژه',
      secondaryCta: 'ارسال ایمیل',
      copiedLabel: 'کپی شد',
      email: 'hello@amirmoradsaleh.com',
      socials: [
        { label: 'لینکدین', href: '#contact' },
        { label: 'اینستاگرام', href: '#contact' },
        { label: 'گیت‌هاب', href: '#contact' },
        { label: 'Read.cv', href: '#contact' },
      ],
      cardRows: {
        webDesign: '۰۱ · طراحی وب',
        interaction: '۰۲ · طراحی تعامل',
        development: '۰۳ · توسعه فرانت‌اند',
        ready: 'آماده',
        active: 'فعال',
        idle: 'آماده شروع',
        year: '۱۴۰۵',
        openBrief: 'ثبت بریف پروژه',
      },
      brief: {
        title: 'بریف پروژه',
        subtitle: 'پیش‌نویس درخواست همکاری',
        recordedEyebrow: 'بریف ثبت شد',
        thankYou: (name) => `سپاسگزارم ${name} عزیز. خلاصه پروژه شما آماده است.`,
        recordedBodyPrefix: 'می‌توانید این فرم را به سرویس ایمیل متصل کنید یا مستقیماً پیام خود را ارسال کنید به',
        composeAnother: 'ثبت درخواست جدید',
        nameLabel: 'نام شما',
        namePlaceholder: 'نام و نام خانوادگی یا نام استودیو',
        emailLabel: 'نشانی ایمیل',
        emailPlaceholder: 'you@studio.com',
        scopeLabel: 'حوزه اصلی پروژه',
        scopeOptions: [
          'طراحی وب و توسعه خلاقانه',
          'وب‌سایت شاخص برند',
          'طراحی تعامل و موشن',
          'تجربه وب آزمایشی و تعاملی',
        ],
        messageLabel: 'توضیحات و هدف پروژه',
        messagePlaceholder: 'اهداف، زمان‌بندی و تصویری که از پروژه در ذهن دارید را بنویسید...',
        directPrefix: 'یا مستقیماً ایمیل بفرستید به',
        submitCta: 'ارسال بریف پروژه',
      },
    },
    footer: {
      indexLabel: '۱۰ · فهرست دیجیتال',
      description:
        'طراح مستقل وب و تجربه دیجیتال. طراحی سیستم‌های بصری متمایز، حرکت هدفمند و وب‌سایت‌های تعاملی.',
      navigationTitle: 'ناوبری',
      channelsTitle: 'شبکه‌ها',
      directTitle: 'تماس مستقیم',
      topButton: 'بالای صفحه',
      copyright: '© ۱۴۰۵ امیر مرادصالح. تمامی حقوق محفوظ است.',
      tagline: 'از وایرفریم تا تجربه زنده · پورتفولیوی دیجیتال',
    },
    projectDetail: {
      notFoundCode: '۴۰۴ · پروژه یافت نشد',
      notFoundTitle: 'این صفحه پروژه وجود ندارد.',
      returnPortfolio: 'بازگشت به پورتفولیو',
      backToWork: 'بازگشت به پروژه‌های منتخب',
      projectPrefix: 'پروژه',
      overviewHeaderNumber: '۰۱',
      overviewHeaderLabel: 'معرفی و اهداف پروژه',
      projectOverview: 'معرفی پروژه',
      creativeDirection: 'جهت‌گیری خلاقانه',
      designObjectives: 'اهداف طراحی',
      techStack: 'فناوری‌های استفاده‌شده',
      processHeaderNumber: '۰۲',
      processHeaderLabel: 'فرآیند طراحی و پیاده‌سازی',
      processMeta: '۰۳ فاز',
      previewsHeaderNumber: '۰۳',
      previewsHeaderLabel: 'پیش‌نمایش رابط کاربری و تعامل',
      previewsMeta: 'نمونه زنده',
      screenPrefix: 'نما',
      swissGridTag: 'گرید ۱۲ ستونه',
      uiSpecTag: 'مشخصات رابط',
      interactionEyebrow: 'نمایش تعامل زنده',
      statePrefix: 'وضعیت',
      finalOutcome: 'نتیجه نهایی',
      nextCaseStudy: 'پروژه بعدی · شماره',
      nextCursorLabel: 'پروژه بعدی',
    },
    projects: [
      {
        slug: 'digital-commerce',
        number: '۰۱',
        title: 'فروشگاه دیجیتال ادیتوریال',
        category: 'رابط کاربری فروشگاهی و کارگردانی ادیتوریال',
        year: '۱۴۰۵',
        statusNote: '',
        shortDescription:
          'رابط کاربری یک فروشگاه آنلاین مینیمال و ادیتوریال که نمایش ملموس محصول، تایپوگرافی دقیق و انتخاب روان گزینه‌ها را در کنار هم قرار می‌دهد.',
        heroImage: portfolioAssets.workDigitalCommerceUi,
        heroImageAlt:
          'نمای رابط کاربری فروشگاه آنلاین مینیمال با عکاسی محصول، تایپوگرافی مدرن، انتخاب رنگ و دکمه افزودن به سبد خرید',
        aspectClass: 'aspect-[16/10]',
        gridSpanClass: 'lg:col-span-7',
        coordinates: 'UI 01 · COMMERCE',
        overview:
          'بازطراحی تجربه خرید آنلاین بدون شلوغی‌های تبلیغاتی مرسوم. به جای قالب‌های شلوغ فروشگاهی، محصولات درون یک گرید ادیتوریال آرام با بازخورد آنی انتخاب ویژگی‌ها و مسیر خریدی بی‌دردسر نمایش داده می‌شوند.',
        objectives: [
          'ایجاد ریتم آرام و مجله‌ای در صفحه فروشگاه برای برجسته‌سازی کیفیت محصول.',
          'یکپارچه‌سازی تصاویر، مشخصات فنی، انتخاب رنگ/سایز و خرید در یک گرید تمیز.',
          'اجرای ترنزیشن‌های آنی و روان در نمایشگرهای دسکتاپ و موبایل.',
        ],
        creativeDirection:
          'مبتنی بر تایپوگرافی منظم ادیتوریال، پس‌زمینه‌های عاجی گرم، خطوط جداکننده ظریف و رنگ تاکیدی نارنجی که منحصراً برای اقدام‌های اصلی خرید به کار رفته است.',
        processSteps: [
          {
            phase: '۰۱ · ساختار',
            title: 'معماری اطلاعات فروشگاه',
            detail:
              'چیدمان کشف محصول، فیلتر مجموعه‌ها و صفحه جزئیات محصول در یک گرید ۱۲ ستونه واکنش‌گرا.',
          },
          {
            phase: '۰۲ · سیستم بصری',
            title: 'توکن‌های طراحی و مقیاس تایپوگرافی',
            detail:
              'تعریف کامپوننت‌های قیمت‌گذاری، انتخاب رنگ و کارت‌های محصول با فاصله‌گذاری و کنتراست استاندارد.',
          },
          {
            phase: '۰۳ · تعامل',
            title: 'بازخورد فوری انتخاب ویژگی و سبد خرید',
            detail:
              'پروتوتایپ تغییر لحظه‌ای تصاویر محصول بدون بارگذاری مجدد و سبد خرید کشویی درون‌صفحه‌ای.',
          },
        ],
        interfacePreviewNotes: [
          {
            label: 'نمای اول — صفحه جزئیات محصول',
            caption:
              'چیدمان دوقسمتی که عکاسی استودیویی محصول را در کنار مشخصات منظم و کنترل فوری خرید قرار می‌دهد.',
            layoutType: 'commerce-ui',
          },
          {
            label: 'نمای دوم — گرید مجموعه‌ها',
            caption:
              'کاتالوگ ادیتوریال قابل فیلتر با قاب‌بندی ظریف و حالت‌های پیش‌نمایش دقیق هنگام هاور.',
            layoutType: 'editorial-grid',
          },
        ],
        interactionDemo: {
          title: 'پیش‌نمایش تعاملی انتخاب ویژگی و خرید',
          description:
            'نمایش تغییر آنی وضعیت‌های رابط کاربری بدون بارگذاری مجدد صفحه.',
          states: ['نمای پیش‌فرض', 'انتخاب گزینه', 'افزوده به سبد خرید'],
        },
        techStack: ['React', 'TypeScript', 'Tailwind CSS', 'GSAP ScrollTrigger', 'Design Tokens'],
        outcome:
          'یک سیستم رابط کاربری فروشگاهی منسجم که آرامش بصری ادیتوریال، سلسله‌مراتب دقیق محصول و وضعیت‌های تعاملی واکنش‌گرا را ترکیب می‌کند.',
      },
    ],
  },
};
