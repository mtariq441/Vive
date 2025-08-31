import Header from "@/components/header";
import HeroSection from "@/components/hero-section";
import PopularCategories from "@/components/popular-categories";
import FeaturedSales from "@/components/featured-sales";
import BestSellers from "@/components/best-sellers";
import NewProducts from "@/components/new-products";
import PopularResources from "@/components/popular-resources";
import WarehouseDeals from "@/components/warehouse-deals";
import BrandCommitment from "@/components/brand-commitment";
import RetailSolutions from "@/components/retail-solutions";
import CallToAction from "@/components/call-to-action";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <PopularCategories />
        <FeaturedSales />
        <BestSellers />
        <NewProducts />
        <PopularResources />
        <WarehouseDeals />
        <BrandCommitment />
        <RetailSolutions />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
}
