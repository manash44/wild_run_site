import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhyChooseUs from "@/components/WhyChooseUs";
import FeaturedAdventures from "@/components/FeaturedAdventures";
import PopularDestinations from "@/components/PopularDestinations";
import AdventureStories from "@/components/AdventureStories";
import Gallery from "@/components/Gallery";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative bg-background text-foreground min-h-screen">
      <Navbar />
      <Hero />
      <WhyChooseUs />
      <FeaturedAdventures />
      <PopularDestinations />
      <AdventureStories />
      <Gallery />
      <Newsletter />
      <Footer />
    </main>
  );
}
