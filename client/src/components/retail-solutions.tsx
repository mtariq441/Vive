import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { RetailSolution } from "@shared/schema";

export default function RetailSolutions() {
  const { data: solutions, isLoading } = useQuery<RetailSolution[]>({
    queryKey: ["/api/retail-solutions"],
  });

  if (isLoading) {
    return (
      <section className="py-16 bg-muted" data-testid="retail-solutions-loading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Skeleton className="h-8 w-80 mx-auto mb-4" />
            <Skeleton className="h-6 w-96 mx-auto" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[...Array(3)].map((_, i) => (
              <Card key={i} className="p-8">
                <CardContent className="p-0 text-center">
                  <Skeleton className="h-20 w-20 mx-auto mb-6 rounded-full" />
                  <Skeleton className="h-6 w-32 mx-auto mb-4" />
                  <Skeleton className="h-4 w-full mb-6" />
                  <Skeleton className="h-10 w-24 mx-auto" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-muted" id="retail-solutions" data-testid="retail-solutions">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="retail-solutions-title">
            Retail Solutions for DME Partners
          </h2>
          <p className="text-muted-foreground text-lg" data-testid="retail-solutions-description">
            Comprehensive services to help your business thrive
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {solutions?.map((solution) => (
            <Card 
              key={solution.id} 
              className="card-hover bg-card border border-border p-8 text-center"
              data-testid={`solution-card-${solution.id}`}
            >
              <CardContent className="p-0">
                <div className="text-5xl text-primary mb-6">
                  <i className={solution.icon} data-testid={`solution-icon-${solution.id}`}></i>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-4" data-testid={`solution-title-${solution.id}`}>
                  {solution.title}
                </h3>
                <p className="text-muted-foreground mb-6" data-testid={`solution-description-${solution.id}`}>
                  {solution.description}
                </p>
                <Button 
                  className="px-6 py-3"
                  data-testid={`button-solution-${solution.id}`}
                >
                  {solution.ctaText}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Button 
            className="bg-accent text-accent-foreground px-10 py-4 text-lg font-semibold hover:bg-accent/90"
            data-testid="button-consultation"
          >
            Request a Store Design Consultation
          </Button>
        </div>
      </div>
    </section>
  );
}
