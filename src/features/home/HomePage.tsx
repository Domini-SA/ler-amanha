import { Hero } from './sections/Hero';
import { Faq, FinalCta, Pricing } from './sections/Offer';
import { Audience, Author, Contents, HowItWorks, Problem, Tour } from './sections/Story';

/** Home / oferta — seções na ordem do sitemap (04). */
export function HomePage() {
  return (
    <main id="conteudo">
      <Hero />
      <Problem />
      <HowItWorks />
      <Tour />
      <Contents />
      <Audience />
      <Author />
      <Pricing />
      <Faq />
      <FinalCta />
    </main>
  );
}
