import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Phone } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import ServiceIcon from '../components/ServiceIcon';
import ServiceCard from '../components/ServiceCard';
import Reveal from '../components/Reveal';
import CTA from '../components/CTA';
import NotFound from './NotFound';
import { getServiceBySlug, serviceCategories, services } from '../data/services';
import { siteConfig } from '../data/siteConfig';
import '../styles/services.css';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);
  if (!service) return <NotFound />;

  const category = serviceCategories.find((c) => c.id === service.category);
  const related = services.filter((s) => s.category === service.category && s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <Seo title={service.title} description={service.short} />
      <PageHero title={service.title} crumb={service.title} subtitle={service.short} />

      <section className="section" aria-labelledby="service-overview">
        <div className="container sdetail">
          <Reveal className="sdetail__main">
            <span className="service-card__icon sdetail__icon"><ServiceIcon name={service.icon} size={30} /></span>
            <h2 id="service-overview" className="sdetail__title">How we help with {service.title}</h2>
            <p className="sdetail__text">{service.description}</p>
            <h3 className="sdetail__sub">What&apos;s included</h3>
            <ul className="sd-card__benefits sdetail__benefits">
              {service.benefits.map((b) => (
                <li key={b}><CheckCircle2 size={18} aria-hidden="true" /> {b}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="sdetail__aside">
            <div className="sdetail__box">
              <p className="sdetail__box-cat">{category?.label}</p>
              <h3>Get a free {service.title} consultation</h3>
              <p>Share your goals and we&apos;ll suggest a clear plan with no obligation.</p>
              <Link to={`/contact?service=${encodeURIComponent(service.title)}`} className="btn btn--white btn--block">
                Get Free Digital Audit <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <a href={siteConfig.phoneLink} className="btn btn--glass btn--block">
                <Phone size={18} aria-hidden="true" /> Call {siteConfig.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section service-spotlight" aria-labelledby="service-spotlight-title">
        <div className="container service-spotlight__layout">
          <Reveal className="service-spotlight__image">
            <img src={service.image} alt={`${service.title} service visual`} loading="lazy" />
          </Reveal>
          <Reveal className="service-spotlight__copy" delay={0.1}>
            <span className="service-spotlight__eyebrow">{category?.label}</span>
            <h2 id="service-spotlight-title">{service.benefits[0]}</h2>
            <p>{service.short}</p>
          </Reveal>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section section--tint" aria-labelledby="related-title">
          <div className="container">
            <h2 id="related-title" className="related__title">Related services</h2>
            <div className="services__grid">
              {related.map((s, i) => (
                <ServiceCard key={s.slug} service={s} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
      <CTA />
    </>
  );
}
