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
  { label: 'Meta Ads', to: '/services/facebook-advertising' },
  { label: 'Testimonials', to: '/testimonials' },
  { label: 'Contact', to: '/contact' },
];
