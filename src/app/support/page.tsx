import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";

export default function SupportPage() {
  return (
    <main className="relative bg-background text-foreground min-h-screen flex flex-col">
      <Navbar />
      <PageHeader 
        title="Contact Support" 
        description="Need help with an upcoming trip? We've got you covered."
      />
      <section className="py-32 flex-grow container mx-auto px-6 text-center text-white/70">
        <h2 className="text-3xl font-bold text-white mb-6">24/7 Global Support</h2>
        <p className="text-xl max-w-2xl mx-auto">If you are currently on an expedition and require immediate assistance, please use your satellite phone to contact our emergency hotline.</p>
      </section>
      <Footer />
    </main>
  );
}
