import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { Resource } from "@shared/schema";

export default function PopularResources() {
  const { data: resources, isLoading } = useQuery<Resource[]>({
    queryKey: ["/api/resources"],
  });

  if (isLoading) {
    return (
      <section className="py-16 bg-white" data-testid="resources-loading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Skeleton className="h-8 w-64 mx-auto mb-4" />
            <Skeleton className="h-6 w-96 mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <Card key={i} className="p-6">
                <CardContent className="p-0 text-center">
                  <Skeleton className="h-16 w-16 mx-auto mb-4 rounded-full" />
                  <Skeleton className="h-6 w-32 mx-auto mb-3" />
                  <Skeleton className="h-4 w-full mb-4" />
                  <Skeleton className="h-6 w-24 mx-auto" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-white" id="resources" data-testid="popular-resources">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="resources-title">
            Resources for DME Partners
          </h2>
          <p className="text-muted-foreground text-lg" data-testid="resources-description">
            Everything you need to grow your business
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {resources?.map((resource) => (
            <Card 
              key={resource.id} 
              className="card-hover bg-card border border-border p-6 text-center"
              data-testid={`resource-card-${resource.id}`}
            >
              <CardContent className="p-0">
                <div className="text-4xl text-primary mb-4">
                  <i className={resource.icon} data-testid={`resource-icon-${resource.id}`}></i>
                </div>
                <h3 className="font-semibold text-foreground mb-3" data-testid={`resource-title-${resource.id}`}>
                  {resource.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4" data-testid={`resource-description-${resource.id}`}>
                  {resource.description}
                </p>
                <Button 
                  variant="link" 
                  className="text-primary hover:text-primary/80 font-medium p-0"
                  data-testid={`button-resource-${resource.id}`}
                >
                  Download Now
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-8">
          <Button 
            size="lg" 
            className="px-8 py-3 font-semibold"
            data-testid="button-browse-all-resources"
          >
            Browse All Resources
          </Button>
        </div>
      </div>
    </section>
  );
}
