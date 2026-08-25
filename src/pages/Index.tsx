import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturedUniversities from "@/components/FeaturedUniversities";
import ProvinceExplorer from "@/components/ProvinceExplorer";
import TrendingPrograms from "@/components/TrendingPrograms";
import ReviewsSection from "@/components/ReviewsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import Chatbot from "@/components/Chatbot";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <FeaturedUniversities />
      <ProvinceExplorer />
      <TrendingPrograms />
      <ReviewsSection />
      <CTASection />
      <Footer />
      <ScrollToTop />
      <Chatbot />
    </div>
  );
};

export default Index;
