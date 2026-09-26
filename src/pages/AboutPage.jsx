import { Eye, Flag, HeartHandshake } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import About from '../components/About';
import Stats from '../components/Stats';
import WhyChooseUs from '../components/WhyChooseUs';
import Process from '../components/Process';
import CTA from '../components/CTA';
import Reveal from '../components/Reveal';
import '../styles/pages.css';

const pillars = [
  {
    icon: Flag,
    title: 'Our Mission',
    text: 'To help businesses of every size build a strong digital presence with strategies that are honest, measurable and built for long-term growth.',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    text: 'To be the most trusted digital growth partner for Indian businesses, known for creativity, technology and results.',
  },
  {
    icon: HeartHandshake,
    title: 'Our Promise',
    text: 'Clear communication, transparent reporting and a team that genuinely cares about your success.',
  },
];

export default function AboutPage() {
  return (
    <>
      <Seo title="About Us" description="Learn about Senela Digital, a creative digital marketing and technology agency helping businesses grow online." />
      <PageHero
        title="About Senela Digital"
        crumb="About Us"
        subtitle="Strategy, technology and creativity working together to grow your business online."
      />
      <About showButtons={false} />
      <section className="section section--tint" aria-label="Mission, vision and promise">
        <div className="container pillars">
          {pillars.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.1} className="pillar">
              <span className="pillar__icon"><Icon size={24} aria-hidden="true" /></span>
              <h2 className="pillar__title">{title}</h2>
              <p className="pillar__text">{text}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <Stats />
      <WhyChooseUs />
      <Process />
      <CTA />
    </>
  );
}
