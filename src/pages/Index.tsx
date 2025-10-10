import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Brands from "@/components/Brands";
import Collections from "@/components/Collections";
import Studio from "@/components/Studio";
import Footer from "@/components/Footer";
import Hero2 from "@/components/Hero2";
import Hero3 from "@/components/Hero3";
import Hero4 from "@/components/Hero4";
import Reviews from "@/components/Reviews";
import LatestCollection from "@/components/LatestCollection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navigation />
      <Hero />
      {/* <LatestCollection /> */}
      <Collections />
      <Brands />
      <Studio />
      <Reviews />
      <Footer />
    </div>
  );
};

export default Index;
