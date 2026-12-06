import avatarFounderMaleUrl from '../assets/images/avatar_founder_male.webp';
import avatarSophiaUrl from '../assets/images/avatar_sophia.webp';
import blogThumb4Url from '../assets/images/blog_thumb_4.webp';
import blogUxSketchingUrl from '../assets/images/blog_ux_sketching.webp';
import heroPortraitUrl from '../assets/images/hero_jenny_portrait.webp';
import hirePortraitUrl from '../assets/images/hire_jenny_portrait.webp';
import portfolioEvMobileUrl from '../assets/images/portfolio_ev_mobile.webp';
import portfolioEvWebUrl from '../assets/images/portfolio_ev_web.webp';
import portfolioFinflowWebUrl from '../assets/images/portfolio_finflow_web.webp';
import portfolioFoodExpressUrl from '../assets/images/portfolio_food_express.webp';
import serviceAppMockupUrl from '../assets/images/service_app_mockup.webp';
import serviceWebDesignUrl from '../assets/images/service_web_design.webp';

export interface ServiceThumbnail {
  src: string;
  alt: string;
}

export interface ServiceItem {
  id: number;
  title: string;
  image: string;
  alt: string;
  href: string;
  thumbnails: [ServiceThumbnail, ServiceThumbnail, ServiceThumbnail];
}

export interface ExperienceItem {
  company: string;
  period: string;
  role: string;
  description: string;
  dotColor: 'orange' | 'charcoal';
}

export interface HireStatItem {
  value: number;
  suffix: string;
  label: string;
}

export interface PortfolioProject {
  id: number;
  img1: string;
  alt1: string;
  img2: string;
  alt2: string;
  title: string;
  desc: string;
  tags: string[];
}

export interface TestimonialItem {
  id: number;
  name: string;
  role: string;
  rating: string;
  quote: string;
  avatar: string;
  highlighted?: boolean;
}

export interface BlogPostItem {
  id: number;
  category: string;
  title: string;
  author: string;
  date: string;
  image: string;
  alt: string;
  accentAction?: boolean;
}

export const HERO_PORTRAIT_URL = heroPortraitUrl;

export const HIRE_PORTRAIT_URL = hirePortraitUrl;

const SERVICE_WEB_DESIGN_URL = serviceWebDesignUrl;
const SERVICE_APP_MOCKUP_URL = serviceAppMockupUrl;
const PORTFOLIO_FOOD_EXPRESS_URL = portfolioFoodExpressUrl;
const PORTFOLIO_EV_WEB_URL = portfolioEvWebUrl;
const PORTFOLIO_EV_MOBILE_URL = portfolioEvMobileUrl;
const PORTFOLIO_FINFLOW_WEB_URL = portfolioFinflowWebUrl;
const BLOG_UX_SKETCHING_URL = blogUxSketchingUrl;
const BLOG_THUMB_4_URL = blogThumb4Url;
const AVATAR_FOUNDER_MALE_URL = avatarFounderMaleUrl;
const AVATAR_SOPHIA_URL = avatarSophiaUrl;

const SKILL_FOUNDRY_ORIGIN = 'https://hub.skillfoundry-web.workers.dev';
const SKILL_FOUNDRY_RESOURCE_LIBRARY = `${SKILL_FOUNDRY_ORIGIN}/resources/`;
const SKILL_FOUNDRY_PLACEHOLDER_URL = `${SKILL_FOUNDRY_ORIGIN}/images/placeholder.svg`;
const CAR_TRANSITION_THUMB_URL = `${SKILL_FOUNDRY_ORIGIN}/images/car-transition-hero.svg`;
const KNIGHT_VIDEO_THUMB_URL = `${SKILL_FOUNDRY_ORIGIN}/media/images/resting-medieval-knight-hero.jpg?w=640`;

const categoryLibraryUrl = (category: string) =>
  `${SKILL_FOUNDRY_RESOURCE_LIBRARY}?category=${encodeURIComponent(category)}`;

const emptyCategoryThumbnails = (category: string): ServiceItem['thumbnails'] => {
  const alt = `Skill Foundry placeholder preview for ${category}; no resources are published yet`;
  return [
    { src: SKILL_FOUNDRY_PLACEHOLDER_URL, alt },
    { src: SKILL_FOUNDRY_PLACEHOLDER_URL, alt },
    { src: SKILL_FOUNDRY_PLACEHOLDER_URL, alt },
  ];
};

export const SERVICES: ServiceItem[] = [
  {
    id: 0,
    title: 'AI Video',
    image: CAR_TRANSITION_THUMB_URL,
    alt: 'Create a viral car transition video using AI',
    href: categoryLibraryUrl('AI Video'),
    thumbnails: [
      {
        src: CAR_TRANSITION_THUMB_URL,
        alt: 'Create a viral car transition video using AI',
      },
      {
        src: KNIGHT_VIDEO_THUMB_URL,
        alt: 'Create a trending cinematic medieval knight video',
      },
      {
        src: SKILL_FOUNDRY_PLACEHOLDER_URL,
        alt: 'Skill Foundry placeholder; a third AI Video resource has not been published yet',
      },
    ],
  },
  {
    id: 1,
    title: 'AI Images',
    image: SKILL_FOUNDRY_PLACEHOLDER_URL,
    alt: 'AI Images resources are being prepared',
    href: categoryLibraryUrl('AI Images'),
    thumbnails: emptyCategoryThumbnails('AI Images'),
  },
  {
    id: 2,
    title: 'Automation',
    image: SKILL_FOUNDRY_PLACEHOLDER_URL,
    alt: 'Automation resources are being prepared',
    href: categoryLibraryUrl('Automation'),
    thumbnails: emptyCategoryThumbnails('Automation'),
  },
  {
    id: 3,
    title: 'Video Editing',
    image: SKILL_FOUNDRY_PLACEHOLDER_URL,
    alt: 'Video Editing resources are being prepared',
    href: categoryLibraryUrl('Video Editing'),
    thumbnails: emptyCategoryThumbnails('Video Editing'),
  },
];
export const EXPERIENCES: ExperienceItem[] = [
  {
    company: 'Self-Employed, NYC',
    period: 'Sep 2020 – July 2023',
    role: 'Visual Designer',
    description:
      'Partnered with seed-to-Series B startups to ship cohesive brand systems, high-converting marketing sites, and scalable UI libraries.',
    dotColor: 'orange',
  },
  {
    company: 'Insightancer',
    period: 'Aug 2016 – Sep 2020',
    role: 'UI/UX Designer',
    description:
      'Led research, wireframing, and end-to-end interface design for B2B analytics dashboards and consumer mobile apps across 15+ launches.',
    dotColor: 'charcoal',
  },
  {
    company: 'KG Design Studio',
    period: 'Sep 2015 – Aug 2016',
    role: 'Web Designer',
    description:
      'Crafted responsive web experiences, interactive landing pages, and clean front-end handoff specs for lifestyle and fintech clients.',
    dotColor: 'orange',
  },
];

export const HIRE_STATS: HireStatItem[] = [
  {
    value: 600,
    suffix: '+',
    label: 'Project Completed',
  },
  {
    value: 50,
    suffix: '+',
    label: 'Industry Covered',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 0,
    img1: PORTFOLIO_FOOD_EXPRESS_URL,
    alt1: 'Food Express web application and mobile ordering UI',
    img2: SERVICE_APP_MOCKUP_URL,
    alt2: 'Food Express mobile app checkout screens',
    title: 'Food Express - Food Delivery Solution',
    desc: 'Cross-platform ordering experience combining a high-converting landing page with a mobile checkout that cut drop-off by 32%.',
    tags: ['UI/UX Design', 'Landing Page', 'Wireframe'],
  },
  {
    id: 1,
    img1: SERVICE_WEB_DESIGN_URL,
    alt1: 'PulsePay web marketing and SaaS platform UI',
    img2: PORTFOLIO_FINFLOW_WEB_URL,
    alt2: 'PulsePay responsive billing and analytics dashboard',
    title: 'PulsePay - SaaS Analytics & Billing Suite',
    desc: 'Unified B2B analytics dashboard and marketing site featuring real-time revenue telemetry and streamlined team onboarding.',
    tags: ['Web Design', 'Dashboard', 'Design System'],
  },
  {
    id: 2,
    img1: PORTFOLIO_EV_WEB_URL,
    alt1: 'VoltGo EV charging network web management dashboard',
    img2: PORTFOLIO_EV_MOBILE_URL,
    alt2: 'VoltGo smart EV charging mobile app interface',
    title: 'VoltGo - Smart EV Charging Platform',
    desc: 'Connected EV driver app and station portal with live charger availability maps, real-time kW rings, and one-tap billing.',
    tags: ['UI/UX Design', 'Mobile App', 'Dashboard'],
  },
  {
    id: 3,
    img1: PORTFOLIO_FINFLOW_WEB_URL,
    alt1: 'FinFlow personal wealth and budgeting web dashboard',
    img2: SERVICE_APP_MOCKUP_URL,
    alt2: 'FinFlow mobile banking and investment companion app',
    title: 'FinFlow - Personal Wealth & Budget Suite',
    desc: 'Accessible multi-device personal finance suite unifying portfolio insights, monthly budgeting, and instant mobile transfers.',
    tags: ['Product Design', 'Web App', 'Design System'],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 0,
    name: 'Henry Arthur',
    role: 'CEO, Food Express',
    rating: '5.0',
    quote:
      '"Jenny rebuilt our entire ordering flow from user interviews to final UI. Checkout completion jumped within the first month of launch."',
    avatar: AVATAR_FOUNDER_MALE_URL,
  },
  {
    id: 1,
    name: 'Joshua Arthur',
    role: 'CTO, EV Charger',
    rating: '5.0',
    quote:
      '"Her attention to hierarchy and component consistency saved our engineering team weeks of back-and-forth. Easily the best product designer we\'ve worked with."',
    avatar: AVATAR_FOUNDER_MALE_URL,
    highlighted: true,
  },
  {
    id: 2,
    name: 'Marcus Vance',
    role: 'Product Lead, PulsePay',
    rating: '5.0',
    quote:
      '"From wireframes to final interactive prototypes, Jenny delivered clarity at every milestone and helped us double our landing page signups."',
    avatar: AVATAR_FOUNDER_MALE_URL,
  },
  {
    id: 3,
    name: 'Sophia Lin',
    role: 'VP of Product, VoltGo',
    rating: '5.0',
    quote:
      '"Jenny turned a complex charging telemetry workflow into an effortless mobile experience. Driver onboarding time dropped by nearly half after her redesign."',
    avatar: AVATAR_SOPHIA_URL,
  },
];

export const MARQUEE_ITEMS: string[] = [
  'UX Design',
  'App Design',
  'Dashboard',
  'Wireframe',
  'User Research',
];

export const BLOG_POSTS: BlogPostItem[] = [
  {
    id: 0,
    category: 'UI/UX Design',
    title: 'Design Unraveled: Behind the Scenes of UI/UX Magic',
    author: 'Jenny Smith',
    date: '22 July 2023',
    image: BLOG_THUMB_4_URL,
    alt: 'Designer workstation with UI dashboard and mobile stand',
  },
  {
    id: 1,
    category: 'User Experience',
    title: 'Beyond Aesthetics: Crafting Intuitive UX',
    author: 'Jenny Smith',
    date: '22 July 2023',
    image: BLOG_UX_SKETCHING_URL,
    alt: 'Sketching wireframes on a tablet with stylus',
    accentAction: true,
  },
  {
    id: 2,
    category: 'Design',
    title: 'Pixels & Insights: Unveiling the Art of UI/UX',
    author: 'Jenny Smith',
    date: '22 July 2023',
    image: PORTFOLIO_EV_WEB_URL,
    alt: 'Product designer reviewing interactive dashboard screens',
  },
  {
    id: 3,
    category: 'Design Systems',
    title: 'Design Systems at Scale: From Tokens to Code',
    author: 'Jenny Smith',
    date: '14 Aug 2023',
    image: SERVICE_WEB_DESIGN_URL,
    alt: 'Responsive SaaS design system component layouts',
  },
];
