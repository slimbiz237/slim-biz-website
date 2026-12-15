import type { CarListing } from "./CarListingCard";

/**
 * Current vehicle listings for the car dropshipping page.
 *
 * Most prices aren't set here since SLIM BIZ hasn't provided fixed FCFA
 * pricing for those units — cards show "Contact for price" until that's
 * supplied. A real, confirmed FCFA price is only shown where it was given.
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
  {
    id: "jetour-x70-plus-grey",
    make: "Jetour",
    model: "X70 Plus",
    year: 2026,
    origin: "China",
    mileage: "New",
    transmission: "Automatic",
    fuelType: "Petrol",
    status: "Available",
    images: ["/car-dropshipping-images/inventory/grey-suv-jetour-1.jpg"],
  },
  {
    id: "toyota-corolla-white",
    make: "Toyota",
    model: "Corolla",
    year: 2026,
    origin: "Dubai",
    mileage: "New",
    transmission: "Automatic",
    fuelType: "Petrol",
    status: "Available",
    images: ["/car-dropshipping-images/inventory/toyota-corolla-white-1.jpg"],
  },
  {
    id: "toyota-hilux-gr-sport",
    make: "Toyota",
    model: "Hilux GR Sport",
    year: 2026,
    origin: "Dubai",
    mileage: "New",
    transmission: "Automatic",
    status: "Available",
    images: [
      "/car-dropshipping-images/inventory/toyota-hilux-gr-sport-1.jpg",
      "/car-dropshipping-images/inventory/toyota-hilux-gr-sport-2.jpg",
    ],
  },
  {
    id: "mercedes-ml400-4matic-2015",
    make: "Mercedes-Benz",
    model: "ML 400 4MATIC",
    year: 2015,
    origin: "USA",
    mileage: "89,000 miles",
    transmission: "7G-TRONIC PLUS Automatic",
    fuelType: "Petrol (3.0L V6)",
    price: "18,000,000 FCFA (slightly negotiable)",
    status: "Available",
    images: [
      "/car-dropshipping-images/inventory/mercedes-ml400-1.jpg",
      "/car-dropshipping-images/inventory/mercedes-ml400-2.jpg",
      "/car-dropshipping-images/inventory/mercedes-ml400-3.jpg",
      "/car-dropshipping-images/inventory/mercedes-ml400-4.jpg",
    ],
  },
];
