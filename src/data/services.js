// ---------------------------------------------------------------
// All services. Edit titles, descriptions and benefits here.
// `icon` must match a key in src/components/ServiceIcon.jsx
// `featured: true` services show on the home page (in `homeOrder`).
// ---------------------------------------------------------------

export const serviceCategories = [
  { id: 'digital-marketing', label: 'Digital Marketing' },
  { id: 'web-services', label: 'Web Services' },
];

export const services = [
  // ---------------- Digital Marketing ----------------
  {
    slug: 'google-ads',
    title: 'Google Ads',
    category: 'digital-marketing',
    icon: 'google-ads',
    short: 'Reach the right customers at the right moment with targeted paid search campaigns.',
    description:
      'We plan, build and manage Google Search, Display and Performance Max campaigns around the keywords your customers actually use, so every rupee of ad spend works toward enquiries and sales.',
    benefits: [
      'Keyword research and competitor analysis',
      'High-converting ad copy and extensions',
      'Conversion tracking set up correctly',
      'Weekly bid and budget optimisation',
    ],
  },
  {
    slug: 'youtube-advertising',
    title: 'YouTube Advertising',
    category: 'digital-marketing',
    icon: 'youtube',
    short: 'Reach your audience through engaging video advertising campaigns.',
    description:
      'Put your brand in front of viewers with skippable, bumper and in-feed video ads, targeted by interest, location and intent, and measured against real business goals.',
    benefits: [
      'Audience and placement targeting',
      'Video ad scripting and editing support',
      'Brand awareness and lead campaigns',
      'View-through and conversion reporting',
    ],
  },
  {
    slug: 'social-media-ads',
    title: 'Social Media Ads',
    category: 'digital-marketing',
    icon: 'social',
    short: 'Build meaningful audience engagement through strategic social media campaigns.',
    description:
      'Campaigns across Instagram, Facebook and LinkedIn that combine scroll-stopping creatives with precise audience targeting to grow followers, engagement and leads.',
    benefits: [
      'Platform-specific campaign strategy',
      'Creative design for posts, reels and stories',
      'Retargeting and lookalike audiences',
      'Monthly performance insights',
    ],
  },
  {
    slug: 'content-seo',
    title: 'Content & SEO',
    category: 'digital-marketing',
    icon: 'content',
    short: 'Create useful, search-friendly content that builds authority and visibility.',
    description:
      'Blogs, landing pages and service pages written for people first and optimised for search, so your website answers customer questions and ranks for them.',
    benefits: [
      'Topic and keyword planning',
      'SEO-optimised blogs and web copy',
      'Content calendars that stay consistent',
      'Refreshing and improving existing pages',
    ],
  },
  {
    slug: 'facebook-advertising',
    title: 'Facebook Advertising',
    category: 'digital-marketing',
    icon: 'facebook-ads',
    short: 'Reach targeted audiences through creative and data-driven Facebook campaigns.',
    description:
      'Lead generation, traffic and sales campaigns on Facebook and Instagram, built on Meta Pixel data and tested creative so costs go down while results go up.',
    benefits: [
      'Meta Pixel and event setup',
      'Lead form and WhatsApp campaigns',
      'A/B testing of creatives and audiences',
      'Cost-per-lead focused optimisation',
    ],
  },
  {
    slug: 'seo-optimization',
    title: 'SEO Optimization',
    category: 'digital-marketing',
    icon: 'seo',
    short: 'Improve your search visibility and attract consistent organic traffic.',
    description:
      'Technical, on-page and local SEO that fixes what holds your website back and helps you appear when nearby customers search for your services.',
    benefits: [
      'Complete technical SEO audit',
      'On-page and speed improvements',
      'Google Business Profile optimisation',
      'Quality link building and ranking reports',
    ],
  },
  {
    slug: 'digital-marketing-agency',
    title: 'Digital Marketing Advertising Agency',
    category: 'digital-marketing',
    icon: 'agency',
    short: 'A complete, managed digital marketing team for your business.',
    description:
      'One partner for strategy, ads, SEO, social media and creatives. We become your extended marketing team and report on the numbers that matter to your business.',
    benefits: [
      'Integrated multi-channel strategy',
      'Dedicated account manager',
      'Unified monthly reporting',
      'Flexible retainers for growing businesses',
    ],
  },

  // ---------------- Web Services ----------------
  {
    slug: 'web-development',
    title: 'Web Development',
    category: 'web-services',
    icon: 'web',
    short: 'Build fast, responsive and conversion-focused websites that represent your brand.',
    description:
      'Custom business websites designed around your customers and built for speed, mobile devices and search engines, with clear calls to action on every page.',
    benefits: [
      'Custom UI/UX design',
      'Mobile-first, responsive build',
      'SEO-ready structure and fast loading',
      'Easy content updates after launch',
    ],
  },
  {
    slug: 'software-development',
    title: 'Software Development',
    category: 'web-services',
    icon: 'software',
    short: 'Custom software and web applications that simplify how you work.',
    description:
      'Dashboards, CRMs, booking systems and internal tools tailored to your workflow, built with modern, maintainable technology.',
    benefits: [
      'Requirement analysis and planning',
      'Custom web applications and portals',
      'API and third-party integrations',
      'Ongoing maintenance and support',
    ],
  },
  {
    slug: 'ecommerce-development',
    title: 'E-commerce Development',
    category: 'web-services',
    icon: 'ecommerce',
    short: 'Create scalable online stores designed for better customer experiences and conversions.',
    description:
      'Online stores with smooth product browsing, secure payments and simple order management, designed to turn visitors into repeat customers.',
    benefits: [
      'Product catalogue and inventory setup',
      'Payment gateway and shipping integration',
      'Checkout optimised for conversions',
      'Store analytics and marketing tools',
    ],
  },
  {
    slug: 'wordpress-development',
    title: 'WordPress Development',
    category: 'web-services',
    icon: 'wordpress',
    short: 'Flexible WordPress websites you can manage with ease.',
    description:
      'Professional WordPress websites and WooCommerce stores with custom themes, fast hosting setup and an admin panel your team can use confidently.',
    benefits: [
      'Custom theme design',
      'WooCommerce stores',
      'Speed and security hardening',
      'Training for your team',
    ],
  },
  {
    slug: 'graphic-designing',
    title: 'Graphic Designing',
    category: 'web-services',
    icon: 'design',
    short: 'Create professional visual identities, social media creatives and advertising designs.',
    description:
      'Logos, brand kits, social media creatives, brochures and ad designs that give your business a consistent, professional look everywhere it appears.',
    benefits: [
      'Logo and brand identity design',
      'Social media post and reel creatives',
      'Brochures, flyers and banners',
      'Ad creatives for every platform',
    ],
  },
];

// Order of the nine cards on the home page "Our Unique Marketing Ideas" section
export const homeServiceSlugs = [
  'google-ads',
  'seo-optimization',
  'web-development',
  'social-media-ads',
  'youtube-advertising',
  'content-seo',
  'facebook-advertising',
  'ecommerce-development',
  'graphic-designing',
];

// Home page uses slightly different titles for two cards
export const homeTitleOverrides = {
  'web-development': 'Website Development',
  'social-media-ads': 'Social Media Marketing',
};

export const getServiceBySlug = (slug) => services.find((s) => s.slug === slug);
export const getServicesByCategory = (category) =>
  services.filter((s) => s.category === category);
