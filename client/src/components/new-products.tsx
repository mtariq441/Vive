import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import type { Product } from "@shared/schema";

export default function NewProducts() {
  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products/new"],
  });

  if (isLoading) {
    return (
      <section className="py-16 bg-muted" data-testid="new-products-loading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Skeleton className="h-8 w-64 mx-auto mb-4" />
            <Skeleton className="h-6 w-96 mx-auto" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Skeleton className="w-full h-96 rounded-lg" />
            </div>
            <div className="space-y-6">
              <Skeleton className="w-full h-44 rounded-lg" />
              <Skeleton className="w-full h-44 rounded-lg" />
            </div>
          </div>
        </div>
      </section>
    );
  }

  const featuredProduct = products?.find(p => p.isFeatured);
  const otherNewProducts = products?.filter(p => !p.isFeatured).slice(0, 2);

  return (
    <section className="py-16 bg-muted" data-testid="new-products">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="new-products-title">
            What's New
          </h2>
          <p className="text-muted-foreground text-lg" data-testid="new-products-description">
            Latest innovations in medical equipment
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Featured New Product */}
          {featuredProduct && (
            <div className="lg:col-span-2">
              <Card className="card-hover bg-card border border-border overflow-hidden" data-testid={`featured-product-${featuredProduct.id}`}>
                <img 
                  src={featuredProduct.imageUrl || "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"} 
                  alt={featuredProduct.name} 
                  className="w-full h-64 object-cover"
                  data-testid={`featured-product-image-${featuredProduct.id}`}
                />
                <CardContent className="p-6">
                  <Badge className="bg-accent text-accent-foreground mb-4" data-testid="new-badge">
                    NEW
                  </Badge>
                  <h3 className="text-2xl font-bold text-foreground mb-3" data-testid={`featured-product-name-${featuredProduct.id}`}>
                    {featuredProduct.name}
                  </h3>
                  <p className="text-muted-foreground mb-4" data-testid={`featured-product-description-${featuredProduct.id}`}>
                    {featuredProduct.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-bold text-primary" data-testid={`featured-product-price-${featuredProduct.id}`}>
                      ${featuredProduct.price}
                    </span>
                    <Button 
                      size="lg" 
                      className="px-6 py-3"
                      data-testid={`button-learn-more-${featuredProduct.id}`}
                    >
                      Learn More
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
          
          {/* Additional New Products */}
          <div className="space-y-6">
            {otherNewProducts?.map((product) => (
              <Card 
                key={product.id} 
                className="card-hover bg-card border border-border overflow-hidden"
                data-testid={`new-product-card-${product.id}`}
              >
                <img 
                  src={product.imageUrl || "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200"} 
                  alt={product.name} 
                  className="w-full h-32 object-cover"
                  data-testid={`new-product-image-${product.id}`}
                />
                <CardContent className="p-4">
                  <Badge className="bg-accent text-accent-foreground text-xs mb-2" data-testid="new-badge-small">
                    NEW
                  </Badge>
                  <h4 className="font-semibold text-foreground mb-2" data-testid={`new-product-name-${product.id}`}>
                    {product.name}
                  </h4>
                  <span className="text-primary font-bold" data-testid={`new-product-price-${product.id}`}>
                    ${product.price}
                  </span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        
        <div className="text-center mt-8">
          <Button 
            variant="outline" 
            size="lg" 
            className="px-8 py-3 font-semibold"
            data-testid="button-view-all-new"
          >
            View All New Products
          </Button>
        </div>
      </div>
    </section>
  );
}
