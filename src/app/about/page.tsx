import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";

export default function AboutPage() {
  return (
    <main className="relative bg-background text-foreground min-h-screen flex flex-col">
      <Navbar />
      <PageHeader 
        title="About Us" 
        description="Our mission is to connect you with the raw beauty of the natural world."
      />
      <section className="py-32 flex-grow container mx-auto px-6 text-center text-white/70">
        <h2 className="text-3xl font-bold text-white mb-6">Our Story</h2>
        <p className="text-xl max-w-2xl mx-auto">Founded by a group of passionate mountaineers, WildRun has grown into the premier luxury adventure outfitter for the modern explorer.</p>
      </section>
      <Footer />
    </main>
  );
}
