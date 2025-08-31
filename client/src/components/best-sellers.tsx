import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { Product } from "@shared/schema";

export default function BestSellers() {
  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products/best-sellers"],
  });

  if (isLoading) {
    return (
      <section className="py-16 bg-white" data-testid="best-sellers-loading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Skeleton className="h-8 w-64 mx-auto mb-4" />
            <Skeleton className="h-6 w-96 mx-auto" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <Card key={i} className="overflow-hidden">
                <Skeleton className="w-full h-48" />
                <CardContent className="p-4">
                  <Skeleton className="h-6 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-full mb-3" />
                  <div className="flex items-center justify-between">
                    <Skeleton className="h-8 w-20" />
                    <Skeleton className="h-10 w-24" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-white" data-testid="best-sellers">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="best-sellers-title">
            Customer Favorites
          </h2>
          <p className="text-muted-foreground text-lg" data-testid="best-sellers-description">
            Our most trusted and popular medical equipment
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products?.map((product) => (
            <Card 
              key={product.id} 
              className="card-hover bg-card border border-border overflow-hidden"
              data-testid={`product-card-${product.id}`}
            >
              <img 
                src={product.imageUrl || "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"} 
                alt={product.name} 
                className="w-full h-48 object-cover"
                data-testid={`product-image-${product.id}`}
              />
              <CardContent className="p-4">
                <h3 className="font-semibold text-foreground mb-2" data-testid={`product-name-${product.id}`}>
                  {product.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-3" data-testid={`product-description-${product.id}`}>
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary" data-testid={`product-price-${product.id}`}>
                    ${product.price}
                  </span>
                  <Button 
                    size="sm" 
                    className="hover:bg-primary/90"
                    data-testid={`button-add-to-cart-${product.id}`}
                  >
                    Add to Cart
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
