import { Check, X, Info } from "lucide-react";
import { HOUSE_RULES } from "../data";

export default function HouseRules() {
  return (
    <section id="rules" className="bg-cream py-20 px-[8%] border-t border-amber/5 block relative">
      <div className="max-w-[900px] mx-auto">
        {/* HEADER */}
        <div className="text-center mb-12">
          <span className="label-decor justify-center mb-4">
            HOUSE RULES
          </span>
          <h2 className="font-playfair text-[clamp(28px,3.5vw,44px)] font-normal text-teak leading-tight">
            Good to Know Before You Arrive
          </h2>
        </div>

        {/* RULES GRID (2 COL ON DESKTOP, 1 COL ON MOBILE) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 select-none">
          {HOUSE_RULES.map((rule) => (
            <div
              key={rule.id}
              className="flex items-start gap-4 bg-cream-card border border-amber/10 rounded-xl p-5 shadow-sm hover:border-amber/20 transition-all"
            >
              {/* Type-based customized tag icon circle */}
              <div className="shrink-0">
                {rule.type === "allowed" && (
                  <div className="w-8 h-8 rounded-full bg-sage/12 flex items-center justify-center text-sage">
                    <Check className="w-4 h-4 stroke-[2.5]" />
                  </div>
                )}
                {rule.type === "forbidden" && (
                  <div className="w-8 h-8 rounded-full bg-coral/12 flex items-center justify-center text-coral">
                    <X className="w-4 h-4 stroke-[2.5]" />
                  </div>
                )}
                {rule.type === "info" && (
                  <div className="w-8 h-8 rounded-full bg-amber-pale flex items-center justify-center text-amber">
                    <Info className="w-4 h-4 stroke-[2.5]" />
                  </div>
                )}
              </div>

              {/* Text content details */}
              <div className="flex flex-col">
                <span className="font-jost text-[14px] font-semibold text-teak mb-0.5">
                  {rule.title}
                </span>
                <span className="font-jost text-[13px] font-light text-ink-muted leading-relaxed">
                  {rule.detail}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
