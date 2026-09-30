import { Link } from 'react-router-dom';
import { Mail, Phone } from 'lucide-react';
import Logo from './Logo';
import SocialLinks from './SocialLinks';
import { siteConfig } from '../data/siteConfig';
import { getServiceBySlug } from '../data/services';
import '../styles/footer.css';

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Testimonials', to: '/testimonials' },
  { label: 'Contact', to: '/contact' },
];

const marketingSlugs = ['google-ads', 'youtube-advertising', 'social-media-ads', 'seo-optimization', 'content-seo', 'facebook-advertising'];
const webSlugs = ['web-development', 'software-development', 'ecommerce-development', 'wordpress-development', 'graphic-designing'];

const toLinks = (slugs) =>
  slugs.map(getServiceBySlug).filter(Boolean).map((s) => ({ label: s.title, to: `/services/${s.slug}` }));

function Column({ title, links }) {
  return (
    <nav className="footer__col" aria-label={title}>
      <h3 className="footer__heading">{title}</h3>
      <ul>
        {links.map((l) => (
          <li key={l.to}>
            <Link to={l.to}>{l.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo light />
          <p>{siteConfig.description}</p>
          <ul className="footer__contact">
            <li>
              <Phone size={16} aria-hidden="true" />
              <a href={siteConfig.phoneLink}>{siteConfig.phone}</a>
            </li>
            <li>
              <Mail size={16} aria-hidden="true" />
              <a href={siteConfig.emailLink}>{siteConfig.email}</a>
            </li>
          </ul>
          <SocialLinks className="social-links--footer" />
        </div>
        <Column title="Quick Links" links={quickLinks} />
        <Column title="Digital Marketing" links={toLinks(marketingSlugs)} />
        <Column title="Web Services" links={toLinks(webSlugs)} />
      </div>
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>© {siteConfig.year} {siteConfig.name}. All Rights Reserved.</p>
          <ul>
            <li><Link to="/privacy-policy">Privacy Policy</Link></li>
            <li><Link to="/terms">Terms &amp; Conditions</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
