import { Button } from "@/components/ui/button";

export default function FeaturedSales() {
  return (
    <section className="py-16 bg-accent" id="sales" data-testid="featured-sales">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-4xl font-bold text-accent-foreground mb-4" data-testid="sales-title">
              Fall Savings Event
            </h2>
            <p className="text-xl text-accent-foreground/90 mb-6" data-testid="sales-description">
              Up to 30% Off Select DME Products. Limited time offer on essential medical equipment.
            </p>
            <Button 
              className="bg-white text-accent px-8 py-4 text-lg font-semibold hover:bg-gray-50"
              data-testid="button-shop-sale"
            >
              Shop the Sale
            </Button>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1576671081837-49000212a370?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500" 
              alt="Medical equipment warehouse with organized storage" 
              className="rounded-xl w-full h-auto"
              data-testid="sales-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
