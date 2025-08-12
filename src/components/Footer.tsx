import { Shield, Github, Twitter, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-card-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <Shield className="h-8 w-8 text-primary" />
              <div>
                <h3 className="text-lg font-bold text-foreground">SafeScan360</h3>
                <p className="text-xs text-muted-foreground">Security Scanner</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Protecting users from online threats with advanced security scanning technology.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-foreground mb-4">Features</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">URL Scanner</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Email Analysis</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">QR Code Scanner</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Security Dashboard</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-foreground mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Security Guide</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">API Documentation</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Support Center</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-foreground mb-4">Connect</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Github className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-card-border text-center text-sm text-muted-foreground">
          <p>&copy; 2024 SafeScan360. All rights reserved. Built with security in mind.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;