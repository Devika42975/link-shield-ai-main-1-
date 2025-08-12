import { useState } from "react";
import { Shield, Scan, AlertTriangle, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-security.jpg";

const HeroSection = () => {
  const [isAnimating, setIsAnimating] = useState(false);

  const scrollToScanner = () => {
    const element = document.getElementById('scanner');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToEducation = () => {
    const element = document.getElementById('education');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleStartScanning = () => {
    setIsAnimating(true);
    setTimeout(() => {
      scrollToScanner();
      setIsAnimating(false);
    }, 300);
  };

  return (
    <section id="hero" className="relative bg-gradient-to-br from-background to-accent/20 py-20 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-primary animate-fade-in">
                <Shield className="h-6 w-6" />
                <span className="text-sm font-medium uppercase tracking-wider">Security First</span>
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold text-foreground leading-tight animate-fade-in-up">
                Scan. Verify.
                <span className="text-primary block">Stay Safe.</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-lg animate-fade-in-up">
                Protect yourself from malicious links, phishing emails, and suspicious QR codes with our advanced security scanner.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up">
              <Button 
                variant="scan" 
                size="lg" 
                className={`text-lg transition-all duration-300 hover:scale-105 ${isAnimating ? 'scale-95' : ''}`}
                onClick={handleStartScanning}
              >
                <Scan className={`h-5 w-5 ${isAnimating ? 'animate-spin' : ''}`} />
                Start Scanning
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="text-lg transition-all duration-300 hover:scale-105"
                onClick={scrollToEducation}
              >
                Learn More
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8 animate-fade-in-up">
              <div className="text-center group cursor-pointer">
                <div className="text-2xl font-bold text-primary group-hover:scale-110 transition-transform duration-300">99.9%</div>
                <div className="text-sm text-muted-foreground">Detection Rate</div>
              </div>
              <div className="text-center group cursor-pointer">
                <div className="text-2xl font-bold text-primary group-hover:scale-110 transition-transform duration-300">50K+</div>
                <div className="text-sm text-muted-foreground">Scans Daily</div>
              </div>
              <div className="text-center group cursor-pointer">
                <div className="text-2xl font-bold text-primary group-hover:scale-110 transition-transform duration-300">24/7</div>
                <div className="text-sm text-muted-foreground">Protection</div>
              </div>
            </div>

            {/* Scroll indicator */}
            <div className="flex justify-center pt-8">
              <button 
                onClick={scrollToScanner}
                className="animate-bounce text-muted-foreground hover:text-primary transition-colors"
              >
                <ChevronDown className="h-6 w-6" />
              </button>
            </div>
          </div>

          <div className="relative group">
            <div className="relative z-10 transition-transform duration-500 group-hover:scale-105">
              <img 
                src={heroImage} 
                alt="SafeScan360 Security Dashboard" 
                className="rounded-2xl shadow-2xl w-full transition-shadow duration-500 group-hover:shadow-3xl"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-2xl transition-opacity duration-500 group-hover:opacity-75"></div>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-safe/5 rounded-full blur-3xl"></div>
    </section>
  );
};

export default HeroSection;