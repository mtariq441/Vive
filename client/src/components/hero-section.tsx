import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/Premium_medical_equipment_showroom_55c65fb2.png";

export default function HeroSection() {
  return (
    <section className="premium-hero py-16 lg:py-24" data-testid="hero-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl lg:text-6xl font-bold premium-text leading-tight mb-6" data-testid="hero-headline">
              Your Trusted Partner in DME Medical Supply Solutions
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed" data-testid="hero-description">
              Reliable, comprehensive product range designed for DME partners who prioritize quality patient care and business growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="luxury-button px-8 py-4 text-lg"
                data-testid="button-shop-categories"
              >
                Shop Popular Categories
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="accent-luxury-button px-8 py-4 text-lg"
                data-testid="button-warehouse-deals"
              >
                Explore Warehouse Deals
              </Button>
            </div>
          </div>
          <div className="relative">
            <img 
              src={heroImage} 
              alt="Premium medical equipment showroom with professional healthcare setting" 
              className="rounded-xl premium-shadow floating-animation w-full h-auto"
              data-testid="hero-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
