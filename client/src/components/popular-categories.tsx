import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { Category } from "@shared/schema";

export default function PopularCategories() {
  const { data: categories, isLoading } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  if (isLoading) {
    return (
      <section className="py-16 bg-white" data-testid="categories-loading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Skeleton className="h-8 w-64 mx-auto mb-4" />
            <Skeleton className="h-6 w-96 mx-auto" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="p-6">
                <CardContent className="p-0 text-center">
                  <Skeleton className="h-16 w-16 mx-auto mb-4 rounded-full" />
                  <Skeleton className="h-6 w-20 mx-auto mb-2" />
                  <Skeleton className="h-4 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-white" id="categories" data-testid="popular-categories">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="categories-title">
            Shop by Category
          </h2>
          <p className="text-muted-foreground text-lg" data-testid="categories-description">
            Find the right medical equipment for your patients' needs
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories?.map((category) => (
            <Card 
              key={category.id} 
              className="card-hover bg-card border border-border p-6 text-center cursor-pointer"
              data-testid={`category-card-${category.slug}`}
            >
              <CardContent className="p-0">
                <div className="text-4xl text-primary mb-4">
                  <i className={category.icon} data-testid={`category-icon-${category.slug}`}></i>
                </div>
                <h3 className="font-semibold text-foreground mb-2" data-testid={`category-name-${category.slug}`}>
                  {category.name}
                </h3>
                <p className="text-sm text-muted-foreground" data-testid={`category-description-${category.slug}`}>
                  {category.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
