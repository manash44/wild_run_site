import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";

export default function AdventuresPage() {
  return (
    <main className="relative bg-background text-foreground min-h-screen flex flex-col">
      <Navbar />
      <PageHeader 
        title="Adventures" 
        description="Push your limits and experience the thrill of the unknown."
        backgroundImage="https://images.unsplash.com/photo-1522345026284-fce88262f5cd?q=80&w=1964&auto=format&fit=crop"
      />
      <section className="py-32 flex-grow container mx-auto px-6 text-center text-white/70">
        <h2 className="text-3xl font-bold text-white mb-6">Epic Journeys Await</h2>
        <p className="text-xl max-w-2xl mx-auto">Our adventure packages are being tailored for the upcoming season. Stay tuned for new climbing, trekking, and kayaking trips.</p>
      </section>
      <Footer />
    </main>
  );
}
