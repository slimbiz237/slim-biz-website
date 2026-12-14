import type { CarListing } from "./CarListingCard";

/**
 * EXAMPLE / TEMPLATE LISTINGS ONLY.
 *
 * These are placeholder entries showing the listing card's format (year,
 * origin market, specs, 360°-style photo viewer, contact button) — they are
 * not real current inventory, and the photos are generic placeholders, not
 * actual vehicles. Replace this array with real listings (real photos, real
 * year/mileage/price) as soon as that information is available.
 */
export const EXAMPLE_LISTINGS: CarListing[] = [
  {
    id: "example-1",
    make: "Example Make",
    model: "Mid-size SUV",
    year: "e.g. 2024",
    origin: "Dubai, UAE",
    mileage: "e.g. 35,000 km",
    transmission: "Automatic",
    fuelType: "Petrol",
    status: "Available",
    images: [
      "/car-dropshipping-images/placeholders/example-suv-1.svg",
      "/car-dropshipping-images/placeholders/example-suv-2.svg",
      "/car-dropshipping-images/placeholders/example-suv-3.svg",
      "/car-dropshipping-images/placeholders/example-suv-4.svg",
    ],
  },
  {
    id: "example-2",
    make: "Example Make",
    model: "Sedan",
    year: "e.g. 2023",
    origin: "Japan",
    mileage: "e.g. 28,000 km",
    transmission: "Automatic",
    fuelType: "Petrol",
    status: "Available",
    images: ["/car-dropshipping-images/placeholders/example-sedan-1.svg"],
  },
  {
    id: "example-3",
    make: "Example Make",
    model: "Pickup",
    year: "e.g. 2022",
    origin: "USA",
    mileage: "e.g. 51,000 km",
    transmission: "Automatic",
    fuelType: "Diesel",
    status: "Reserved",
    images: ["/car-dropshipping-images/placeholders/example-pickup-1.svg"],
  },
];
