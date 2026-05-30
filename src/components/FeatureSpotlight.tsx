import { MessageSquareShare } from "lucide-react";
import { VILLA_IMAGES } from "../data";

export default function FeatureSpotlight() {
  const bulletDetails = [
    { icon: "🌅", text: "Panoramic sunset views over Lonavala hills" },
    { icon: "🕯️", text: "Candlelit dinner setup available upon request" },
    { icon: "✨", text: "Fairy-lit rooftop pergola overhead" },
    { icon: "🍽️", text: "Beautiful solid wood dining table for 5–6 guests" },
  ];

  return (
    <section id="features-terrace" className="bg-sage-light py-24 px-[8%] block relative">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-center">
        
        {/* OVERLAPPED IMAGES COLUMN - LEFT */}
        <div className="lg:col-span-5 relative pb-[40px] pr-[30px] sm:pb-[60px] sm:pr-[40px] order-2 lg:order-1 select-none">
          {/* Main frame picture */}
          <div className="relative h-[300px] sm:h-[400px] lg:h-[480px] rounded-2xl overflow-hidden shadow-2xl border border-teak/5">
            <img
              src={VILLA_IMAGES.terraceDusk}
              alt="Beautiful rooftop terrace under fairy lights at dusk sunset"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Underlying overlapped close-up detail card */}
          <div className="absolute right-0 bottom-0 w-[55%] h-[180px] sm:h-[240px] rounded-xl overflow-hidden border-4 border-cream-card shadow-[0_20px_60px_rgba(28,18,8,0.18)] z-20">
            <img
              src={VILLA_IMAGES.terraceTableDetail}
              alt="Glowy candles on natural wood dining table on terrace"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* TEXT DETAILS MODULE - RIGHT */}
        <div className="lg:col-span-7 flex flex-col justify-center order-1 lg:order-2">
          {/* Taglabel */}
          <div className="label-decor mb-4">
            ROOFTOP TERRACE
          </div>

          {/* Epic headline with italicised highlights */}
          <h2 className="font-playfair text-[clamp(32px,4vw,52px)] font-normal leading-[1.12] text-teak mb-6">
            Sundowners, Stargazing <br />
            <span className="italic font-light text-amber">and Candlelit Dinners.</span>
          </h2>

          <div className="hairline mb-8" />

          {/* Body editorial content */}
          <p className="font-jost text-[16px] font-light text-ink-mid leading-[1.85] max-w-[620px] mb-8">
            The rooftop terrace is where the magic happens. View the sun set over
            Lonavala’s hills, dine under a canopy of gorgeous fairy lights, and
            end the evening counting stars. This is truly the most photographed
            and beloved corner of the villa.
          </p>

          {/* Checklist bullets info */}
          <div className="flex flex-col gap-4 mb-9">
            {bulletDetails.map((item, index) => (
              <div key={index} className="flex items-start gap-4">
                <span className="text-[20px] leading-none shrink-0" role="img" aria-label="feature icon">
                  {item.icon}
                </span>
                <span className="font-jost text-[15px] font-normal text-teak-mid leading-relaxed">
                  {item.text}
                </span>
              </div>
            ))}
          </div>

          {/* Main call to actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-5">
            <a
              id="terrace-booking-trigger"
              href="#booking"
              className="h-[52px] px-8 bg-amber text-white font-jost text-[11px] font-medium uppercase tracking-[0.16em] rounded-[3px] transition-all hover:bg-amber-hover hover:-translate-y-[1px] hover:shadow-[0_6px_22px_rgba(196,129,26,0.3)] flex items-center justify-center text-center"
            >
              BOOK YOUR STAY
            </a>
            
            <div className="text-center sm:text-left flex flex-col">
              <span className="font-jost text-[12px] font-light text-ink-muted">
                or direct dial
              </span>
              <a
                href="tel:+919322333606"
                className="font-jost text-[13px] font-semibold text-teak hover:text-amber transition-colors"
              >
                +91 93223 33606
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
