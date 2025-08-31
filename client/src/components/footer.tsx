import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Phone, Mail, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import viveHealthLogo from "@assets/VIVE Logo-02_1756643498925.png";

export default function Footer() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const handleNewsletterSignup = async () => {
    if (!email || !email.includes("@")) {
      toast({
        title: "Invalid Email",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
      return;
    }

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        toast({
          title: "Success!",
          description: "Thank you for subscribing to our newsletter!",
        });
        setEmail("");
      } else {
        throw new Error("Failed to subscribe");
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to subscribe to newsletter. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <footer className="bg-foreground text-white py-16" id="contact" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div data-testid="footer-company">
            <div className="mb-4">
              <img 
                src={viveHealthLogo} 
                alt="Vive Health Logo" 
                className="h-12 w-auto"
                data-testid="footer-vive-health-logo"
              />
            </div>
            <p className="text-gray-300 mb-4" data-testid="footer-company-description">
              Your trusted partner in DME medical supply solutions, supporting healthcare providers across the nation.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-white transition-colors" data-testid="link-linkedin">
                <i className="fab fa-linkedin text-xl"></i>
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors" data-testid="link-facebook">
                <i className="fab fa-facebook text-xl"></i>
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div data-testid="footer-quick-links">
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#categories" className="text-gray-300 hover:text-white transition-colors" data-testid="footer-link-categories">Popular Categories</a></li>
              <li><a href="#sales" className="text-gray-300 hover:text-white transition-colors" data-testid="footer-link-sales">Sales & Promotions</a></li>
              <li><a href="#new-products" className="text-gray-300 hover:text-white transition-colors" data-testid="footer-link-new">New Products</a></li>
              <li><a href="#warehouse" className="text-gray-300 hover:text-white transition-colors" data-testid="footer-link-warehouse">Warehouse Deals</a></li>
            </ul>
          </div>
          
          {/* Resources */}
          <div data-testid="footer-resources">
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors" data-testid="footer-link-guides">Product Guides</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors" data-testid="footer-link-training">Training Materials</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors" data-testid="footer-link-marketing">Marketing Assets</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors" data-testid="footer-link-compliance">Compliance Info</a></li>
            </ul>
          </div>
          
          {/* Contact & Newsletter */}
          <div data-testid="footer-contact">
            <h4 className="font-semibold mb-4">Stay Connected</h4>
            <div className="space-y-2 mb-4">
              <p className="text-gray-300 flex items-center" data-testid="footer-phone">
                <Phone className="mr-2 h-4 w-4" />
                1-800-VIVE-DME
              </p>
              <p className="text-gray-300 flex items-center" data-testid="footer-email">
                <Mail className="mr-2 h-4 w-4" />
                partners@vivehealth.com
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-300 mb-2" data-testid="newsletter-label">Subscribe for updates:</p>
              <div className="flex">
                <Input
                  type="email"
                  placeholder="Your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 rounded-r-none bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:ring-primary focus:border-primary"
                  data-testid="input-newsletter-email"
                />
                <Button 
                  onClick={handleNewsletterSignup}
                  className="bg-primary px-4 py-2 rounded-l-none hover:bg-primary/90"
                  data-testid="button-newsletter-signup"
                >
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Footer */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-300 text-sm mb-4 md:mb-0" data-testid="footer-copyright">
              © 2024 Vive Health. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-300 hover:text-white transition-colors" data-testid="footer-link-privacy">Privacy Policy</a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors" data-testid="footer-link-terms">Terms of Service</a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors" data-testid="footer-link-accessibility">Accessibility</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
