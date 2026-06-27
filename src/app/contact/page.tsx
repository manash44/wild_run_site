import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";

export default function ContactPage() {
  return (
    <main className="relative bg-background text-foreground min-h-screen flex flex-col">
      <Navbar />
      <PageHeader 
        title="Contact Us" 
        description="Get in touch with our team of expedition specialists."
        backgroundImage="https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2070&auto=format&fit=crop"
      />
      <section className="py-32 flex-grow container mx-auto px-6 text-center text-white/70">
        <h2 className="text-3xl font-bold text-white mb-6">Let's Plan Your Journey</h2>
        <p className="text-xl max-w-2xl mx-auto mb-8">Reach out to us at hello@wildrun.com or call +1 (555) 123-4567.</p>
        <div className="max-w-md mx-auto glass p-8 rounded-2xl">
          <p className="text-white">Contact form is temporarily disabled for maintenance.</p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
