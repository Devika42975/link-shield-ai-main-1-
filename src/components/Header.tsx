import { useState } from "react";
import { Shield, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header className="bg-card border-b border-card-border sticky top-0 z-50 backdrop-blur-sm bg-card/95">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => scrollToSection('hero')}>
            <Shield className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-xl font-bold text-foreground">SafeScan360</h1>
              <p className="text-xs text-muted-foreground">Security Scanner</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center space-x-6">
            <button 
              onClick={() => scrollToSection('scanner')} 
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Scanner
            </button>
            <button 
              onClick={() => scrollToSection('dashboard')} 
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Dashboard
            </button>
            <button 
              onClick={() => scrollToSection('education')} 
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Education
            </button>
          </nav>

          <Button 
            variant="ghost" 
            size="icon" 
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-card-border bg-card">
            <nav className="py-4 space-y-2">
              <button 
                onClick={() => scrollToSection('scanner')} 
                className="block w-full text-left px-4 py-2 text-muted-foreground hover:text-primary hover:bg-accent transition-colors"
              >
                Scanner
              </button>
              <button 
                onClick={() => scrollToSection('dashboard')} 
                className="block w-full text-left px-4 py-2 text-muted-foreground hover:text-primary hover:bg-accent transition-colors"
              >
                Dashboard
              </button>
              <button 
                onClick={() => scrollToSection('education')} 
                className="block w-full text-left px-4 py-2 text-muted-foreground hover:text-primary hover:bg-accent transition-colors"
              >
                Education
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;