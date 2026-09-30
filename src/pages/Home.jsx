import Seo from '../components/Seo';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import WhyChooseUs from '../components/WhyChooseUs';
import Process from '../components/Process';
import FAQ from '../components/FAQ';
import Contact from '../components/Contact';
import '../styles/home.css';

export default function Home() {
  return (
    <>
      <Seo description="Senela Digital helps businesses grow with Google Ads, SEO, social media marketing, website development, e-commerce and creative design." />
      <div className="home-page">
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <Process />
        <FAQ />
        <Contact />
      </div>
    </>
  );
}
