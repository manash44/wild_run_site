import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";

export default function GuidesPage() {
  return (
    <main className="relative bg-background text-foreground min-h-screen flex flex-col">
      <Navbar />
      <PageHeader 
        title="Our Guides" 
        description="Meet the world-class experts who will lead your expedition."
      />
      <section className="py-32 flex-grow container mx-auto px-6 text-center text-white/70">
        <h2 className="text-3xl font-bold text-white mb-6">Expertise You Can Trust</h2>
        <p className="text-xl max-w-2xl mx-auto">Profiles of our certified mountain guides and wilderness first responders will be listed here soon.</p>
      </section>
      <Footer />
    </main>
  );
}
