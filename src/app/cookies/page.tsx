import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";

export default function CookiesPage() {
  return (
    <main className="relative bg-background text-foreground min-h-screen flex flex-col">
      <Navbar />
      <PageHeader 
        title="Cookie Policy" 
        description="How we use cookies to improve your experience."
      />
      <section className="py-32 flex-grow container mx-auto px-6 text-center text-white/70">
        <p className="text-xl max-w-2xl mx-auto">This is a placeholder for the cookie policy page content.</p>
      </section>
      <Footer />
    </main>
  );
}
