import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import warehouseImage from "@assets/generated_images/Professional_medical_equipment_warehouse_3fa4e28c.png";

export default function WarehouseDeals() {
  return (
    <section className="py-16 bg-secondary" data-testid="warehouse-deals">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="warehouse-title">
              Warehouse Specials
            </h2>
            <p className="text-muted-foreground text-lg mb-6" data-testid="warehouse-description">
              Discounted bulk inventory and clearance items. Perfect for DME businesses looking to stock up at reduced prices.
            </p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center text-foreground" data-testid="warehouse-benefit-1">
                <CheckCircle className="text-accent mr-3 h-5 w-5" />
                <span>Up to 50% off clearance items</span>
              </li>
              <li className="flex items-center text-foreground" data-testid="warehouse-benefit-2">
                <CheckCircle className="text-accent mr-3 h-5 w-5" />
                <span>Bulk pricing for volume orders</span>
              </li>
              <li className="flex items-center text-foreground" data-testid="warehouse-benefit-3">
                <CheckCircle className="text-accent mr-3 h-5 w-5" />
                <span>Quality guaranteed products</span>
              </li>
            </ul>
            <Button 
              className="bg-accent text-accent-foreground px-8 py-4 text-lg font-semibold hover:bg-accent/90"
              data-testid="button-shop-warehouse"
            >
              Shop Warehouse Deals
            </Button>
          </div>
          <div className="relative">
            <img 
              src={warehouseImage} 
              alt="Professional medical equipment warehouse and distribution center with organized storage systems" 
              className="rounded-xl shadow-xl w-full h-auto"
              data-testid="warehouse-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
