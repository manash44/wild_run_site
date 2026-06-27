import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";

export default function DestinationsPage() {
  return (
    <main className="relative bg-background text-foreground min-h-screen flex flex-col">
      <Navbar />
      <PageHeader 
        title="Destinations" 
        description="Explore our curated list of breathtaking locations around the globe."
        backgroundImage="https://images.unsplash.com/photo-1518457607834-6e8d80c183c5?q=80&w=1974&auto=format&fit=crop"
      />
      <section className="py-32 flex-grow container mx-auto px-6 text-center text-white/70">
        <h2 className="text-3xl font-bold text-white mb-6">Discover the World</h2>
        <p className="text-xl max-w-2xl mx-auto">Full destinations catalog and booking options are currently being updated. Check back soon for our newest wilderness expeditions!</p>
      </section>
      <Footer />
    </main>
  );
}
