import { Layout } from '@/components/Layout';
import { Hero } from '@/components/Hero';
import { ServicesGrid } from '@/components/ServicesGrid';
import { Strengths } from '@/components/Strengths';
import { ProfileSection } from '@/components/ProfileSection';
import { Reviews } from '@/components/Reviews';
import { FAQ } from '@/components/FAQ';
import { ContactCTA } from '@/components/ContactCTA';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const Index = () => {
  const containerRef = useScrollReveal();

  return (
    <Layout transparentHeader>
      <div ref={containerRef}>
        <Hero />
        <ServicesGrid />
        <Strengths />
        <ProfileSection />
        <Reviews />
        <FAQ />
        <ContactCTA />
      </div>
    </Layout>
  );
};

export default Index;
