import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "../ui/carousel"
import { ORANGE, NAVY } from "../shared"

export type BlogProduct = {
  name: string
  category: string
  description: string
  price: string
  unit?: string
  icon?: "bottle" | "jar" | "tube" | "box"
}

function ProductIcon({ icon = "bottle" }: { icon?: BlogProduct["icon"] }) {
  const stroke = NAVY
  const fill = "#F2ECD9"

  switch (icon) {
    case "jar":
      return (
        <svg viewBox="0 0 100 100" className="w-16 h-16">
          <ellipse cx="50" cy="78" rx="28" ry="7" fill={fill} opacity={0.6} />
          <rect
            x="26"
            y="26"
            width="48"
            height="52"
            rx="8"
            fill="white"
            stroke={stroke}
            strokeWidth="2.5"
          />
          <circle cx="50" cy="20" r="8" fill={ORANGE} />
          <rect x="34" y="40" width="32" height="6" rx="3" fill={fill} />
          <rect x="34" y="52" width="24" height="6" rx="3" fill={fill} />
        </svg>
      )
    case "tube":
      return (
        <svg viewBox="0 0 100 100" className="w-16 h-16">
          <path
            d="M34 20 h32 v14 l6 8 v30 a6 6 0 0 1-6 6 H34 a6 6 0 0 1-6-6 V42 l6-8 Z"
            fill="white"
            stroke={ORANGE}
            strokeWidth="2.5"
          />
          <rect x="34" y="20" width="32" height="10" fill={fill} />
        </svg>
      )
    case "box":
      return (
        <svg viewBox="0 0 100 100" className="w-16 h-16">
          <rect
            x="30"
            y="34"
            width="40"
            height="44"
            rx="6"
            fill="white"
            stroke={stroke}
            strokeWidth="2.5"
          />
          <rect x="40" y="22" width="20" height="14" rx="3" fill={stroke} />
          <circle cx="50" cy="56" r="10" fill={fill} />
        </svg>
      )
    case "bottle":
    default:
      return (
        <svg viewBox="0 0 100 100" className="w-16 h-16">
          <rect x="38" y="14" width="24" height="10" rx="3" fill={stroke} />
          <path
            d="M32 24 h36 l-4 58 a6 6 0 0 1-6 6 H42 a6 6 0 0 1-6-6 Z"
            fill="white"
            stroke={stroke}
            strokeWidth="2.5"
          />
          <rect x="34" y="48" width="32" height="20" fill={fill} />
        </svg>
      )
  }
}

export default function ProductCarousel({
  products,
}: {
  products: BlogProduct[]
}) {
  if (!products || products.length === 0) return null

  return (
    <div className="my-12">
      <Carousel
        opts={{ align: "start", loop: false }}
        className="w-full"
      >
        <CarouselContent>
          {products.map((product, index) => (
            <CarouselItem
              key={index}
              className="basis-[82%] sm:basis-1/2 lg:basis-1/3"
            >
              <div className="h-full border border-border rounded-xl overflow-hidden bg-card flex flex-col">
                <div
                  className="flex items-center justify-center py-8"
                  style={{ background: "#F7F3E7" }}
                >
                  <ProductIcon icon={product.icon} />
                </div>
                <div className="p-4 flex flex-col gap-1 flex-1">
                  <span
                    className="text-[0.68rem] tracking-wide uppercase font-semibold"
                    style={{ color: NAVY, fontFamily: "'Inter', sans-serif" }}
                  >
                    {product.category}
                  </span>
                  <h4
                    className="text-base leading-snug"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      color: "var(--foreground)",
                    }}
                  >
                    {product.name}
                  </h4>
                  <p
                    className="text-sm text-muted-foreground flex-1"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {product.description}
                  </p>
                  <div
                    className="pt-2 mt-2 border-t border-dashed border-border text-sm font-semibold"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {product.price}
                    {product.unit && (
                      <span className="font-normal text-muted-foreground">
                        {" "}
                        / {product.unit}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden sm:flex -left-4 lg:-left-10" />
        <CarouselNext className="hidden sm:flex -right-4 lg:-right-10" />
      </Carousel>
      <p
        className="text-xs text-muted-foreground italic mt-3"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        Visuels et tarifs à titre d'illustration — remplacez-les par vos
        propres photos et vos prix officiels en vigueur.
      </p>
    </div>
  )
}
