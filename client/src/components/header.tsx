import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Search, User, ShoppingCart, Menu } from "lucide-react";
import viveHealthLogo from "@assets/VIVE Logo-02_1756643498925.png";

export default function Header() {
  const [searchQuery, setSearchQuery] = useState("");
  
  return (
    <header className="sticky top-0 z-50 glass-effect border-b border-border premium-shadow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center" data-testid="logo-container">
            <img 
              src={viveHealthLogo} 
              alt="Vive Health Logo" 
              className="h-10 w-auto"
              data-testid="vive-health-logo"
            />
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8" data-testid="desktop-navigation">
            <a href="#categories" className="text-foreground hover:text-primary font-medium transition-colors" data-testid="link-categories">
              Popular Categories
            </a>
            <a href="#sales" className="text-foreground hover:text-primary font-medium transition-colors" data-testid="link-sales">
              Sales
            </a>
            <a href="#resources" className="text-foreground hover:text-primary font-medium transition-colors" data-testid="link-resources">
              Resources
            </a>
            <a href="#retail-solutions" className="text-foreground hover:text-primary font-medium transition-colors" data-testid="link-retail-solutions">
              Retail Solutions
            </a>
            <a href="#contact" className="text-foreground hover:text-primary font-medium transition-colors" data-testid="link-contact">
              Contact
            </a>
          </nav>
          
          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {/* Search Bar */}
            <div className="hidden sm:flex items-center">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-64 pl-10 pr-4"
                  data-testid="input-search"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              </div>
            </div>
            
            {/* User Account */}
            <Button variant="ghost" size="icon" data-testid="button-user-account">
              <User className="h-5 w-5" />
            </Button>
            
            {/* Cart */}
            <Button variant="ghost" size="icon" className="relative" data-testid="button-cart">
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center" data-testid="cart-count">
                3
              </span>
            </Button>
            
            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden" data-testid="button-mobile-menu">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px]" data-testid="mobile-menu">
                <nav className="flex flex-col space-y-4 mt-8">
                  <a href="#categories" className="text-foreground hover:text-primary font-medium py-2" data-testid="mobile-link-categories">
                    Popular Categories
                  </a>
                  <a href="#sales" className="text-foreground hover:text-primary font-medium py-2" data-testid="mobile-link-sales">
                    Sales
                  </a>
                  <a href="#resources" className="text-foreground hover:text-primary font-medium py-2" data-testid="mobile-link-resources">
                    Resources
                  </a>
                  <a href="#retail-solutions" className="text-foreground hover:text-primary font-medium py-2" data-testid="mobile-link-retail-solutions">
                    Retail Solutions
                  </a>
                  <a href="#contact" className="text-foreground hover:text-primary font-medium py-2" data-testid="mobile-link-contact">
                    Contact
                  </a>
                </nav>
                
                {/* Mobile Search */}
                <div className="mt-8">
                  <div className="relative">
                    <Input
                      type="text"
                      placeholder="Search products..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 pr-4"
                      data-testid="mobile-input-search"
                    />
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
