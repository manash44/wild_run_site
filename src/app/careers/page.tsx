import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";

export default function CareersPage() {
  return (
    <main className="relative bg-background text-foreground min-h-screen flex flex-col">
      <Navbar />
      <PageHeader 
        title="Careers" 
        description="Join our team and turn your passion for adventure into a career."
      />
      <section className="py-32 flex-grow container mx-auto px-6 text-center text-white/70">
        <h2 className="text-3xl font-bold text-white mb-6">Open Positions</h2>
        <p className="text-xl max-w-2xl mx-auto">We are currently not actively hiring, but we are always looking for exceptional expedition leaders.</p>
      </section>
      <Footer />
    </main>
  );
}
