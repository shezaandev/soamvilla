import { MessageSquareShare, Phone, Instagram, Send, Star, ExternalLink } from "lucide-react";

export default function Footer() {
  const exploreLinks = [
    { name: "About the Villa", href: "#about" },
    { name: "Our Spaces", href: "#spaces" },
    { name: "Photo Gallery", href: "#gallery" },
    { name: "Amenities", href: "#amenities" },
    { name: "Book Now", href: "#booking" },
    { name: "Find Us", href: "#location" },
  ];

  return (
    <footer id="footer-section" className="bg-teak text-cream block select-none">
      
      {/* TOP FAST RESPONSE ACCORD BANNER */}
      <div className="bg-amber min-h-[64px] py-4 text-center flex flex-col md:flex-row items-center justify-center gap-4 md:gap-7 px-[8%] hover:bg-amber-hover transition-colors">
        <span className="font-jost text-[14px] font-light text-white/90">
          Questions? We reply fast.
        </span>
        
        {/* Call Link */}
        <a
          href="tel:+919322333606"
          className="font-jost text-[14px] font-semibold text-white hover:underline focus:outline-none"
        >
          +91 93223 33606
        </a>

        {/* Action WhatsApp Pill */}
        <a
          href="https://wa.me/919322333606?text=Hi!%20I'd%20like%20to%20ask%20a%20question%20about%20booking%20Soam%20Villa."
          target="_blank"
          rel="noopener noreferrer"
          className="px-5 h-8 border border-white rounded-full font-jost text-[11px] font-semibold uppercase tracking-[0.12em] text-white flex items-center justify-center transition-all bg-transparent hover:bg-white/10"
        >
          CHAT ON WHATSAPP
        </a>
      </div>

      {/* FOOTER MAIN CONTENT AREA */}
      <div className="py-16 px-[8%] max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        {/* COL 1 - BRAND PROFILE (5 lg columns) */}
        <div className="lg:col-span-5 flex flex-col items-start text-left">
          <div className="flex items-center gap-3">
            <span className="font-cormorant text-2xl font-bold tracking-wide text-amber-pale">
              SOAM
            </span>
            <span className="w-[1px] h-3.5 bg-white/30" />
            <span className="font-jost text-[10px] font-normal tracking-[0.35em] text-cream/50">
              VILLA
            </span>
          </div>

          <div className="w-10 h-[1.5px] bg-amber my-4" />

          {/* Subtagline line */}
          <h3 className="font-cormorant text-[19px] italic font-light text-cream/80 mb-3.5">
            "Where luxury meets laid-back vibes."
          </h3>

          <p className="font-jost text-[13px] font-light text-cream/60 leading-[1.75] max-w-[420px] mb-6">
            A private 3BHK Balinese villa in Lonavala. Complete with a private plunge pool, full acoustic theatre room, a spectacular rooftop terrace dining layout, and a dedicated caretaker to handle references.
          </p>

          {/* Social icons */}
          <div className="flex items-center gap-3">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-white/25 hover:border-amber hover:bg-amber/15 flex items-center justify-center text-cream hover:text-white transition-all transform duration-300"
              aria-label="Instagram Page"
            >
              <Instagram className="w-4.5 h-4.5" />
            </a>
            <a
              href="https://wa.me/919322333606"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-white/25 hover:border-amber hover:bg-amber/15 flex items-center justify-center text-cream hover:text-white transition-all transform duration-300"
              aria-label="WhatsApp Contact"
            >
              <Send className="w-4.5 h-4.5" />
            </a>
          </div>
        </div>

        {/* COL 2 - EXPEDITIOUS NAVIGATION LINKS (3 lg columns) */}
        <div className="lg:col-span-3 flex flex-col items-start text-left">
          <span className="font-jost text-[10px] font-bold uppercase tracking-[0.25em] text-amber-pale mb-5">
            EXPLORE
          </span>
          
          <div className="flex flex-col gap-3.5 w-full">
            {exploreLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                className="font-jost text-[14px] font-light text-cream/65 hover:text-white transition-all duration-300 transform hover:translate-x-1 block"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        {/* COL 3 - CONVERSION BOOK DIRECT (4 lg columns) */}
        <div className="lg:col-span-4 flex flex-col items-start text-left w-full">
          <span className="font-jost text-[10px] font-bold uppercase tracking-[0.25em] text-amber-pale mb-5">
            BOOK DIRECT
          </span>

          <p className="font-jost text-[13px] font-light text-cream/60 leading-relaxed mb-6">
            Skip the aggregator platform commission charges. Book directly with us for immediate support and verified rates.
          </p>

          <div className="flex flex-col gap-3 w-full">
            {/* WhatsApp direct US */}
            <a
              href="https://wa.me/919322333606?text=Hi!%20I'd%20like%20to%20book%20a%20luxury%20staykey%20at%20Soam%20Villa."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-13 rounded-md bg-[#25D366] text-white font-jost text-[12px] font-semibold uppercase tracking-[0.12em] flex items-center justify-center gap-2 hover:brightness-[1.08] transition-all"
            >
              <Send className="w-4.5 h-4.5" />
              WHATSAPP US NOW
            </a>

            {/* Direct Dial Call button */}
            <a
              href="tel:+919322333606"
              className="w-full h-13 rounded-md bg-transparent border border-white/25 text-cream font-jost text-[12px] font-semibold uppercase tracking-[0.12em] flex items-center justify-center gap-2 hover:bg-white/5 transition-all"
            >
              <Phone className="w-4 h-4 text-cream" />
              CALL +91 93223 33606
            </a>
          </div>

          {/* MakeMyTrip External direct reference */}
          <div className="mt-5">
            <a
              href="https://www.makemytrip.com/hotels/soam_villa_by_bookaro_stays-details-lonavala.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-jost text-[12px] text-cream/45 hover:text-cream/70 transition-colors"
            >
              Also listed on MakeMyTrip <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

      </div>

      {/* FOOTER LOWER COPYRIGHT ROW */}
      <div className="border-t border-white/10 py-6 px-[8%]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-jost text-[12px] text-cream/35 text-center sm:text-left leading-normal">
            © 2026 Soam Villa by Bookaro Stays · Lonavala, Maharashtra
          </span>
          <span className="font-jost text-[12px] text-cream/35 text-center sm:text-right leading-normal">
            Designed for premium direct bookings
          </span>
        </div>
      </div>

    </footer>
  );
}
