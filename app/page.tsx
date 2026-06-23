import Home from "@/components/Home";
import About from "@/components/About";
import QuoteSection from "@/components/QuoteSection";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";

export default function HomePage() {
  return (
    <main className="w-full">
      <Home />
      <About />
      <QuoteSection />
      <Services />
      <Testimonials />
    </main>
  );
}
