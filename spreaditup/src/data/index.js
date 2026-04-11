/* ─────────────────────────────────────────────────────────────────────────
   SPREADITUP — ALL STATIC DATA
   Edit this file to update any text, pricing, or content on the site.
   ───────────────────────────────────────────────────────────────────────── */

export const CONTACT_INFO = {
  email: "contact@spreaditup.com",
  phone: "6006296496",
  phoneHref: "tel:6006296496",
  location: "Jammu, India",
};

export const NAV_LINKS = [
  "Services",
  "Process",
  "Results",
  "Pricing",
  "Why Us",
  "Contact",
];

export const TICKER_ITEMS = [
  "📱 Social Media Management",
  "🎬 Video Production & Editing",
  "📢 Paid Advertising",
  "🔁 Content Multiplication",
  "📍 Local Business Growth",
  "🎨 Creative Design",
  "📊 Performance Analytics",
  "🔄 Audience Retargeting",
  "🎥 Reel & Short-Form Video",
  "📧 Community Engagement",
  "🏆 Strategic Planning",
  "💡 Brand Positioning",
];

export const HERO_STATS = [
  { value: "15×", label: "Content Multiplier" },
  { value: "30", label: "Days to Results" },
  { value: "7+", label: "Platforms Managed" },
  { value: "100%", label: "Transparency" },
];

export const SERVICES = [
  {
    emoji: "📱",
    accent: "#6366f1",
    title: "Social Media Management",
    description:
      "End-to-end social presence across all major platforms. We handle content strategy, daily posting, community management, and audience engagement — keeping your brand active and connected 24/7 with zero gaps.",
    tags: ["Instagram", "LinkedIn", "YouTube", "Facebook", "TikTok"],
  },
  {
    emoji: "✂️",
    accent: "#06b6d4",
    title: "Video Production & Editing",
    description:
      "From concept to delivery. Professional video editing, cinematic reels, YouTube Shorts, tutorials, and testimonials. Color grading, motion graphics, captions, and audio — all broadcast-quality, ready to go live.",
    tags: ["Reels", "Shorts", "Long-form", "Testimonials", "Tutorials"],
  },
  {
    emoji: "🔁",
    accent: "#ec4899",
    title: "Content Multiplication",
    description:
      "Transform one content piece into 15+ assets across all platforms. Repurpose webinars, podcasts, live streams, and blog posts into short-form videos, carousels, infographics, and social snippets instantly.",
    tags: ["Webinars", "Podcasts", "Blog Posts", "Live Streams"],
  },
  {
    emoji: "📢",
    accent: "#f59e0b",
    title: "Paid Advertising",
    description:
      "Strategic paid campaigns on Meta, Google, and LinkedIn. Custom audience segmentation, dynamic creative testing, conversion tracking, and real-time optimization to maximize ROI and minimize wasted spend.",
    tags: ["Meta Ads", "Google Ads", "LinkedIn Ads", "Retargeting"],
  },
  {
    emoji: "🎨",
    accent: "#8b5cf6",
    title: "Creative & Design",
    description:
      "Stunning visual assets built for conversion. Social carousels, ad mockups, thumbnails, infographics, banners, brochures, and print collateral — all aligned with your brand identity and optimized for each platform.",
    tags: ["Brand Design", "Ad Creatives", "Infographics", "Print Ready"],
  },
  {
    emoji: "📍",
    accent: "#10b981",
    title: "Local Business Growth",
    description:
      "Dominate local search rankings and drive foot traffic. Google My Business optimization, local SEO strategy, location-based ads, review management, and offline promotion to connect digital visibility with real-world sales.",
    tags: ["Google My Business", "Local SEO", "Reviews", "Foot Traffic"],
  },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    icon: "🔍",
    title: "Comprehensive Audit",
    description:
      "Complete analysis of your brand, audience, competitive landscape, and current performance. Detailed insights report delivered within Week 1 with clear action items.",
  },
  {
    number: "02",
    icon: "🗺️",
    title: "Strategic Planning",
    description:
      "Customized content calendar, brand messaging framework, ad strategy, and 6-month growth roadmap — all finalized before we create a single asset.",
  },
  {
    number: "03",
    icon: "🚀",
    title: "Full Execution",
    description:
      "Daily content creation, video production, platform publishing, and paid campaign launches. Everything coordinated across all channels with consistent quality and messaging.",
  },
  {
    number: "04",
    icon: "📊",
    title: "Continuous Optimization",
    description:
      "Real-time analytics tracking, weekly performance reports, live dashboards, monthly strategy calls, and data-driven adjustments to maximize results and efficiency.",
  },
];

export const RESULTS_STATS = [
  {
    value: "15×",
    label: "More content pieces",
    sub: "From every single asset created",
  },
  { value: "50%", label: "Lower acquisition cost", sub: "Within 60 days" },
  { value: "80%", label: "Time freed up", sub: "For your core business" },
  {
    value: "3-5X",
    label: "Faster growth",
    sub: "Compared to DIY efforts",
  },
];

export const PLATFORMS = [
  {
    name: "Instagram",
    emoji: "📸",
    color: "#ec4899",
    focus: "Reels, Stories, Carousels",
    cadence: "Daily Stories · 5 Reels/wk",
    goal: "Engagement, DM leads, Awareness",
  },
  {
    name: "LinkedIn",
    emoji: "💼",
    color: "#3b82f6",
    focus: "Thought leadership, industry insights",
    cadence: "5 posts/week",
    goal: "B2B leads, Authority, Credibility",
  },
  {
    name: "YouTube",
    emoji: "▶️",
    color: "#ef4444",
    focus: "Long-form & Shorts (repurposed)",
    cadence: "4 Shorts/wk + 2 long-form/mo",
    goal: "Organic discovery, SEO, Authority",
  },
  {
    name: "Facebook",
    emoji: "👥",
    color: "#6366f1",
    focus: "Community, engagement, paid campaigns",
    cadence: "5 posts/week + strategic ads",
    goal: "Lead generation, conversions",
  },
];

export const PRICING_PLANS = [
  {
    tier: "Starter",
    priceINR: 29999,
    per: "/mo",
    isPopular: false,
    accentColor: "#06b6d4",
    tagline: "Perfect for startups & SMBs",
    features: [
      "2 social platforms managed",
      "20 social posts/month",
      "5 short-form video pieces",
      "Basic Meta Ads setup & management",
      "Google My Business optimization",
      "Monthly performance report",
      "Email support",
    ],
  },
  {
    tier: "Growth",
    priceINR: 59999,
    per: "/mo",
    isPopular: true,
    accentColor: "#6366f1",
    tagline: "Full-service social & ad management",
    features: [
      "All 4 major platforms managed",
      "25 social posts + 15 Reels/Shorts",
      "Meta Ads + Google Ads + LinkedIn Ads",
      "Weekly A/B creative testing",
      "Community management & engagement",
      "Content repurposing (15+ assets/week)",
      "Local SEO & Google Business Pro",
      "Live analytics dashboard",
      "4 graphic design pieces/month",
      "Monthly strategy call",
    ],
  },
  {
    tier: "Elite",
    priceINR: 99999,
    per: "/mo",
    isPopular: false,
    accentColor: "#ec4899",
    tagline: "Enterprise-grade excellence",
    features: [
      "Everything in Growth +",
      "Unlimited content & revisions",
      "Weekly 1-on-1 strategy sessions",
      "Email marketing automation setup",
      "Advanced audience retargeting",
      "Influencer partnership outreach",
      "Chatbot & automation setup",
      "PR & media relations support",
      "Dedicated account manager",
      "24/7 priority support",
      "Custom video production (2/mo)",
    ],
  },
];

export const PRICING_NOTES = [
  {
    icon: "📋",
    label: "Commitment",
    description:
      "Minimum 3-month engagement recommended for optimal results and strategy alignment.",
  },
  {
    icon: "💳",
    label: "Billing",
    description: "Monthly retainer + separate ad spend budget managed by us.",
  },
  {
    icon: "📢",
    label: "Recommended Ad Budget",
    description:
      "₹20,000–₹50,000/month (INR) or $240–$600/month (USD) for measurable paid results.",
  },
  {
    icon: "📊",
    label: "Reporting & Transparency",
    description:
      "Real-time dashboard + weekly updates + monthly strategy review calls.",
  },
];

export const WHY_US_ITEMS = [
  {
    icon: "🧠",
    accent: "#6366f1",
    title: "Deep Industry Expertise",
    description:
      "We specialize in your niche. Every strategy, every piece of content is built specifically for your audience — not generic templates recycled from a playbook.",
  },
  {
    icon: "🔢",
    accent: "#06b6d4",
    title: "Content Multiplication",
    description:
      "One webinar, podcast, or video becomes 15+ assets across all platforms. Maximize your content ROI without proportional effort or spend.",
  },
  {
    icon: "↔️",
    accent: "#ec4899",
    title: "Omnichannel Execution",
    description:
      "Social, ads, SEO, email, and offline — all coordinated under one strategy. No more disconnected campaigns or vendor chaos.",
  },
  {
    icon: "👁️",
    accent: "#f59e0b",
    title: "Complete Transparency",
    description:
      "Live dashboards, weekly updates, monthly video reports. You track every metric in real-time — no surprises, full visibility.",
  },
  {
    icon: "🛡️",
    accent: "#8b5cf6",
    title: "Low-Risk Engagement",
    description:
      "Start with a 1-month pilot at 50% discount. If we don't deliver results, walk away risk-free. Performance-backed agreements only.",
  },
  {
    icon: "📞",
    accent: "#10b981",
    title: "One Dedicated Team",
    description:
      "Single point of contact, one unified strategy, full platform management. No vendor juggling — just one retainer for everything.",
  },
];

export const FAQ_ITEMS = [
  {
    question: "How quickly will I see results?",
    answer:
      "Engagement typically improves within Week 2-3. Paid leads start flowing by Week 4-6. Measurable conversion lifts and ROI are visible by Month 3. We set realistic timelines and track KPIs from Day 1.",
  },
  {
    question: "Is the ad budget included in the retainer?",
    answer:
      "No — the retainer covers all strategy, content creation, and campaign management. Ad spend (Meta, Google, LinkedIn) is paid separately, directly to the platforms. We recommend ₹20,000–₹50,000/month.",
  },
  {
    question: "What industries and niches do you serve?",
    answer:
      "EdTech, online coaching, e-commerce, SaaS, agencies, healthcare, real estate, restaurants, and more. We customize every strategy to your specific audience and market.",
  },
  {
    question: "Can I cancel or pause my contract?",
    answer:
      "After a 3-month minimum commitment, it's month-to-month with no lock-in. Pause is always an option. We're confident we'll retain you based on results.",
  },
  {
    question: "Do you handle all content creation, or do I provide assets?",
    answer:
      "We handle everything — scripting, filming, editing, design, captions, hashtags, and scheduling. Or, if you have existing content, we repurpose it into 15+ pieces. It's your choice.",
  },
  {
    question: "What metrics will I track in real-time?",
    answer:
      "Live dashboard shows follower growth, engagement rates, video views, leads generated, CPL, ROAS, local search rankings, and ad performance. Updated daily in a shared, owned-by-you sheet.",
  },
  {
    question: "How is success measured?",
    answer:
      "We track KPIs aligned with your goals — leads, sales, awareness, or engagement. Monthly reports break down what worked, what didn't, and optimization for next month.",
  },
  {
    question: "Do you offer a trial or pilot?",
    answer:
      "Yes — start with Month 1 at 50% discount to test the partnership. If no measurable results appear, full refund, no questions. Risk-free trial to build confidence.",
  },
];

export const FOOTER_LINKS = {
  services: [
    "Social Media Management",
    "Performance Marketing",
    "Content Repurposing",
    "Video Editing",
    "Graphic Design",
    "Local SEO & Offline",
  ],
  company: [
    { label: "About Us", path: "/about" },
    { label: "Case Studies", path: "/case-studies" },
    { label: "Client Portal", path: null },
    { label: "Privacy Policy", path: "/privacy-policy" },
    { label: "Terms of Service", path: "/terms" },
  ],
};
