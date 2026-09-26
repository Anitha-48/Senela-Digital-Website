import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';

// To use your own logo image, replace src/assets/images/logo-mark.svg
// or set `siteConfig.logo`. Set `showText={false}` for an image-only logo.
export default function Logo({ light = false, showText = true, onClick }) {
  return (
    <Link
      to="/"
      className={`logo ${light ? 'logo--light' : ''}`}
      aria-label={`${siteConfig.name} home`}
      onClick={onClick}
    >
      <img src={siteConfig.logo} alt="Senela Digital Logo" className="logo__mark" width="40" height="40" />
      {showText && (
        <span className="logo__text">
          <span className="logo__name">Senela</span>
          <span className="logo__sub">Digital</span>
        </span>
      )}
    </Link>
  );
}
