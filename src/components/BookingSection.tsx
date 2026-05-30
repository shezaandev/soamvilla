import { useState } from "react";
import { Check, Star, MessageSquareShare, Phone, Lock, Sparkles, MapPin } from "lucide-react";
import { VILLA_IMAGES } from "../data";

export default function BookingSection() {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");

  const handleGuestsIncrement = () => {
    if (guests < 15) setGuests((prev) => prev + 1);
  };

  const handleGuestsDecrement = () => {
    if (guests > 1) setGuests((prev) => prev - 1);
  };

  // Pre-filled WhatsApp deep link builders
  const generateWhatsAppUrl = () => {
    const phone = "919322333606";
    const message = `Hi! I'd like to book Soam Villa Lonavala.

📅 DETAILS:
• Check-In: ${checkIn || "Not selected yet"}
• Check-Out: ${checkOut || "Not selected yet"}
• Guests: ${guests} Guests
• Name: ${name || "Not provided"}
• Mobile: +91 ${mobile || "Not provided"}

💭 SPECIAL REQUESTS:
${specialRequests || "None"}`;

    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  };

  const checklistItems = [
    "Private 3BHK Villa (entire property)",
    "Plunge Pool Access",
    "Private Theatre Room",
    "Rooftop Terrace Dining",
    "Jacuzzi Bathtub",
    "Caretaker Included",
    "Free Parking (2 cars)",
    "Kitchenette Access",
  ];

  return (
    <section id="booking" className="bg-cream-deep py-24 px-[8%] border-t border-amber/15 block relative">
      {/* SECTION HEADER */}
      <div className="text-center max-w-4xl mx-auto mb-16">
        <span className="label-decor justify-center mb-4">
          BOOK YOUR STAY
        </span>
        <h2 className="font-playfair text-[clamp(34px,4.5vw,56px)] font-normal text-teak leading-tight mb-4">
          Reserve Soam Villa
        </h2>
        <p className="font-jost text-[16px] font-light text-ink-muted">
          Book directly for our guaranteed best rates. No platform booking fees. Instant reservation assistance.
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        {/* LEFT COMPONENT - ENQUIRY FORM */}
        <div className="lg:col-span-7">
          <div className="bg-cream-card border border-amber/15 rounded-2xl p-8 sm:p-10 shadow-[0_20px_60px_rgba(28,18,8,0.06)]">
            
            <form onSubmit={(e) => e.preventDefault()} className="space-y-8">
              
              {/* Checkin / Checkout Dates Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col">
                  <label className="font-jost text-[10px] font-semibold uppercase tracking-[0.18em] text-amber mb-2.5">
                    CHECK-IN DATE
                  </label>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full h-[52px] border-b-1.5 border-amber/25 focus:border-amber focus:outline-none bg-transparent font-jost text-[15px] text-teak px-1 cursor-pointer"
                  />
                </div>

                <div className="flex flex-col">
                  <label className="font-jost text-[10px] font-semibold uppercase tracking-[0.18em] text-amber mb-2.5">
                    CHECK-OUT DATE
                  </label>
                  <input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full h-[52px] border-b-1.5 border-amber/25 focus:border-amber focus:outline-none bg-transparent font-jost text-[15px] text-teak px-1 cursor-pointer"
                  />
                </div>
              </div>

              {/* Number of Guests Custom Counter Stepper */}
              <div className="flex flex-col">
                <label className="font-jost text-[10px] font-semibold uppercase tracking-[0.18em] text-amber mb-3">
                  NUMBER OF GUESTS
                </label>
                <div className="flex items-center gap-6">
                  <button
                    type="button"
                    onClick={handleGuestsDecrement}
                    className="w-9 h-9 rounded-full border border-amber/40 hover:bg-amber hover:text-white text-amber flex items-center justify-center font-jost text-lg transition-colors duration-200 cursor-pointer focus:outline-none"
                  >
                    −
                  </button>
                  <span className="font-playfair text-2xl font-normal text-teak min-w-[36px] text-center select-none">
                    {guests}
                  </span>
                  <button
                    type="button"
                    onClick={handleGuestsIncrement}
                    className="w-9 h-9 rounded-full border border-amber/40 hover:bg-amber hover:text-white text-amber flex items-center justify-center font-jost text-lg transition-colors duration-200 cursor-pointer focus:outline-none"
                  >
                    +
                  </button>
                  <span className="font-jost text-[12px] text-ink-muted">
                    (Max 15 guests permitted)
                  </span>
                </div>
              </div>

              {/* Full Name input */}
              <div className="flex flex-col">
                <label className="font-jost text-[10px] font-semibold uppercase tracking-[0.18em] text-amber mb-2">
                  YOUR NAME
                </label>
                <input
                  type="text"
                  placeholder="e.g. Ayesha Khatib"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full h-[52px] border-b-1.5 border-amber/25 focus:border-amber focus:outline-none bg-transparent font-jost text-[15px] text-teak placeholder:text-teak-light/60 px-1"
                />
              </div>

              {/* Mobile details (India format prefix) */}
              <div className="flex flex-col">
                <label className="font-jost text-[10px] font-semibold uppercase tracking-[0.18em] text-amber mb-2">
                  MOBILE NUMBER
                </label>
                <div className="flex items-center">
                  <span className="font-jost text-[15px] text-teak-mid pr-2 select-none">
                    +91
                  </span>
                  <input
                    type="tel"
                    placeholder="93223 33606"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    className="w-full h-[52px] border-b-1.5 border-amber/25 focus:border-amber focus:outline-none bg-transparent font-jost text-[15px] text-teak placeholder:text-teak-light/60 px-1"
                  />
                </div>
              </div>

              {/* Special Requests */}
              <div className="flex flex-col">
                <label className="font-jost text-[10px] font-semibold uppercase tracking-[0.18em] text-amber mb-2">
                  SPECIAL REQUESTS (OPTIONAL)
                </label>
                <textarea
                  rows={2}
                  maxLength={400}
                  placeholder="Need candlelit setup or custom catering?"
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  className="w-full border-b-1.5 border-amber/25 focus:border-amber focus:outline-none bg-transparent font-jost text-[15px] text-teak placeholder:text-teak-light/60 py-3 resize-none"
                />
              </div>

              {/* ACTION CALL TRIGGERS */}
              <div className="flex flex-col gap-3.5 pt-4">
                {/* Send on WhatsApp Button */}
                <a
                  id="submit-whatsapp-booking"
                  href={generateWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-14 bg-[#25D366] text-white font-jost text-[13px] font-medium uppercase tracking-[0.14em] rounded-md flex items-center justify-center gap-2.5 transition-all hover:brightness-[1.08] hover:-translate-y-[2px] hover:shadow-[0_10px_30px_rgba(37,211,102,0.30)] text-center cursor-pointer"
                >
                  <MessageSquareShare className="w-5 h-5 fill-white stroke-none" />
                  SEND ON WHATSAPP
                </a>

                {/* Call directly */}
                <a
                  id="direct-call-booking"
                  href="tel:+919322333606"
                  className="w-full h-13 border-1.5 border-amber bg-transparent text-amber font-jost text-[13px] font-medium uppercase tracking-[0.14em] rounded-md flex items-center justify-center gap-2 transition-all hover:bg-amber-pale text-center"
                >
                  <Phone className="w-4 h-4 stroke-[2]" />
                  CALL US NOW
                </a>
              </div>

              {/* Confidence badges */}
              <div className="flex justify-center flex-wrap gap-x-6 gap-y-2 pt-2 border-t border-amber/8">
                <div className="flex items-center gap-1.5 font-jost text-[11px] text-ink-muted">
                  <Lock className="w-3.5 h-3.5 text-sage" />
                  <span>Secure Enquiry</span>
                </div>
                <div className="flex items-center gap-1.5 font-jost text-[11px] text-ink-muted">
                  <Check className="w-3.5 h-3.5 text-sage" />
                  <span>No Booking Fees</span>
                </div>
                <div className="flex items-center gap-1.5 font-jost text-[11px] text-ink-muted">
                  <Sparkles className="w-3.5 h-3.5 text-sage" />
                  <span>Fast Personal Reply</span>
                </div>
              </div>

            </form>
          </div>
        </div>

        {/* RIGHT COMPONENT - SUMMARY BRIEF CARD */}
        <div className="lg:col-span-5 lg:sticky lg:top-[110px]">
          <div className="bg-cream-card border border-amber/15 rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(28,18,8,0.08)]">
            
            {/* Top card teaser picture */}
            <div className="h-[180px] sm:h-[220px] w-full relative">
              <img
                src={VILLA_IMAGES.terraceDusk}
                alt="Soam Villa Sunset view"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-ink/10" />
            </div>

            {/* Teaser text body details */}
            <div className="p-7">
              <div className="flex flex-col mb-4">
                <span className="font-jost text-[11px] font-bold uppercase tracking-[0.25em] text-amber">
                  SOAM VILLA
                </span>
                <span className="font-jost text-[13px] font-light text-ink-muted">
                  By Bookaro Stays
                </span>
              </div>

              {/* Rating elements */}
              <div className="flex flex-col gap-1 mb-5">
                <div className="flex items-center gap-2">
                  <div className="flex text-amber">
                    <Star className="w-3.5 h-3.5 fill-amber stroke-none" />
                    <Star className="w-3.5 h-3.5 fill-amber stroke-none" />
                    <Star className="w-3.5 h-3.5 fill-amber stroke-none" />
                    <Star className="w-3.5 h-3.5 fill-amber stroke-none" />
                    <Star className="w-3.5 h-3.5 fill-amber stroke-none" />
                  </div>
                  <span className="font-jost text-[13px] font-semibold text-teak-mid uppercase tracking-wide">
                    5.0 EXCELLENT
                  </span>
                </div>
                <span className="font-jost text-[11px] text-ink-muted leading-tight">
                  3 historical verified ratings on MakeMyTrip
                </span>
              </div>

              <div className="hairline mb-5" />

              {/* Feature Checklists list */}
              <div className="space-y-3 mb-6">
                {checklistItems.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-[18px] h-[18px] rounded-full bg-sage/12 flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 text-sage stroke-[2.5]" />
                    </div>
                    <span className="font-jost text-[14px] font-light text-teak-mid">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-amber/12 pt-5 space-y-3">
                {/* External Listing Direct Navigations */}
                <a
                  href="https://www.makemytrip.com/hotels/soam_villa_by_bookaro_stays-details-lonavala.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-jost text-[11px] font-semibold uppercase tracking-[0.18em] text-amber hover:text-amber-hover transition-colors block leading-none"
                >
                  VIEW ON MAKEMYTRIP →
                </a>
                
                <a
                  href="https://www.google.com/maps/place/Bookaro+Stays+-+SOAM+VILLA/@18.766979,73.3990524,17z/data=!3m1!4b1!4m9!3m8!1s0x3be8018efa68b475:0xc6651c24579b13e1!5m2!4m1!1i2!8m2!3d18.766979!4d73.4016273!16s%2Fg%2F11l6m65c1m?entry=ttu&g_ep=EgoyMDI2MDUyNy4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-jost text-[11px] font-semibold uppercase tracking-[0.18em] text-amber hover:text-amber-hover transition-colors block leading-none"
                >
                  📍 VIEW ON GOOGLE MAPS →
                </a>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
