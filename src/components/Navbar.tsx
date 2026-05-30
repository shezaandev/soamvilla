import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Phone, MessageCircle } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Spaces", href: "#spaces" },
    { name: "Gallery", href: "#gallery" },
    { name: "Amenities", href: "#amenities" },
    { name: "Location", href: "#location" },
  ];

  return (
    <>
      <nav
        id="main-navigation"
        className={`fixed top-0 left-0 w-full h-[72px] flex items-center justify-between px-[6%] z-40 transition-all duration-300 ${
          scrolled
            ? "bg-cream/92 backdrop-blur-[20px] border-b border-amber/15 shadow-sky-950/5 shadow-[0_2px_40px_rgba(28,18,8,0.06)] text-teak"
            : "bg-transparent text-white"
        }`}
      >
        {/* LOGO */}
        <a id="nav-logo" href="#" className="flex items-center gap-3 group">
          <span className="font-cormorant text-2xl font-semibold tracking-wide text-amber select-none">
            SOAM
          </span>
          <span className={`w-[1px] h-3.5 bg-amber/50`} />
          <span
            className={`font-jost text-[10px] font-normal tracking-[0.35em] transition-colors duration-300 ${
              scrolled ? "text-teak" : "text-white/90"
            }`}
          >
            VILLA
          </span>
        </a>

        {/* DESKTOP NAV LINKS */}
        <div id="desktop-links" className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              id={`nav-item-${link.name.toLowerCase()}`}
              key={link.name}
              href={link.href}
              className={`font-jost text-[12px] font-medium uppercase tracking-[0.18em] py-2 relative transition-colors duration-350 hover:text-amber ${
                scrolled ? "text-teak-mid" : "text-white/80"
              } group`}
            >
              {link.name}
              {/* Scale-X underline animation from center */}
              <span className="absolute bottom-0 left-0 w-full h-[1px] bg-amber origin-center scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </div>

        {/* DESKTOP RIGHT */}
        <div id="desktop-actions" className="hidden md:flex items-center gap-6">
          <a
            id="nav-phone"
            href="tel:+919322333606"
            className={`font-jost text-[12px] tracking-[0.10em] transition-colors hover:text-amber/90 ${
              scrolled ? "text-teak-light" : "text-white/70"
            }`}
          >
            +91 93223 33606
          </a>
          <a
            id="nav-book-btn"
            href="#booking"
            className="h-[38px] px-[22px] flex items-center justify-center bg-amber text-white font-jost text-[11px] font-medium uppercase tracking-[0.16em] rounded-[3px] transition-all duration-300 hover:bg-amber-hover hover:-translate-y-[1px] hover:shadow-[0_6px_20px_rgba(196,129,26,0.30)]"
          >
            BOOK NOW
          </a>
        </div>

        {/* MOBILE MENU TOGGLE */}
        <button
          id="mobile-menu-trigger"
          className="md:hidden p-1.5 focus:outline-none"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open navigation menu"
        >
          <Menu className="w-6 h-6 text-amber stroke-[1.5]" />
        </button>
      </nav>

      {/* MOBILE FULL SCREEN OVERLAY */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-menu-overlay"
            className="fixed inset-0 bg-cream z-50 flex flex-col justify-between px-[8%] py-[6%] md:hidden"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.4, ease: "easeInOut" }}
          >
            {/* Header */}
            <div className="flex items-center justify-between w-full">
              <a href="#" className="flex items-center gap-3" onClick={() => setMobileMenuOpen(false)}>
                <span className="font-cormorant text-2xl font-semibold tracking-wide text-amber">
                  SOAM
                </span>
                <span className="w-[1px] h-3.5 bg-amber/50" />
                <span className="font-jost text-[10px] font-normal tracking-[0.35em] text-teak">
                  VILLA
                </span>
              </a>
              <button
                id="mobile-close-btn"
                className="p-1.5 focus:outline-none"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
              >
                <X className="w-7 h-7 text-amber stroke-[1.5]" />
              </button>
            </div>

            {/* Vertically Centered Links */}
            <div className="flex flex-col gap-6 my-auto pt-10">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + index * 0.06, duration: 0.3 }}
                >
                  <a
                    id={`mobile-nav-link-${link.name.toLowerCase()}`}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-cormorant text-[46px] sm:text-[52px] font-light text-teak hover:text-amber transition-colors line-height-none block"
                  >
                    {link.name}
                  </a>
                </motion.div>
              ))}
            </div>

            {/* Mobile Footer Area */}
            <div className="flex flex-col gap-4 border-t border-amber/10 pt-6">
              <a
                id="mobile-whatsapp"
                href="https://wa.me/919322333606?text=Hi!%20I'd%20like%20to%20enquire%20about%20booking%20Soam%20Villa%20Lonavala."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-12 rounded-[4px] bg-[#25D366] text-white flex items-center justify-center gap-2 font-jost text-[12px] font-medium uppercase tracking-[0.12em]"
                onClick={() => setMobileMenuOpen(false)}
              >
                <MessageCircle className="w-5 h-5 fill-white stroke-none" />
                WhatsApp us
              </a>
              <a
                id="mobile-call"
                href="tel:+919322333606"
                className="w-full h-12 rounded-[4px] border border-teak/20 text-teak flex items-center justify-center gap-2 font-jost text-[12px] font-medium uppercase tracking-[0.12em] bg-white-warm hover:bg-cream-deep/40"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Phone className="w-4 h-4 text-teak" />
                +91 93223 33606
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
