import { motion } from "motion/react";
import { Star, ArrowRight } from "lucide-react";
import { VILLA_IMAGES } from "../data";

export default function AboutSection() {
  const pills = [
    { text: "🏊 Plunge Pool" },
    { text: "🎬 Theatre Room" },
    { text: "🌅 Terrace Dining" },
    { text: "🛁 Jacuzzi Bath" },
  ];

  return (
    <section id="about" className="bg-cream py-24 px-[8%] block relative">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-stretch">
        
        {/* TEXT COLUMN - LEFT */}
        <div className="lg:col-span-7 flex flex-col justify-center order-2 lg:order-1">
          {/* Section Indicator Label */}
          <div className="label-decor mb-4">
            ABOUT THE VILLA
          </div>

          {/* Section Headline */}
          <h2 className="font-playfair text-[clamp(34px,4.5vw,54px)] font-normal leading-[1.12] text-teak mb-6">
            A Place Where Luxury <br className="hidden sm:inline" />
            Meets <span className="italic font-light text-amber">Laid-Back Vibes</span>
          </h2>

          <div className="hairline mb-8" />

          {/* Body paragraphs */}
          <div className="space-y-6 font-jost text-[16px] font-light text-ink-mid leading-[1.85] max-w-[620px]">
            <p>
              Welcome to Soam Villa — a cozy 3BHK Balinese retreat just a
              10-minute drive from Lonavala City Centre. This is a place
              built for togetherness: movie nights, sunrise teas, and
              candlelit dinners under fairy lights.
            </p>
            <p>
              The villa features three thoughtfully designed bedrooms,
              a private plunge pool connected to the living room, a
              full acoustic theatre room, and a rooftop terrace with
              sweeping sunset views.
            </p>
          </div>

          {/* Elegant Guest Quote Blockquote */}
          <div className="pl-6 border-l-[3px] border-amber my-8 py-1 max-w-[550px]">
            <p className="font-cormorant text-[22px] italic font-light text-teak leading-relaxed mb-1.5">
              "Sunset views from the terrace are a must."
            </p>
            <span className="font-jost text-[11px] font-semibold tracking-[0.15em] text-amber uppercase">
              — A GUEST
            </span>
          </div>

          {/* Feature pill row */}
          <div className="flex flex-wrap gap-2.5 mt-2">
            {pills.map((pill, i) => (
              <span
                key={i}
                className="px-4.5 py-2 rounded-[20px] bg-amber-pale border border-amber/20 text-teak-mid font-jost text-[12px] font-medium uppercase tracking-[0.12em]"
              >
                {pill.text}
              </span>
            ))}
          </div>

          {/* Interactive Text Link */}
          <div className="mt-10">
            <a
              id="about-to-spaces"
              href="#spaces"
              className="inline-flex items-center gap-1.5 font-jost text-[13px] font-semibold uppercase tracking-[0.15em] text-amber hover:text-amber-hover transition-all space-x duration-300 hover:tracking-[0.20em]"
            >
              Explore all spaces <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* IMAGE COLUMN - RIGHT */}
        <div className="lg:col-span-5 order-1 lg:order-2 flex items-center">
          <div className="relative w-full lg:sticky lg:top-[110px] h-[340px] sm:h-[480px] lg:h-[560px] rounded-2xl overflow-hidden shadow-2xl group border border-amber/10">
            {/* Main Picture */}
            <img
              src={VILLA_IMAGES.livingRoom}
              alt="Boutique Balinese styled Living Room Lounge with comfortable furnishings and tropical theme"
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-[1.05]"
            />

            {/* Overlap Rating Info Badge */}
            <div className="absolute bottom-[24px] left-[24px] right-[24px] bg-cream-card rounded-xl p-5 border border-amber-pale shadow-[0_12px_36px_rgba(28,18,8,0.15)] flex flex-col">
              <span className="font-jost text-[10px] font-bold uppercase tracking-[0.25em] text-amber mb-1.5">
                SOAM VILLA
              </span>
              <span className="font-jost text-[13px] font-medium text-teak-mid mb-2.5">
                Tungarli, Lonavala, Maharashtra
              </span>
              
              <div className="flex items-center gap-2 border-t border-amber/5 pt-2">
                <div className="flex text-amber">
                  <Star className="w-3.5 h-3.5 fill-amber stroke-none" />
                  <Star className="w-3.5 h-3.5 fill-amber stroke-none" />
                  <Star className="w-3.5 h-3.5 fill-amber stroke-none" />
                  <Star className="w-3.5 h-3.5 fill-amber stroke-none" />
                  <Star className="w-3.5 h-3.5 fill-amber stroke-none" />
                </div>
                <span className="font-jost text-[12px] font-semibold text-teak-mid">
                  5.0 on MakeMyTrip
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
