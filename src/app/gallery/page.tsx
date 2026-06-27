import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";

export default function GalleryPage() {
  return (
    <main className="relative bg-background text-foreground min-h-screen flex flex-col">
      <Navbar />
      <PageHeader 
        title="Full Gallery" 
        description="A visual journey through the most remote places on Earth."
        backgroundImage="https://images.unsplash.com/photo-1504280390267-33106d19eeb8?q=80&w=2070&auto=format&fit=crop"
      />
      <section className="py-32 flex-grow container mx-auto px-6 text-center text-white/70">
        <h2 className="text-3xl font-bold text-white mb-6">Through The Lens</h2>
        <p className="text-xl max-w-2xl mx-auto">Our expanded high-resolution gallery showcasing user submissions and professional photography is launching shortly.</p>
      </section>
      <Footer />
    </main>
  );
}
