import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";

export default function BlogPage() {
  return (
    <main className="relative bg-background text-foreground min-h-screen flex flex-col">
      <Navbar />
      <PageHeader 
        title="Adventure Blog" 
        description="Stories, tips, and guides from our expert explorers."
        backgroundImage="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=1972&auto=format&fit=crop"
      />
      <section className="py-32 flex-grow container mx-auto px-6 text-center text-white/70">
        <h2 className="text-3xl font-bold text-white mb-6">Latest Dispatches</h2>
        <p className="text-xl max-w-2xl mx-auto">We are currently migrating our latest stories and expedition journals to this new platform. Read our featured stories on the home page in the meantime.</p>
      </section>
      <Footer />
    </main>
  );
}
