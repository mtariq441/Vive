import { Button } from "@/components/ui/button";
import salesImage from "@assets/generated_images/Fall_sales_medical_equipment_promotion_ab3113aa.png";

export default function FeaturedSales() {
  return (
    <section className="py-16 accent-gradient" id="sales" data-testid="featured-sales">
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
              src={salesImage} 
              alt="Fall sales promotion featuring premium medical equipment with seasonal discounts" 
              className="rounded-xl w-full h-auto shadow-lg"
              data-testid="sales-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
