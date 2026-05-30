import React, { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SPACE_CARDS } from "../data";

export default function SpacesSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeDot, setActiveDot] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef(0);
  const scrollLeftValue = useRef(0);

  // Synchronise dots using simple scroll updates
  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, clientWidth, scrollWidth } = scrollRef.current;
    
    // Divide total scroll space across 5 dots
    const maxScroll = scrollWidth - clientWidth;
    if (maxScroll <= 0) return;
    const progress = scrollLeft / maxScroll;
    const index = Math.min(Math.round(progress * 4), 4);
    setActiveDot(index);
  };

  // Mouse Drag-to-Scroll Mechanism
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollRef.current) return;
    setIsDragging(true);
    startX.current = e.pageX - scrollRef.current.offsetLeft;
    scrollLeftValue.current = scrollRef.current.scrollLeft;
  };

  const handleMouseLeaveAndUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.6; // multiplier for sensitivity
    scrollRef.current.scrollLeft = scrollLeftValue.current - walk;
  };

  // Click-button controls for accessibility
  const scrollByAmount = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const cardWidth = 384; // 360px + 24px gap
    const scrollAmount = direction === "left" ? -cardWidth : cardWidth;
    scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  return (
    <section id="spaces" className="bg-cream-deep py-24 block relative overflow-hidden select-none">
      {/* SECTION HEADER */}
      <div className="px-[8%] text-center max-w-4xl mx-auto mb-16">
        <div className="label-decor justify-center mb-4">
          THE SPACES
        </div>
        <h2 className="font-playfair text-[clamp(34px,5vw,56px)] italic font-normal text-teak leading-tight mb-4">
          Every Room, Designed to Delight
        </h2>
        <p className="font-jost text-[16px] font-light text-ink-muted max-w-[440px] mx-auto leading-relaxed">
          Five unique spaces. One unforgettable stay.
        </p>

        {/* Floating manual click controls for large desktop viewports */}
        <div className="hidden sm:flex justify-center gap-3.5 mt-8">
          <button
            onClick={() => scrollByAmount("left")}
            className="w-11 h-11 rounded-full border border-teak/15 hover:border-amber hover:bg-cream-card text-teak hover:text-amber transition-all flex items-center justify-center cursor-pointer"
            aria-label="Scroll spaces left"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => scrollByAmount("right")}
            className="w-11 h-11 rounded-full border border-teak/15 hover:border-amber hover:bg-cream-card text-teak hover:text-amber transition-all flex items-center justify-center cursor-pointer"
            aria-label="Scroll spaces right"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* HORIZONTAL CAROUSEL CARDS WRAPPER */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseLeaveAndUp}
        onMouseLeave={handleMouseLeaveAndUp}
        onMouseMove={handleMouseMove}
        className={`spaces-drag-track flex gap-6 overflow-x-auto scrollbar-none snap-x snap-mandatory px-[8%] pb-10 ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        } scroll-smooth`}
      >
        {SPACE_CARDS.map((card, i) => (
          <div
            key={card.id}
            className="w-[85vw] sm:w-[360px] h-[500px] flex-shrink-0 snap-start bg-cover bg-center rounded-2xl overflow-hidden relative group shadow-[0_8px_30px_rgba(28,18,8,0.06)] border border-amber/10"
            style={{
              backgroundImage: `url(${card.photoUrl})`,
            }}
          >
            {/* Smooth Cinematic Dark Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink/90 transition-opacity duration-500 group-hover:to-ink/95 z-10" />

            {/* Level Floor Pill Badge */}
            <div className="absolute top-5 left-5 bg-white/10 backdrop-blur-md border border-white/20 rounded-[20px] px-3.5 py-1.5 z-20">
              <span className="font-jost text-[10px] font-medium tracking-[0.18em] text-white/90">
                {card.badge}
              </span>
            </div>

            {/* Main bottom card content */}
            <div className="absolute bottom-6 left-6 right-6 z-20 flex flex-col transform transition-transform duration-300 group-hover:-translate-y-2">
              <h3 className="font-playfair text-[28px] font-normal text-white leading-normal mb-1.5">
                {card.name}
              </h3>
              
              <p className="font-jost text-[13px] font-light text-cream/70 leading-relaxed mb-4">
                {card.detail}
              </p>

              {/* Arrow Line CTA */}
              <div className="flex items-center gap-3 mt-1.5">
                <span className="w-8 h-[1px] bg-amber transform origin-left transition-transform duration-300 group-hover:scale-x-125" />
                <span className="font-jost text-[11px] font-medium tracking-[0.18em] text-amber uppercase">
                  EXPLORE ROOM
                </span>
              </div>
            </div>

            {/* Bottom Accent line indicator */}
            <span className="absolute bottom-0 left-0 w-full h-[3px] bg-amber origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100 z-30" />
          </div>
        ))}
      </div>

      {/* PAGINATION PROGRESS INDEX DOTS */}
      <div className="flex justify-center items-center gap-1.5 mt-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className={`h-2 rounded-full transition-all duration-350 ${
              activeDot === i ? "w-6 bg-amber" : "w-2 bg-amber/30"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
