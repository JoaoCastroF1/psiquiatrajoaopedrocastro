import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AuthorityStrip from "@/components/AuthorityStrip";
import HowItWorksSection from "@/components/HowItWorksSection";
import AboutSection from "@/components/AboutSection";
import AudienceSection from "@/components/AudienceSection";
import StudentsLocalSection from "@/components/StudentsLocalSection";
import ServicesPreview from "@/components/ServicesPreview";
import MethodSection from "@/components/MethodSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import BlogPreviewSection from "@/components/BlogPreviewSection";
import CTASection from "@/components/CTASection";

import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import JsonLd from "@/components/JsonLd";
import PageHead from "@/components/PageHead";
import { homeFaqs } from "@/data/homeFaqs";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: homeFaqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

const Index = () => {
  return (
    <div className="min-h-screen">
      <PageHead
        title="Dr. João Pedro Castro · Psiquiatra e Psicogeriatra em BH"
        description="Psiquiatra e psicogeriatra em Belo Horizonte. Atendimento para depressão, ansiedade, TDAH, bipolaridade, demências e Alzheimer. CRM 83920."
        url="https://www.drjoaopedrocastro.com.br/"
      />
      <JsonLd data={faqJsonLd} />
      <Navbar />
      <HeroSection />
      <AuthorityStrip />
      <HowItWorksSection />
      <AboutSection />
      <TestimonialsSection />
      <AudienceSection />
      <StudentsLocalSection />
      <ServicesPreview />
      <MethodSection />
      <FAQSection />
      <BlogPreviewSection />
      <CTASection />
      
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
