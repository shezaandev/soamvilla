import {
  Waves,
  Film,
  Bath,
  Sunset,
  Bed,
  Sparkles,
  Coffee,
  Car,
  Tv,
  Users,
  Home,
  Sun,
  MapPin,
  FlameKindling
} from "lucide-react";
import { AMENITY_ITEMS } from "../data";

export default function Amenities() {
  // Map index to respective Lucide icon
  const getIcon = (id: number) => {
    const size = 22;
    const strokeWidth = 1.5;
    switch (id) {
      case 1:
        return <Waves size={size} strokeWidth={strokeWidth} />;
      case 2:
        return <Film size={size} strokeWidth={strokeWidth} />;
      case 3:
        return <Bath size={size} strokeWidth={strokeWidth} />;
      case 4:
        return <Sunset size={size} strokeWidth={strokeWidth} />;
      case 5:
        return <Bed size={size} strokeWidth={strokeWidth} />;
      case 6:
        return <FlameKindling size={size} strokeWidth={strokeWidth} />;
      case 7:
        return <Coffee size={size} strokeWidth={strokeWidth} />;
      case 8:
        return <Car size={size} strokeWidth={strokeWidth} />;
      case 9:
        return <Tv size={size} strokeWidth={strokeWidth} />;
      case 10:
        return <Users size={size} strokeWidth={strokeWidth} />;
      case 11:
        return <Home size={size} strokeWidth={strokeWidth} />;
      case 12:
        return <Sun size={size} strokeWidth={strokeWidth} />;
      case 13:
        return <Sparkles size={size} strokeWidth={strokeWidth} />;
      case 14:
        return <MapPin size={size} strokeWidth={strokeWidth} />;
      default:
        return <Sparkles size={size} strokeWidth={strokeWidth} />;
    }
  };

  return (
    <section id="amenities" className="bg-cream py-24 px-[8%] block relative">
      {/* HEADER */}
      <div className="text-center max-w-4xl mx-auto mb-16">
        <div className="label-decor justify-center mb-4">
          WHAT'S INSIDE
        </div>
        <h2 className="font-playfair text-[clamp(34px,4.5vw,56px)] font-normal text-teak leading-tight">
          Everything You Need. <br />
          <span className="italic font-light text-amber">Nothing You Don't.</span>
        </h2>
      </div>

      {/* AMENITIES TILES GRID */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {AMENITY_ITEMS.map((item) => (
          <div
            key={item.id}
            className="group bg-cream-card border border-amber/12 rounded-xl p-7 transition-all duration-300 hover:bg-amber-pale hover:border-amber/40 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(196,129,26,0.10)]"
          >
            {/* Visual Icon Container */}
            <div className="w-12 h-12 rounded-lg bg-amber-pale group-hover:bg-amber text-amber group-hover:text-white flex items-center justify-center mb-4.5 transition-colors duration-300">
              {getIcon(item.id)}
            </div>

            {/* Title / Description */}
            <h3 className="font-jost text-[15px] font-semibold text-teak mb-1 group-hover:text-teak transition-colors">
              {item.name}
            </h3>
            <p className="font-jost text-[13px] font-light text-ink-muted leading-[1.6]">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
