import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, MapPin, ArrowRight } from "lucide-react";
import { VILLA_IMAGES } from "../data";

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const slides = [
    {
      img: VILLA_IMAGES.terraceDusk,
      alt: "Terrace Dining at Dusk under golden string fairy lights",
    },
    {
      img: VILLA_IMAGES.livingRoom,
      alt: "Living room with bespoke organic wooden furniture and plants",
    },
    {
      img: VILLA_IMAGES.bedroomTropical,
      alt: "Sleek bedroom with exotic tropical accent wallpaper",
    },
  ];

  useEffect(() => {
    // Check mobile user agent or screen size
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  return (
    <section id="hero-section" className="relative h-svh w-full overflow-hidden block">
      {/* BACKGROUND IMAGE SLIDER */}
      <div id="hero-slider" className="absolute inset-0 z-0 bg-ink">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full"
          >
            <motion.img
              src={slides[currentSlide].img}
              alt={slides[currentSlide].alt}
              className="absolute inset-0 w-full h-full object-cover"
              style={{ transformOrigin: "center center" }}
              animate={
                !isMobile
                  ? {
                      scale: [1, 1.07],
                    }
                  : {}
              }
              transition={{
                duration: 6,
                ease: "linear",
              }}
            />
          </motion.div>
        </AnimatePresence>

        {/* Cinematic Linear Warm Dark Overlay */}
        <div
          id="hero-overlay"
          className="absolute inset-0 z-10"
          style={{
            background:
              "linear-gradient(160deg, rgba(28,18,8,0.65) 0%, rgba(28,18,8,0.30) 60%, rgba(28,18,8,0.10) 100%)",
          }}
        />
      </div>

      {/* HERO CONTENTS LAYOUT */}
      <div
        id="hero-container"
        className="relative z-20 w-full h-full flex flex-col md:flex-row md:items-center justify-between px-[8%] pt-[90px] pb-[10vh]"
      >
        {/* LEFT COMPONENT: HEADING & SUB */}
        <div id="hero-left-content" className="flex flex-col items-start max-w-[600px] mt-auto md:my-auto">
          {/* Location Badge */}
          <motion.div
            id="hero-location-badge"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 border border-amber/50 bg-amber/12 rounded-[20px] mb-5"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <span className="font-jost text-[10px] font-medium tracking-[0.22em] text-amber-hover select-none">
              ✦ LONAVALA, MAHARASHTRA
            </span>
          </motion.div>

          {/* Hero Headline */}
          <h1 id="hero-headline" className="text-white leading-[1.02] tracking-[-0.01em] mb-7">
            <motion.span
              className="font-cormorant font-light text-[clamp(44px,7.5vw,94px)] block"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Where Every Night
            </motion.span>
            <motion.span
              className="font-cormorant font-light italic text-[clamp(44px,7.5vw,94px)] block text-white/95"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.6 }}
            >
              Feels Like
            </motion.span>
            <motion.span
              className="font-cormorant font-light italic text-[clamp(44px,7.5vw,94px)] block text-white/95"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              Cinema.
            </motion.span>
          </h1>

          {/* Descriptive Subheading */}
          <motion.p
            id="hero-subheading"
            className="font-jost text-[15px] sm:text-[17px] font-light text-cream/78 max-w-[480px] leading-[1.65] mb-9"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.7 }}
          >
            A private 3BHK Balinese villa with a plunge pool, theatre room & rooftop terrace — 10 mins from City Centre.
          </motion.p>

          {/* Action Row */}
          <motion.div
            id="hero-action-buttons"
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.5 }}
          >
            <a
              id="hero-cta-primary"
              href="#booking"
              className="h-[52px] px-8 flex items-center justify-center bg-amber text-white font-jost text-[11px] font-medium uppercase tracking-[0.16em] rounded-[3px] transition-all hover:bg-amber-hover hover:-translate-y-[1px] hover:shadow-[0_6px_22px_rgba(196,129,26,0.25)] text-center"
            >
              RESERVE YOUR VILLA
            </a>
            <a
              id="hero-cta-ghost"
              href="#about"
              className="h-[52px] px-8 flex items-center justify-center border border-white/40 text-white font-jost text-[11px] font-medium uppercase tracking-[0.16em] rounded-[3px] transition-all hover:border-white hover:bg-white/5 text-center"
            >
              EXPLORE THE PROPERTY
            </a>
          </motion.div>
        </div>

        {/* RIGHT COMPONENT: GLASS CARD (Desktop Only) */}
        {!isMobile && (
          <motion.div
            id="hero-overview-card"
            className="hidden md:block w-[228px] bg-cream-card/90 backdrop-blur-[24px] saturate-[1.8] border border-amber/20 rounded-2xl p-6 shadow-[0_20px_40px_rgba(0,0,0,0.1)] my-auto ml-[4vw]"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <span className="font-jost text-[9px] font-semibold uppercase tracking-[0.22em] text-teak-mid block mb-3">
              SPACE OVERVIEW
            </span>

            {/* Stars rating */}
            <div className="flex items-center gap-1.5 mb-5">
              <div className="flex items-center text-amber gap-[2px]">
                <Star className="w-3 h-3 fill-amber stroke-none" />
                <Star className="w-3 h-3 fill-amber stroke-none" />
                <Star className="w-3 h-3 fill-amber stroke-none" />
                <Star className="w-3 h-3 fill-amber stroke-none" />
                <Star className="w-3 h-3 fill-amber stroke-none" />
              </div>
              <span className="font-jost text-[12px] font-bold text-teak select-none">
                5.0
              </span>
            </div>

            <hr className="border-t border-amber/15 my-4" />

            {/* Statistics */}
            <div className="flex flex-col gap-4 mb-5">
              <div className="flex items-center gap-3">
                <span className="font-cormorant text-3.5xl font-medium text-amber">
                  03
                </span>
                <span className="font-jost text-[9px] font-normal tracking-[0.15em] text-teak-mid leading-[1.3]">
                  LUXURY BEDROOMS
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-cormorant text-3.5xl font-medium text-amber">
                  10
                </span>
                <span className="font-jost text-[9px] font-normal tracking-[0.15em] text-teak-mid leading-[1.3]">
                  MIN FROM CENTER
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-cormorant text-3.5xl font-medium text-amber">
                  01
                </span>
                <span className="font-jost text-[9px] font-normal tracking-[0.15em] text-teak-mid leading-[1.3]">
                  THEATRE BEDROOM
                </span>
              </div>
            </div>

            <hr className="border-t border-amber/15 my-4" />

            {/* Quote details */}
            <p className="font-cormorant text-[14px] italic text-teak/80 leading-[1.4] mb-4">
              "Sunset views from the terrace are a must."
            </p>

            <a
              id="hero-map-scroller"
              href="#location"
              className="flex items-center gap-1.5 font-jost text-[10px] font-medium uppercase tracking-[0.2em] text-amber hover:text-amber-hover transition-colors group"
            >
              PREVIEW MAP{" "}
              <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
            </a>
          </motion.div>
        )}
      </div>

      {/* INFINITE BOTTOM MARQUEE STRIP */}
      <div
        id="hero-marquee-strip"
        className="absolute bottom-0 left-0 w-full h-[44px] bg-amber-pale border-t border-amber/15 z-30 flex items-center overflow-hidden"
      >
        <div className="animate-marquee whitespace-nowrap flex items-center gap-12 font-jost text-[11px] font-medium uppercase tracking-[0.20em] text-amber">
          {/* FIRST RUN */}
          <span>✦ PRIVATE PLUNGE POOL</span>
          <span>✦ FULL ACOUSTIC THEATRE ROOM</span>
          <span>✦ ROOFTOP DINING GAZEBO</span>
          <span>✦ JACUZZI BATHTUB</span>
          <span>✦ 3 BOUTIQUE BEDROOMS</span>
          <span>✦ SECURE COMPLIMENTARY PARKING</span>
          <span>✦ ON-SITE CARETAKER SERVICE</span>
          <span>✦ NETFLIX STREAMING</span>
          
          {/* CONCATENATED COPY */}
          <span>✦ PRIVATE PLUNGE POOL</span>
          <span>✦ FULL ACOUSTIC THEATRE ROOM</span>
          <span>✦ ROOFTOP DINING GAZEBO</span>
          <span>✦ JACUZZI BATHTUB</span>
          <span>✦ 3 BOUTIQUE BEDROOMS</span>
          <span>✦ SECURE COMPLIMENTARY PARKING</span>
          <span>✦ ON-SITE CARETAKER SERVICE</span>
          <span>✦ NETFLIX STREAMING</span>
        </div>
      </div>
    </section>
  );
}
