import Seo from '../components/Seo';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import Stats from '../components/Stats';
import WhyChooseUs from '../components/WhyChooseUs';
import Process from '../components/Process';
import Portfolio from '../components/Portfolio';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import CTA from '../components/CTA';
import Contact from '../components/Contact';

export default function Home() {
  return (
    <>
      <Seo description="Senela Digital helps businesses grow with Google Ads, SEO, social media marketing, website development, e-commerce and creative design." />
      <Hero />
      <About />
      <Services />
      <Stats />
      <WhyChooseUs />
      <Process />
      <Portfolio limit={6} />
      <Testimonials />
      <FAQ />
      <CTA />
      <Contact />
    </>
  );
}
