import { useEffect, useState } from "react";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [hoverType, setHoverType] = useState<"none" | "image" | "drag">("none");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only run on desktop devices
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      // Check current hover element
      const target = e.target as HTMLElement;
      if (!target) return;

      const isImageHover = target.closest(".gallery-image-hover") !== null;
      const isDragHover = target.closest(".spaces-drag-track") !== null;

      if (isImageHover) {
        setHoverType("image");
      } else if (isDragHover) {
        setHoverType("drag");
      } else {
        setHoverType("none");
      }
    };

    const handleMouseLeaveGlobal = () => {
      setIsVisible(false);
    };

    const handleMouseEnterGlobal = () => {
      setIsVisible(true);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeaveGlobal);
    document.addEventListener("mouseenter", handleMouseEnterGlobal);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeaveGlobal);
      document.removeEventListener("mouseenter", handleMouseEnterGlobal);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div
      id="custom-cursor"
      className="fixed top-0 left-0 pointer-events-none z-50 transition-transform duration-100 -translate-x-1/2 -translate-y-1/2 ease-out"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
    >
      <div
        className={`rounded-full transition-all duration-300 flex items-center justify-center font-jost text-[10px] font-medium tracking-widest text-white uppercase ${
          hoverType === "image"
            ? "w-14 h-14 bg-amber/30 scale-125 border border-amber/60 backdrop-blur-[2px]"
            : hoverType === "drag"
            ? "w-16 h-16 bg-amber/85 text-white scale-110 shadow-lg"
            : "w-4 h-4 bg-amber/20 border border-amber/40"
        }`}
      >
        {hoverType === "drag" && "DRAG"}
      </div>
    </div>
  );
}
