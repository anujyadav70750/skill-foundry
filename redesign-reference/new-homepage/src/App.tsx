import BlogSection from './components/BlogSection';
import ExperienceSection from './components/ExperienceSection';
import Footer from './components/Footer';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import PortfolioSection from './components/PortfolioSection';
import ProjectDiscussSection from './components/ProjectDiscussSection';
import ServicesSection from './components/ServicesSection';
import TestimonialsSection from './components/TestimonialsSection';
import WhyHireMeSection from './components/WhyHireMeSection';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col overflow-x-clip">
      <Header />
      <main className="flex-1 pt-[60px] md:pt-[72px]">
        <HeroSection />
        <ServicesSection />
        <ExperienceSection />
        <WhyHireMeSection />
        <PortfolioSection />
        <TestimonialsSection />
        <ProjectDiscussSection />
        <BlogSection />
      </main>
      <Footer />
    </div>
  );
}
