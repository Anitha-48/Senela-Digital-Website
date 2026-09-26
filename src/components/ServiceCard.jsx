import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ServiceIcon from './ServiceIcon';

export default function ServiceCard({ service, title, index = 0 }) {
  return (
    <motion.article
      className="service-card"
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="service-card__icon">
        <ServiceIcon name={service.icon} size={26} />
      </div>
      <h3 className="service-card__title">{title || service.title}</h3>
      <p className="service-card__text">{service.short}</p>
      <Link
        to={`/services/${service.slug}`}
        className="service-card__link"
        aria-label={`Learn more about ${title || service.title}`}
      >
        Learn More <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </motion.article>
  );
}
