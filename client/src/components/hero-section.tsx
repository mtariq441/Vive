import { Button } from "@/components/ui/button";

export default function HeroSection() {
  return (
    <section className="hero-gradient py-16 lg:py-24" data-testid="hero-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight mb-6" data-testid="hero-headline">
              Your Trusted Partner in DME Medical Supply Solutions
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed" data-testid="hero-description">
              Reliable, comprehensive product range designed for DME partners who prioritize quality patient care and business growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="px-8 py-4 text-lg font-semibold"
                data-testid="button-shop-categories"
              >
                Shop Popular Categories
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="px-8 py-4 text-lg font-semibold"
                data-testid="button-warehouse-deals"
              >
                Explore Warehouse Deals
              </Button>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Healthcare professional with medical equipment" 
              className="rounded-xl shadow-2xl w-full h-auto"
              data-testid="hero-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
