import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import Contact from '../components/Contact';


export default function ContactPage() {
  return (
    <>
      <Seo title="Contact" description="Contact Senela Digital for a free digital audit. Call 9585901999 or email senela@gmail.com." />
      <PageHero
        title="Let's Talk About Your Business"
        crumb="Contact"
        subtitle="Get a free digital audit and a clear plan for your next stage of growth."
      />
      <Contact showHeading={false} />
      
    </>
  );
}
