import { ContactExperience } from '../inner-pages';
import { Footer, Header, JsonLd } from '../components';
import { site } from '../data';
import StandardContactForm from './StandardContactForm';

const pageUrl = `${site.url}/contact-us`;
export const metadata = {
  title: 'Contact Us',
  description: 'Tell us what would make your day easier.',
  alternates: { canonical: pageUrl },
};

const contactSchema = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: metadata.title,
  description: metadata.description,
  url: pageUrl,
  mainEntity: {
    '@type': 'Organization',
    name: site.brand,
    url: site.url,
  },
};

export default function Contact() {
  return (
    <>
      <Header />
      <main id="main-content">
        <JsonLd data={contactSchema} />
        <ContactExperience>
          <StandardContactForm endpoint="/api/contact" encoding="form" />
        </ContactExperience>
      </main>
      <Footer />
    </>
  );
}
