import { Project, Service, Testimonial } from './types';

export const PERSONAL_INFO = {
  name: 'Designer Uttam',
  shortName: 'Uttam',
  title: 'UI/UX Designer & Landing Page Specialist',
  avatar: '/src/assets/images/uttam_avatar_1784204600082.jpg',
  headline: 'I Design Landing Pages That Turn Visitors Into Customers.',
  subheadline: 'Hi, I\'m Designer Uttam, a UI/UX Designer specializing in modern, high-converting landing pages for startups, businesses, and healthcare brands. I transform ideas into beautiful, user-focused digital experiences using Figma, Framer, ChatGPT, and Lovable AI.',
  quickHighlights: [
    { label: 'Experience', value: '2+ Years of UI/UX Design' },
    { label: 'Placement', value: 'Internship Experience in UI/UX' },
    { label: 'Background', value: 'Diploma in Computer Engineering' },
    { label: 'Stack', value: 'Figma • Framer • AI-Powered Workflow' }
  ],
  bioParagraphs: [
    "Hello! I'm Designer Uttam, a passionate UI/UX Designer focused on creating clean, modern, and conversion-driven landing pages and websites.",
    "With 2 years of design experience and hands-on UI/UX internship experience, I combine creativity with user-centered design to build websites that not only look premium but also deliver real business results.",
    "I hold a Diploma in Computer Engineering, which gives me a strong technical foundation for designing intuitive digital products.",
    "My design process blends traditional UX principles with modern AI tools like ChatGPT and Lovable AI, helping clients move from idea to launch faster while maintaining high design quality."
  ],
  tools: [
    'Figma',
    'Framer',
    'ChatGPT',
    'Lovable AI',
    'AI-assisted Design Workflow'
  ],
  industries: [
    'Healthcare',
    'Nature & Wellness',
    'Personal Brands',
    'Startups',
    'Local Businesses'
  ]
};

export const SERVICES: Service[] = [
  {
    id: 'ui-ux',
    title: 'UI/UX Design',
    description: 'User-focused interfaces that are clean, modern, and easy to navigate.',
    iconName: 'Layout',
    detailsList: [
      'Detailed user journey mapping',
      'Intuitive wireframes and layouts',
      'Consistent design systems & typography hierarchies',
      'Interactive, high-fidelity clickable prototypes'
    ],
    toolsUsed: ['Figma', 'FigJam', 'Pen & Paper']
  },
  {
    id: 'landing-page',
    title: 'Landing Page Design',
    description: 'High-converting landing pages designed to generate leads and increase conversions.',
    iconName: 'TrendingUp',
    detailsList: [
      'Conversion rate optimization (CRO) architecture',
      'Persuasive hero sections and visual anchors',
      'Strong, benefit-driven informational blocks',
      'Clear, frictionless lead capture structures'
    ],
    toolsUsed: ['Figma', 'Framer', 'AI Copywriter']
  },
  {
    id: 'website-design',
    title: 'Website Design',
    description: 'Responsive websites that deliver premium user experiences across all devices.',
    iconName: 'Monitor',
    detailsList: [
      'Responsive design spanning desktop, tablet, and mobile',
      'SEO-friendly, structured semantic layouts',
      'Stunning visual brand alignment',
      'High accessibility (WCAG compliant colors and contrast)'
    ],
    toolsUsed: ['Figma', 'Framer', 'Sleek UI Kits']
  },
  {
    id: 'figma-design',
    title: 'Figma Design',
    description: 'Professional wireframes, UI systems, prototypes, and design handoff.',
    iconName: 'PenTool',
    detailsList: [
      'Robust component libraries with auto-layout v5',
      'Interactive micro-interactions inside Figma',
      'Comprehensive developer handoff blueprints',
      'Pixel-perfect structural grids'
    ],
    toolsUsed: ['Figma', 'Plugins Ecosystem']
  },
  {
    id: 'framer-dev',
    title: 'Framer Website Development',
    description: 'Interactive, responsive websites built in Framer with smooth animations.',
    iconName: 'Zap',
    detailsList: [
      'Ultra-smooth scroll-triggered motion curves',
      'Fast, lightweight, and performant code generation',
      'Custom styled elements and visual layout structures',
      'No-code / low-code speed with developer custom tweaks'
    ],
    toolsUsed: ['Framer', 'Custom React Modules', 'Framer Motion']
  },
  {
    id: 'ai-assisted',
    title: 'AI-Assisted Design',
    description: 'Faster ideation, content creation, and design workflows using ChatGPT and Lovable AI.',
    iconName: 'Sparkles',
    detailsList: [
      'Rapid prototype generation and design ideation',
      'AI-driven placeholder copy crafted for business context',
      'Interactive mockup generation in minutes',
      'Streamlined development and deployment scaffolding'
    ],
    toolsUsed: ['ChatGPT', 'Lovable AI', 'Prompt Engineering']
  }
];

export const RESULTS_DELIVERED = [
  'Modern & Premium UI',
  'Better User Experience',
  'Mobile-Responsive Design',
  'Faster Project Delivery',
  'Higher Landing Page Conversion Potential',
  'Strong Brand Identity',
  'SEO-Friendly Design Structure',
  'Clear Call-to-Action Strategy',
  'Smooth User Journey',
  'Professional Visual Design'
];

export const PROJECTS: Project[] = [
  {
    id: 'healthcare-lp',
    title: 'Healthcare Landing Page',
    description: 'A clean, trustworthy, and conversion-focused landing page designed for healthcare services with appointment booking and patient-friendly navigation.',
    image: '/src/assets/images/healthcare_mockup_1784204552723.jpg',
    category: 'Healthcare',
    tags: ['UI/UX Design', 'Healthcare', 'Framer Dev', 'High Conversion'],
    results: [
      'Designed appointment scheduling workflow in 10 days',
      'Clean accessibility-focused palette utilizing trustworthy soft teals',
      'Interactive clinic map and specialist department lookup cards',
      'Framer optimized loading times reducing bounce potential'
    ],
    clientName: 'Apex Health Services',
    duration: '3 weeks'
  },
  {
    id: 'wellness-web',
    title: 'Nature & Wellness Website',
    description: 'A calming, modern website featuring organic visuals, sustainable branding, and an engaging user experience.',
    image: '/src/assets/images/nature_wellness_mockup_1784204566585.jpg',
    category: 'Nature & Wellness',
    tags: ['Figma Design', 'Organic Visuals', 'Sustainable Brand', 'Web Design'],
    results: [
      'Warm sage green & clay aesthetic aligned to eco-friendly brand identity',
      'Custom animations for calm exploration of sustainable product listings',
      'Built fully structured, interactive educational content journal',
      'Smooth responsive grid that preserves the calming breathing room on mobile'
    ],
    clientName: 'Earth & Essence Wellness',
    duration: '4 weeks'
  },
  {
    id: 'business-lp',
    title: 'Modern Business Landing Page',
    description: 'A sleek landing page for startups and businesses with a focus on lead generation, clear messaging, and premium design.',
    image: '/src/assets/images/business_mockup_1784204578123.jpg',
    category: 'Startups & Business',
    tags: ['Conversion CRO', 'SaaS Theme', 'Glassmorphism UI', 'Lead Form'],
    results: [
      'Bold headline layout with interactive glass-styled feature blocks',
      'Interactive pricing calculator with dynamic plan tier highlighting',
      'Clear, optimized lead generation form capture with visual progression',
      'Figma design system for consistent developer handoff'
    ],
    clientName: 'Veloce SaaS Systems',
    duration: '2 weeks'
  },
  {
    id: 'mobile-ui',
    title: 'Mobile App UI',
    description: 'Designed intuitive mobile interfaces with user-centered navigation and engaging interactions.',
    image: '/src/assets/images/mobile_app_mockup_1784204589870.jpg',
    category: 'Mobile UX',
    tags: ['Mobile UI/UX', 'Figma Prototyping', 'Dark Theme', 'Active Rings'],
    results: [
      'Ergonomic bottom navigation layout matching touch target guidelines',
      'Interactive ring progress indicator for easy real-time metric tracking',
      'Light glowing accent outlines and responsive state feedback',
      'Comprehensive 45-screen wireframe flow with functional prototypes'
    ],
    clientName: 'FitLoop Tracking Inc.',
    duration: '5 weeks'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    stars: 5,
    comment: 'Uttam transformed our idea into a beautiful landing page. The design is modern, clean, and easy to use.',
    clientName: 'Healthcare Client',
    clientRole: 'Operations Director, Apex Health'
  },
  {
    id: 'test-2',
    stars: 5,
    comment: 'Professional communication, fast delivery, and excellent attention to detail. Highly recommended!',
    clientName: 'Startup Founder',
    clientRole: 'CEO, Veloce SaaS'
  },
  {
    id: 'test-3',
    stars: 5,
    comment: 'Our website now looks premium and much more engaging. Great UI/UX skills!',
    clientName: 'Business Owner',
    clientRole: 'Founder, Earth & Essence'
  }
];
