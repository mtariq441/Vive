import { Button } from "@/components/ui/button";

export default function CallToAction() {
  return (
    <section className="py-16 premium-gradient" data-testid="call-to-action">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold text-primary-foreground mb-6" data-testid="cta-title">
          Ready to grow your DME business with Vive Health?
        </h2>
        <p className="text-xl text-primary-foreground/90 mb-8" data-testid="cta-description">
          Join thousands of DME partners who trust Vive Health for their medical equipment needs.
        </p>
        <Button 
          className="bg-white text-primary px-10 py-4 text-lg font-semibold hover:bg-gray-50"
          data-testid="button-start-shopping"
        >
          Start Shopping Today
        </Button>
      </div>
    </section>
  );
}
