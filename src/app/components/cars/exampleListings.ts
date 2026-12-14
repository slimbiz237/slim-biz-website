import type { CarListing } from "./CarListingCard";

/**
 * Current vehicle listings for the car dropshipping page.
 *
 * Prices aren't set here since SLIM BIZ hasn't provided fixed FCFA pricing
 * for these units — cards show "Contact for price" until that's supplied.
 * Replace or extend this array as inventory changes.
 */
export const EXAMPLE_LISTINGS: CarListing[] = [
  {
    id: "byd-sealion05-ev",
    make: "BYD",
    model: "Sealion 05 EV",
    year: 2026,
    origin: "China",
    mileage: "New",
    transmission: "Automatic",
    fuelType: "Electric",
    status: "Available",
    images: ["/car-dropshipping-images/inventory/byd-sealion05-ev-white-1.jpg"],
  },
  {
    id: "byd-qin-pro",
    make: "BYD",
    model: "Qin Pro",
    year: 2026,
    origin: "China",
    mileage: "New",
    transmission: "Automatic",
    fuelType: "Plug-in Hybrid",
    status: "Available",
    images: ["/car-dropshipping-images/inventory/byd-qin-pro-grey-1.jpg"],
  },
  {
    id: "byd-sealion06-ev-white",
    make: "BYD",
    model: "Sealion 06 EV",
    year: 2026,
    origin: "China",
    mileage: "New",
    transmission: "Automatic",
    fuelType: "Electric",
    status: "Available",
    images: [
      "/car-dropshipping-images/inventory/byd-sealion06-ev-white-1.jpg",
      "/car-dropshipping-images/inventory/byd-sealion06-ev-white-2.jpg",
    ],
  },
  {
    id: "byd-sealion06-ev-silver",
    make: "BYD",
    model: "Sealion 06 EV",
    year: 2026,
    origin: "China",
    mileage: "New",
    transmission: "Automatic",
    fuelType: "Electric",
    status: "Available",
    images: ["/car-dropshipping-images/inventory/byd-sealion06-ev-silver-1.jpg"],
  },
];
