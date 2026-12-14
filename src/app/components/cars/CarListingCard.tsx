import { useRef, useState } from "react";
import {
  Calendar, Gauge, Fuel, Settings2, MapPin, MessageCircle,
  RotateCw, ChevronLeft, ChevronRight,
} from "lucide-react";
import { NAVY, ORANGE, ORANGE_HVR } from "../shared";

export type CarListing = {
  id: string;
  make: string;
  model: string;
  year: number | string;
  origin: string;
  mileage?: string;
  transmission?: string;
  fuelType?: string;
  price?: string;
  status?: "Available" | "Reserved" | "Sold";
  /** One image shows a static photo. Several images (ideally 8-24 shot around
   * the vehicle) let the viewer drag/swipe to spin through them, simulating
   * a 360° view. */
  images: string[];
};

const STATUS_STYLES: Record<string, { bg: string; fg: string }> = {
  Available: { bg: "#1E8A4C20", fg: "#1E8A4C" },
  Reserved: { bg: "#E8622A20", fg: ORANGE },
  Sold: { bg: "#6B728020", fg: "#6B7280" },
};

function Spec({ icon: Icon, label }: { icon: typeof Calendar; label: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <Icon size={14} style={{ color: NAVY }} />
      <span className="text-xs" style={{ fontFamily: "'Inter', sans-serif", color: "inherit" }}>{label}</span>
    </div>
  );
}

export default function CarListingCard({ car }: { car: CarListing }) {
  const [frame, setFrame] = useState(0);
  const dragState = useRef<{ startX: number; startFrame: number } | null>(null);
  const hasSpin = car.images.length > 1;
  const statusStyle = STATUS_STYLES[car.status ?? "Available"];

  const step = (dir: 1 | -1) => {
    setFrame((f) => (f + dir + car.images.length) % car.images.length);
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (!hasSpin) return;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    dragState.current = { startX: e.clientX, startFrame: frame };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!hasSpin || !dragState.current) return;
    const dx = e.clientX - dragState.current.startX;
    const framesMoved = Math.round(dx / 18);
    const next =
      (dragState.current.startFrame - framesMoved + car.images.length * 100) %
      car.images.length;
    setFrame(next);
  };

  const onPointerUp = () => {
    dragState.current = null;
  };

  const waMessage = encodeURIComponent(
    `Hi SLIM BIZ, I'm interested in the ${car.year} ${car.make} ${car.model} (${car.origin}). Is it still available?`
  );

  return (
    <div
      className="flex flex-col border bg-card overflow-hidden"
      style={{ borderColor: `${NAVY}15` }}
    >
      {/* Image / 360 viewer */}
      <div
        className="relative select-none"
        style={{ height: 260, background: `${NAVY}08`, touchAction: "pan-y" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
      >
        <img
          src={car.images[frame]}
          alt={`${car.year} ${car.make} ${car.model} — view ${frame + 1} of ${car.images.length}`}
          className="w-full h-full object-cover pointer-events-none"
          draggable={false}
        />

        {/* status badge */}
        <span
          className="absolute top-3 left-3 px-2.5 py-1 text-[11px] font-medium tracking-wide uppercase"
          style={{ background: statusStyle.bg, color: statusStyle.fg, fontFamily: "'Inter', sans-serif" }}
        >
          {car.status ?? "Available"}
        </span>

        {/* origin badge */}
        <span
          className="absolute top-3 right-3 px-2.5 py-1 text-[11px] font-medium flex items-center gap-1 text-white"
          style={{ background: "rgba(18,31,107,0.85)", fontFamily: "'Inter', sans-serif" }}
        >
          <MapPin size={11} /> {car.origin}
        </span>

        {hasSpin && (
          <>
            <span
              className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 text-[11px] flex items-center gap-1.5 text-white"
              style={{ background: "rgba(0,0,0,0.55)", fontFamily: "'Inter', sans-serif" }}
            >
              <RotateCw size={12} /> Drag to view 360°
            </span>
            <button
              type="button"
              aria-label="Previous angle"
              onClick={() => step(-1)}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-white"
              style={{ background: "rgba(0,0,0,0.4)" }}
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              aria-label="Next angle"
              onClick={() => step(1)}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-white"
              style={{ background: "rgba(0,0,0,0.4)" }}
            >
              <ChevronRight size={16} />
            </button>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {car.images.length > 1 && (
        <div className="flex gap-1.5 p-2 overflow-x-auto" style={{ background: `${NAVY}05` }}>
          {car.images.map((img, i) => (
            <button
              key={img + i}
              type="button"
              onClick={() => setFrame(i)}
              className="shrink-0 w-12 h-12 overflow-hidden border-2"
              style={{ borderColor: i === frame ? ORANGE : "transparent" }}
              aria-label={`View angle ${i + 1}`}
            >
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}

      {/* Details */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-foreground mb-1" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.15rem" }}>
          {car.year} {car.make} {car.model}
        </h3>

        <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-muted-foreground mb-4 mt-2">
          <Spec icon={Calendar} label={String(car.year)} />
          {car.mileage && <Spec icon={Gauge} label={car.mileage} />}
          {car.transmission && <Spec icon={Settings2} label={car.transmission} />}
          {car.fuelType && <Spec icon={Fuel} label={car.fuelType} />}
        </div>

        <p
          className="mb-5"
          style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", color: NAVY }}
        >
          {car.price ?? "Contact for price"}
        </p>

        <a
          href={`https://wa.me/237657202002?text=${waMessage}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex items-center justify-center gap-2 px-5 py-3 text-white text-xs font-medium tracking-wide transition-colors"
          style={{ background: ORANGE, fontFamily: "'Inter', sans-serif" }}
          onMouseEnter={(e) => (e.currentTarget.style.background = ORANGE_HVR)}
          onMouseLeave={(e) => (e.currentTarget.style.background = ORANGE)}
        >
          <MessageCircle size={14} /> Contact About This Car
        </a>
      </div>
    </div>
  );
}
