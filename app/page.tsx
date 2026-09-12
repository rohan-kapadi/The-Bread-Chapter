import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SignatureCollection from "@/components/SignatureCollection";
import DigitalMenu from "@/components/DigitalMenu";
import Experience from "@/components/Experience";
import OurStory from "@/components/OurStory";
import CoffeeJourney from "@/components/CoffeeJourney";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
// import Events from "@/components/Events";
// import LoyaltyTeaser from "@/components/LoyaltyTeaser";
import InstagramStrip from "@/components/InstagramStrip";
import VisitUs from "@/components/VisitUs";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SignatureCollection />
        <DigitalMenu />
        <Experience />
        <OurStory />
        <CoffeeJourney />
        <Gallery />
        <Reviews />
        {/* Commented out for now — can be re-enabled later */}
        {/* <Events /> */}
        {/* <LoyaltyTeaser /> */}
        <InstagramStrip />
        <VisitUs />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}

