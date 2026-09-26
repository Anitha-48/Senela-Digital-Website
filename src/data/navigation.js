import { services } from './services';

const toLinks = (category) =>
  services
    .filter((s) => s.category === category)
    .map((s) => ({ label: s.title, to: `/services/${s.slug}` }));

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  {
    label: 'Digital Marketing',
    to: '/services#digital-marketing',
    children: toLinks('digital-marketing'),
  },
  {
    label: 'Web Services',
    to: '/services#web-services',
    children: toLinks('web-services'),
  },
  {
    label: 'Portfolio',
    to: '/portfolio',
    children: [
      { label: 'Website Works', to: '/portfolio?category=websites' },
      { label: 'AI Video Editing', to: '/portfolio?category=ai-video' },
      { label: 'Ad Creation', to: '/portfolio?category=ads' },
    ],
  },
  { label: 'Testimonials', to: '/testimonials' },
  { label: 'Contact', to: '/contact' },
];
