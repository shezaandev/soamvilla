import { Car, Train, MapPin, Compass } from "lucide-react";
import { DISTANCE_CHIPS } from "../data";

export default function LocationSection() {
  const getIcon = (iconName: string) => {
    const size = 18;
    const cl = "text-amber shrink-0";
    switch (iconName) {
      case "Car":
        return <Car size={size} className={cl} />;
      case "Train":
        return <Train size={size} className={cl} />;
      case "MapPin":
        return <MapPin size={size} className={cl} />;
      case "Compass":
        return <Compass size={size} className={cl} />;
      default:
        return <MapPin size={size} className={cl} />;
    }
  };

  return (
    <section id="location" className="bg-sage-light py-24 px-[8%] block relative">
      {/* HEADER */}
      <div className="max-w-4xl mb-14 text-left">
        <span className="label-decor mb-4">
          GETTING HERE
        </span>
        <h2 className="font-playfair text-[clamp(32px,4vw,52px)] font-normal leading-tight text-teak mb-4">
          Tucked Away. <br />
          <span className="italic font-light text-amber">Easy to Reach.</span>
        </h2>
        <p className="font-jost text-[16px] font-light text-ink-muted max-w-[620px]">
          Soam Villa sits securely in the peaceful Tungarli neighborhood of Lonavala—a serene residential pocket sheltered away from peak tourism crowds but incredibly convenient to reach.
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        
        {/* DISTANCE TILES - LEFT */}
        <div className="flex flex-col gap-8">
          {/* 2X2 Grid for distance cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {DISTANCE_CHIPS.map((chip) => (
              <div
                key={chip.id}
                className="bg-cream-card border border-amber/15 rounded-xl p-5 hover:border-amber/45 transition-colors duration-300 shadow-inner"
              >
                <div className="w-9 h-9 rounded-full bg-amber-pale flex items-center justify-center mb-3">
                  {getIcon(chip.icon)}
                </div>
                <span className="font-jost text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-muted block mb-1">
                  {chip.label}
                </span>
                <span className="font-playfair text-[20px] font-medium text-teak">
                  {chip.value}
                </span>
              </div>
            ))}
          </div>

          {/* Detailed Address Block */}
          <div className="border-l-2 border-amber/25 pl-5 py-1">
            <h4 className="font-jost text-[15px] font-semibold text-teak mb-1">
              Soam Villa by Bookaro Stays
            </h4>
            <p className="font-jost text-[14px] font-light text-ink-muted">
              Tungarli, Lonavala, Maharashtra 410401
            </p>
          </div>

          {/* CTA open in Google Maps directly */}
          <div>
            <a
              id="location-google-maps-btn"
              href="https://www.google.com/maps/place/Bookaro+Stays+-+SOAM+VILLA/@18.766979,73.3990524,17z/data=!3m1!4b1!4m9!3m8!1s0x3be8018efa68b475:0xc6651c24579b13e1!5m2!4m1!1i2!8m2!3d18.766979!4d73.4016273!16s%2Fg%2F11l6m65c1m?entry=ttu&g_ep=EgoyMDI2MDUyNy4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 h-[46px] border border-amber text-amber font-jost text-[12px] font-medium uppercase tracking-[0.14em] rounded-[3px] transition-all hover:bg-amber-pale"
            >
              <MapPin className="w-4 h-4 fill-transparent stroke-[1.5]" />
              OPEN IN GOOGLE MAPS
            </a>
          </div>
        </div>

        {/* INTERACTIVE HIGH-CONTRAST NEIGHBORHOOD MAP - RIGHT */}
        <div className="w-full h-[420px] rounded-2xl overflow-hidden border border-amber/15 shadow-[0_20px_60px_rgba(28,18,8,0.08)] bg-cream-card relative group">
          {/* Clean, high-performance Google Maps embed with custom visual filters for warmth */}
          <iframe
            title="Soam Villa Lonavala Map Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3780.0152436!2d73.3990524!3d18.766979!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be8018efa68b475%3A0xc6651c24579b13e1!2sBookaro%20Stays%20-%20SOAM%20VILLA!5e0!3m2!1sen!2sin!4v1717011952012!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0, filter: "contrast(1.05) saturate(0.95)" }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full"
          />

          {/* Minimalist Map Details Badge */}
          <div className="absolute top-4 left-4 bg-cream-card/94 backdrop-blur-md px-4 py-2.5 rounded-lg shadow-md border border-amber/10 pointer-events-none">
            <span className="font-jost text-[12px] font-bold text-teak block select-none">
              Soam Villa 🏡
            </span>
            <span className="font-jost text-[10px] text-ink-muted tracking-wide block">
              Tungarli area, Lonavala
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
