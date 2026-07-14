import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import VideoReveal from "./components/VideoReveal";
import Marquee from "./components/Marquee";
import ProductCards from "./components/ProductCards";
import DisputeEngine from "./components/DisputeEngine";
import HowItWorks from "./components/HowItWorks";
import Pricing from "./components/Pricing";
import Faq from "./components/Faq";
import FinalCta from "./components/FinalCta";
import Footer from "./components/Footer";
import FloatingWaitlistButtons from "./components/FloatingWaitlistButtons";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <VideoReveal />
      <Marquee />
      <ProductCards />
      <DisputeEngine />
      <HowItWorks />
      <Pricing />
      <Faq />
      <FinalCta />
      <Footer />
      <FloatingWaitlistButtons />
    </main>
  );
}
