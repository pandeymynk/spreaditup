/* ─────────────────────────────────────────────────────────────────────────
   SPREADITUP — ALL STATIC DATA
   Edit this file to update any text, pricing, or content on the site.
   ───────────────────────────────────────────────────────────────────────── */

export const CONTACT_INFO = {
  email: 'sawan.manhas@spreaditup.com',
  phone: '+91 91036 26236',
  phoneHref: 'tel:+919103626236',
  location: 'Jammu, India',
};

export const NAV_LINKS = [
  'Services',
  'Process',
  'Results',
  'Pricing',
  'Why Us',
  'Contact',
];

export const TICKER_ITEMS = [
  '📱 Social Media Management',
  '🎬 Video Editing',
  '📢 Performance Ads',
  '✂️ Content Repurposing',
  '📍 Local SEO',
  '🎨 Graphic Design',
  '📊 Analytics Dashboard',
  '🔄 Retargeting Campaigns',
  '🎥 Reel Production',
  '📧 Email Marketing',
  '🏆 Brand Strategy',
  '📝 Copywriting',
];

export const HERO_STATS = [
  { value: '10×',  label: 'Content Output'     },
  { value: '90',   label: 'Day Results'         },
  { value: 'ALL',  label: 'Platforms Covered'   },
  { value: '1',    label: 'Unified Dashboard'   },
];

export const SERVICES = [
  {
    emoji: '📱',
    accent: '#7c3aed',
    title: 'Social Media Management',
    description:
      'Full management of Instagram, LinkedIn, Facebook & YouTube — daily content, community engagement, reels strategy, and consistent brand voice across every platform.',
    tags: ['Instagram', 'LinkedIn', 'YouTube', 'Facebook'],
  },
  {
    emoji: '✂️',
    accent: '#0d9488',
    title: 'Content & Video Production',
    description:
      'Professional video editing, reel creation, YouTube Shorts, and content production. Colour grading, captions, and music — publish-ready every single week.',
    tags: ['Reels', 'Shorts', 'Long-form', 'Thumbnails'],
  },
  {
    emoji: '🔁',
    accent: '#e11d48',
    title: 'Content Repurposing Engine',
    description:
      'One webinar, podcast or long-form video becomes 10+ assets across 4 platforms. Extract the best 60–90 seconds and multiply your reach without extra filming.',
    tags: ['Webinars', 'Podcasts', 'Interviews', 'Live Streams'],
  },
  {
    emoji: '📢',
    accent: '#f59e0b',
    title: 'Performance Marketing',
    description:
      'Meta Ads + Google Ads with custom audiences, lookalike targeting, A/B creative testing, and weekly CPL optimisation. Every rupee tracked to real leads.',
    tags: ['Meta Ads', 'Google Ads', 'Retargeting', 'A/B Testing'],
  },
  {
    emoji: '🎨',
    accent: '#8b5cf6',
    title: 'Graphic Design',
    description:
      'Social carousels, ad creatives, thumbnails, event banners, brochures, and standees — all branded to your visual identity and delivered print-ready.',
    tags: ['Carousels', 'Banners', 'Brochures', 'Thumbnails'],
  },
  {
    emoji: '📍',
    accent: '#10b981',
    title: 'Local SEO & Offline',
    description:
      'Google My Business optimisation, local search ranking, print collateral, and event promotion — closing the loop from digital visibility to real-world footfall.',
    tags: ['Google My Business', 'Local Search', 'Print', 'Events'],
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    icon: '🔍',
    title: 'Discovery & Audit',
    description:
      'We deep-dive into your brand, audience, competitors, and current content. Full audit report delivered in Week 1.',
  },
  {
    number: '02',
    icon: '🗺️',
    title: 'Strategy & Calendar',
    description:
      'Custom content calendar, brand voice guide, ad account setup, and 90-day roadmap — all before we publish a single post.',
  },
  {
    number: '03',
    icon: '🚀',
    title: 'Execute & Publish',
    description:
      'Our team creates, edits, and publishes content daily. Ads go live with A/B creatives and retargeting pixels installed.',
  },
  {
    number: '04',
    icon: '📊',
    title: 'Optimise & Report',
    description:
      'Weekly performance updates, live shared dashboard, monthly strategy review call, and continuous CPL/ROAS optimisation.',
  },
];

export const RESULTS_STATS = [
  { value: '10×',  label: 'Content per video',       sub: 'Turn 1 asset into 10+ pieces'    },
  { value: '3×',   label: 'Lower cost per lead',     sub: 'vs industry average CPL'         },
  { value: '90%',  label: 'Time saved weekly',       sub: 'For your internal team'          },
  { value: '30%',  label: 'Avg. conversion lift',    sub: 'Within 90 days of go-live'       },
];

export const PLATFORMS = [
  {
    name: 'Instagram',
    emoji: '📸',
    color: '#ec4899',
    focus: 'Reels, Stories, Carousels',
    cadence: 'Daily Stories · 4 Reels/wk',
    goal: 'Awareness & DM leads',
  },
  {
    name: 'LinkedIn',
    emoji: '💼',
    color: '#3b82f6',
    focus: 'Thought leadership, authority posts',
    cadence: '4 posts/week',
    goal: 'B2B leads & credibility',
  },
  {
    name: 'YouTube',
    emoji: '▶️',
    color: '#ef4444',
    focus: 'Long-form + Shorts (repurposed)',
    cadence: '2 Shorts/wk + 2 long-form/mo',
    goal: 'Discovery & SEO traffic',
  },
  {
    name: 'Facebook',
    emoji: '👥',
    color: '#6366f1',
    focus: 'Targeted content & paid ads',
    cadence: '4 posts/week + ads',
    goal: 'Paid lead generation',
  },
];

export const PRICING_PLANS = [
  {
    tier: 'Starter',
    price: '₹25,000',
    per: '/mo',
    isPopular: false,
    accentColor: '#0d9488',
    tagline: 'Ideal for testing & getting started',
    features: [
      '15 social media posts/month',
      'Basic Meta Ads setup',
      '2 platforms managed',
      '10 repurposed short clips',
      'Google My Business update',
      'Monthly performance report',
    ],
  },
  {
    tier: 'Growth',
    price: '₹55,000',
    per: '/mo',
    isPopular: true,
    accentColor: '#7c3aed',
    tagline: 'Full-stack team — zero gaps',
    features: [
      'All 4 platforms managed',
      '15 posts + 8–10 Reels/Shorts/month',
      'Meta Ads + Google Ads management',
      'A/B creative testing weekly',
      'Community management & DM replies',
      'Local SEO & Google Business',
      '2 long-form / webinar repurpose edits',
      'Live shared analytics dashboard',
      '2 offline design pieces',
    ],
  },
  {
    tier: 'Elite',
    price: '₹90,000',
    per: '/mo',
    isPopular: false,
    accentColor: '#e11d48',
    tagline: 'Rapid scaling & market dominance',
    features: [
      'Everything in Growth +',
      'Unlimited assets & revisions',
      'Weekly 1-on-1 strategy call',
      'Email marketing automation',
      'Advanced retargeting sequences',
      'Influencer / ambassador outreach',
      'Customer chatbot setup',
      'Priority support & dedicated manager',
    ],
  },
];

export const PRICING_NOTES = [
  {
    icon: '📋',
    label: 'Contract',
    description: 'Min. 3-month commitment recommended for stable CPL & organic results.',
  },
  {
    icon: '💳',
    label: 'Payment',
    description: '100% advance per billing cycle. No hidden charges.',
  },
  {
    icon: '📈',
    label: 'Ad Budget',
    description: 'Ad spend paid directly to Meta/Google by you. ₹15k–30k/mo recommended.',
  },
  {
    icon: '📊',
    label: 'Reporting',
    description: 'Weekly updates + live Google Sheets dashboard + monthly strategy call.',
  },
];

export const WHY_US_ITEMS = [
  {
    icon: '🧠',
    accent: '#7c3aed',
    title: 'Niche-Specific Expertise',
    description:
      'We don\'t do generic. Every piece of content is built for your exact audience and industry — not recycled from a B2B playbook.',
  },
  {
    icon: '🔢',
    accent: '#0d9488',
    title: 'Content Multiplication Engine',
    description:
      'One recording becomes 10+ assets across 4 platforms. Your existing library is a goldmine we activate immediately.',
  },
  {
    icon: '↔️',
    accent: '#e11d48',
    title: 'Online → Offline Integration',
    description:
      'We close the loop — Local SEO, print collateral, and event campaigns bridge digital visibility with real-world conversions.',
  },
  {
    icon: '👁️',
    accent: '#f59e0b',
    title: 'Radical Transparency',
    description:
      'Live Google Sheets dashboard, weekly WhatsApp/email updates, and monthly video reports. You always know what\'s happening.',
  },
  {
    icon: '🛡️',
    accent: '#8b5cf6',
    title: 'Zero-Risk Pilot',
    description:
      'Start at 50% off for Month 1. If we don\'t show measurable growth, you walk away — no questions, no lock-in.',
  },
  {
    icon: '📞',
    accent: '#10b981',
    title: 'One Team, All Channels',
    description:
      'No juggling vendors. One retainer, one point of contact, every platform managed — so you focus on your core business.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'How soon will I see results?',
    answer:
      'Content engagement typically improves in Month 1. Paid ad leads start Month 2. Conversion/enrollment lifts are measurable by Month 3. We set realistic, KPI-linked timelines from Day 1.',
  },
  {
    question: 'Is ad spend included in the retainer?',
    answer:
      'No — the retainer covers strategy, creative production, and campaign management. Ad spend is billed directly by Meta/Google to you. We recommend ₹15,000–30,000/month to start.',
  },
  {
    question: 'What industries do you work with?',
    answer:
      'EdTech, coaching institutes, e-commerce, SaaS, healthcare, real estate, restaurants, and more. Our systems are fully customised per niche and audience.',
  },
  {
    question: 'Can I cancel anytime?',
    answer:
      'We recommend a minimum 3-month commitment for meaningful results. After that, it\'s month-to-month. No long-term lock-in beyond the initial pilot period.',
  },
  {
    question: 'Do you create the content or do I?',
    answer:
      'We handle everything — scripting, editing, design, captions, hashtags, and scheduling. You just approve before publishing. You can also send raw footage for us to transform.',
  },
  {
    question: 'What\'s in the live dashboard?',
    answer:
      'Follower growth, engagement rate, reel views, leads generated, CPL, ROAS, and local search rankings — all updated in real time in a shared Google Sheet you always own.',
  },
];

export const FOOTER_LINKS = {
  services: [
    'Social Media Management',
    'Performance Marketing',
    'Content Repurposing',
    'Video Editing',
    'Graphic Design',
    'Local SEO & Offline',
  ],
  company: [
    { label: 'About Us',         path: '/about'          },
    { label: 'Case Studies',     path: '/case-studies'   },
    { label: 'Client Portal',    path: null              },
    { label: 'Privacy Policy',   path: '/privacy-policy' },
    { label: 'Terms of Service', path: '/terms'          },
  ],
};
