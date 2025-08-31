import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";

export default function BrandCommitment() {
  return (
    <section className="py-16 premium-section" data-testid="brand-commitment">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-8">
          <div className="text-6xl text-primary mb-4">
            <Heart className="h-16 w-16 mx-auto fill-current" data-testid="brand-heart-icon" />
          </div>
          <h2 className="text-3xl font-bold premium-text mb-6" data-testid="brand-title">
            Vive Loves DME
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed mb-8" data-testid="brand-description">
            Vive Health is committed to supporting DME businesses. We care about your success in the industry and provide the tools, products, and partnership you need to serve your patients better.
          </p>
          <Button 
            size="lg" 
            className="luxury-button px-8 py-4 text-lg"
            data-testid="button-learn-commitment"
          >
            Learn More About Our Commitment
          </Button>
        </div>
      </div>
    </section>
  );
}
