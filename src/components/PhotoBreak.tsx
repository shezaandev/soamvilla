import { VILLA_IMAGES } from "../data";

export default function PhotoBreak() {
  return (
    <section
      id="photo-divider-break"
      className="relative h-[60vh] min-h-[400px] w-full overflow-hidden block select-none"
    >
      {/* Background Frame Layer */}
      <div className="absolute inset-0 z-0">
        <img
          src={VILLA_IMAGES.lonavalaHills}
          alt="Lonavala misty valleys landscape backdrop"
          className="w-full h-full object-cover transition-transform duration-1000 saturate-[1.10]"
        />
        {/* Subtle Warm Vignette Overlay */}
        <div
          className="absolute inset-0 z-10 pointers-events-none"
          style={{
            background: "radial-gradient(circle, rgba(196,129,26,0.01) 60%, rgba(196,129,26,0.07) 100%)",
          }}
        />
      </div>

      {/* Centered Glass Label */}
      <div className="absolute inset-0 z-20 flex items-center justify-center px-4">
        <div className="backdrop-blur-[20px] bg-white/[0.18] border border-white/30 rounded-[40px] px-10 py-3.5 transition-transform duration-500 hover:scale-[1.03] shadow-2xl">
          <span className="font-jost text-[11px] sm:text-[12px] font-medium uppercase tracking-[0.22em] text-white whitespace-nowrap block text-center">
            ✦ Private Villa · Lonavala, Maharashtra ✦
          </span>
        </div>
      </div>
    </section>
  );
}
