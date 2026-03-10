import { Link } from "react-router-dom";
import { Sprout } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border bg-card/50">
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-1">
          <Link to="/" className="flex items-center gap-2 mb-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-primary text-primary-foreground">
              <Sprout className="h-4 w-4" />
            </div>
            <span className="text-lg font-bold font-sans">
              Farm<span className="text-gradient">Share</span>
            </span>
          </Link>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Democratizing agricultural investment in Africa through blockchain technology.
          </p>
        </div>

        <div>
          <h4 className="font-sans font-semibold text-sm mb-3 text-foreground">Platform</h4>
          <div className="flex flex-col gap-2">
            <Link to="/dashboard" className="text-sm text-muted-foreground hover:text-primary transition-colors">Browse Farms</Link>
            <Link to="/farmers" className="text-sm text-muted-foreground hover:text-primary transition-colors">For Farmers</Link>
            <Link to="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">About Us</Link>
          </div>
        </div>

        <div>
          <h4 className="font-sans font-semibold text-sm mb-3 text-foreground">Resources</h4>
          <div className="flex flex-col gap-2">
            <span className="text-sm text-muted-foreground">Documentation</span>
            <span className="text-sm text-muted-foreground">Whitepaper</span>
            <span className="text-sm text-muted-foreground">FAQs</span>
          </div>
        </div>

        <div>
          <h4 className="font-sans font-semibold text-sm mb-3 text-foreground">Legal</h4>
          <div className="flex flex-col gap-2">
            <span className="text-sm text-muted-foreground">Privacy Policy</span>
            <span className="text-sm text-muted-foreground">Terms of Service</span>
            <span className="text-sm text-muted-foreground">Disclaimer</span>
          </div>
        </div>
      </div>

      <div className="mt-10 pt-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs text-muted-foreground">
          © 2026 FarmShare Africa. All rights reserved. Built on Hedera.
        </p>
        <div className="flex gap-4 text-muted-foreground">
          <span className="text-xs hover:text-primary transition-colors cursor-pointer">Twitter</span>
          <span className="text-xs hover:text-primary transition-colors cursor-pointer">Discord</span>
          <span className="text-xs hover:text-primary transition-colors cursor-pointer">LinkedIn</span>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
