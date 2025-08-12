import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ScannerTabs from "@/components/ScannerTabs";
import Dashboard from "@/components/Dashboard";
import ThreatMonitor from "@/components/ThreatMonitor";
import EducationSection from "@/components/EducationSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <ScannerTabs />
      <Dashboard />
      <ThreatMonitor />
      <EducationSection />
      <Footer />
    </div>
  );
};

export default Index;
