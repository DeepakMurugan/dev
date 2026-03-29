import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ClientsMarquee from "@/components/ClientsMarquee";
import StatsBar from "@/components/StatsBar";
import Services from "@/components/Services";
import Solutions from "@/components/Solutions";
import WhyLoseMoney from "@/components/WhyLoseMoney";
import WhyChooseUs from "@/components/WhyChooseUs";
import Process from "@/components/Process";
import Results from "@/components/Results";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => (
  <div className="min-h-screen">
    <Navbar />
    <Hero />
    <ClientsMarquee />
    <StatsBar />
    <Services />
    <Solutions />
    <WhyLoseMoney />
    <WhyChooseUs />
    <Process />
    <Results />
    <Testimonials />
    <FAQ />
    <CTASection />
    <Footer />
    <WhatsAppButton />
  </div>
);

export default Index;
