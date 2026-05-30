import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";
import AboutSection from "./components/AboutSection";
import SpacesSection from "./components/SpacesSection";
import FeatureSpotlight from "./components/FeatureSpotlight";
import Amenities from "./components/Amenities";
import PhotoBreak from "./components/PhotoBreak";
import GallerySection from "./components/GallerySection";
import BookingSection from "./components/BookingSection";
import LocationSection from "./components/LocationSection";
import HouseRules from "./components/HouseRules";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div id="soam-villa-landing" className="min-h-screen bg-cream selection:bg-amber-pale selection:text-teak">
      {/* Precision custom desktop interaction node */}
      <CustomCursor />

      {/* Floating Header */}
      <Navbar />

      {/* Full screen cinema intro banner */}
      <Hero />

      {/* Numerical Trust Bar Verification */}
      <TrustBar />

      {/* Clean double column introductory overview */}
      <AboutSection />

      {/* Smooth click-drag horizontally scrolling spaces */}
      <SpacesSection />

      {/* Feature focus highlights (Rooftop Terrace) */}
      <FeatureSpotlight />

      {/* Modular checklist amenities tile grid */}
      <Amenities />

      {/* High-resolution panoramic full screen break */}
      <PhotoBreak />

      {/* Column masonry layout photo portfolio */}
      <GallerySection />

      {/* Two-cell booking and WhatsApp deep-link generation module */}
      <BookingSection />

      {/* Direction vectors metrics and neighborhood coordinates */}
      <LocationSection />

      {/* Checked parameters and legal rules checklist */}
      <HouseRules />

      {/* Explanatory Brand Footnote contact drawer */}
      <Footer />
    </div>
  );
}
