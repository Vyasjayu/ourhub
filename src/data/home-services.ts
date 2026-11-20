
import type { ComponentType } from "react";
import type { SvgProps } from "react-native-svg";
import {
  Bug,
  Droplets,
  Paintbrush,
  ShieldCheck,
  Snowflake,
  Sofa,
  WashingMachine,
  Zap,
  Wrench,
} from "lucide-react-native";

export type ServiceItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: string;
};

export type ServiceCategory = {
  id: string;
  name: string;
  shortName: string;
  image: string;
  icon: ComponentType<SvgProps>;
  services: ServiceItem[];
};

export type PopularService = {
  id: string;
  title: string;
  image: string;
  icon: ComponentType<SvgProps>;
};

export const serviceCategories: ServiceCategory[] = [
  // 1. AC SERVICES — 4
  {
    id: "ac",
    name: "AC Service & Repair",
    shortName: "AC & Repair",
    image: "/home-services/ac.jpg",
    icon: Snowflake,
    services: [
      { id: "ac-service", name: "AC General Service", description: "Complete AC cleaning and servicing", price: 399, duration: "45-60 min" },
      { id: "ac-repair", name: "AC Repair", description: "AC inspection and repair", price: 299, duration: "45-60 min" },
      { id: "ac-installation", name: "AC Installation", description: "Professional AC installation", price: 999, duration: "2-3 hrs" },
      { id: "ac-gas-refill", name: "AC Gas Refill", description: "AC gas checking and refill", price: 1499, duration: "60-90 min" },
    ],
  },

  // 2. CLEANING & PEST — 4
  {
    id: "cleaning-pest",
    name: "Cleaning & Pest Control",
    shortName: "Cleaning & Pest",
    image: "/home-services/cleaning.jpg",
    icon: Bug,
    services: [
      { id: "home-cleaning", name: "Home Deep Cleaning", description: "Complete home deep cleaning", price: 799, duration: "2-4 hrs" },
      { id: "bathroom-cleaning", name: "Bathroom Cleaning", description: "Professional bathroom cleaning", price: 299, duration: "45-60 min" },
      { id: "kitchen-cleaning", name: "Kitchen Cleaning", description: "Complete kitchen cleaning", price: 399, duration: "60-90 min" },
      { id: "cockroach-control", name: "Cockroach Control", description: "Professional pest treatment", price: 499, duration: "45-60 min" },
    ],
  },

  // 3. PLUMBING — 5
  {
    id: "plumbing",
    name: "Plumbing Services",
    shortName: "Plumbing",
    image: "/home-services/plumbing.jpg",
    icon: Droplets,
    services: [
      { id: "tap-repair", name: "Tap Repair", description: "Tap inspection and repair", price: 99, duration: "30 min" },
      { id: "sink-repair", name: "Sink Repair", description: "Kitchen and bathroom sink repair", price: 149, duration: "30-45 min" },
      { id: "toilet-repair", name: "Toilet Repair", description: "Toilet inspection and repair", price: 199, duration: "45 min" },
      { id: "pipe-leak", name: "Pipe Leakage Repair", description: "Leak detection and repair", price: 149, duration: "30-60 min" },
      { id: "water-tank", name: "Water Tank Service", description: "Water tank related plumbing work", price: 299, duration: "60 min" },
    ],
  },

  // 4. ELECTRICAL — 5
  {
    id: "electrical",
    name: "Electrical Services",
    shortName: "Electrical",
    image: "/home-services/electrical.jpg",
    icon: Zap,
    services: [
      { id: "fan-repair", name: "Fan Repair", description: "Fan and regulator repair", price: 149, duration: "30-45 min" },
      { id: "switch-repair", name: "Switch & Socket Repair", description: "Switch and socket replacement", price: 99, duration: "30 min" },
      { id: "light-installation", name: "Light Installation", description: "Ceiling and wall light installation", price: 129, duration: "30 min" },
      { id: "mcbs", name: "MCB Installation", description: "MCB inspection and installation", price: 199, duration: "45 min" },
      { id: "wiring", name: "Electrical Wiring", description: "Basic electrical wiring work", price: 299, duration: "60-90 min" },
    ],
  },

  // 5. APPLIANCES — 4
  {
    id: "appliance",
    name: "Appliance Repair",
    shortName: "Appliances",
    image: "/home-services/appliance.jpg",
    icon: WashingMachine,
    services: [
      { id: "washing-machine", name: "Washing Machine Repair", description: "Inspection and repair", price: 249, duration: "45-60 min" },
      { id: "refrigerator", name: "Refrigerator Repair", description: "Refrigerator inspection and repair", price: 299, duration: "45-60 min" },
      { id: "microwave", name: "Microwave Repair", description: "Microwave inspection and repair", price: 249, duration: "45-60 min" },
      { id: "geyser", name: "Geyser Repair", description: "Geyser inspection and repair", price: 249, duration: "45-60 min" },
    ],
  },

  // 6. CARPENTRY — 4
  {
    id: "carpentry",
    name: "Carpentry Services",
    shortName: "Carpentry",
    image: "/home-services/carpentry.jpg",
    icon: Sofa,
    services: [
      { id: "furniture-repair", name: "Furniture Repair", description: "Table, chair and furniture repair", price: 199, duration: "60 min" },
      { id: "door-repair", name: "Door Repair", description: "Door adjustment and repair", price: 149, duration: "45 min" },
      { id: "bed-repair", name: "Bed Repair", description: "Bed frame repair", price: 249, duration: "60 min" },
      { id: "shelf-installation", name: "Shelf Installation", description: "Wall shelf installation", price: 199, duration: "45 min" },
    ],
  },

  // 7. PAINTING — 3
  {
    id: "painting",
    name: "Painting Services",
    shortName: "Painting",
    image: "/home-services/painting.jpg",
    icon: Paintbrush,
    services: [
      { id: "wall-painting", name: "Wall Painting", description: "Professional wall painting", price: 799, duration: "3-5 hrs" },
      { id: "room-painting", name: "Room Painting", description: "Complete room painting", price: 1499, duration: "5-7 hrs" },
      { id: "door-painting", name: "Door Painting", description: "Door repainting service", price: 399, duration: "2-3 hrs" },
    ],
  },

  // 8. SANITIZATION — 3
  {
    id: "sanitization",
    name: "Home Sanitization",
    shortName: "Sanitization",
    image: "/home-services/sanitization.jpg",
    icon: ShieldCheck,
    services: [
      { id: "home-sanitization", name: "Home Sanitization", description: "Complete home sanitization", price: 499, duration: "60-90 min" },
      { id: "office-sanitization", name: "Office Sanitization", description: "Professional office sanitization", price: 799, duration: "2-3 hrs" },
      { id: "disinfection", name: "Disinfection Service", description: "Professional disinfection treatment", price: 599, duration: "60-90 min" },
    ],
  },

  // 9. WATER PURIFIER — 6
  {
    id: "water-purifier",
    name: "Water Purifier Services",
    shortName: "Water Purifier",
    image: "/home-services/appliance.jpg",
    icon: Droplets,
    services: [
      { id: "ro-service", name: "RO Water Purifier Service", description: "Routine RO maintenance and inspection", price: 299, duration: "45-60 min" },
      { id: "ro-repair", name: "RO Repair", description: "Water purifier fault inspection", price: 249, duration: "45-60 min" },
      { id: "ro-installation", name: "RO Installation", description: "Water purifier installation", price: 499, duration: "60 min" },
      { id: "ro-uninstallation", name: "RO Uninstallation", description: "Safe removal of water purifier", price: 199, duration: "30-45 min" },
      { id: "ro-filter-change", name: "RO Filter Replacement", description: "Filter replacement service; parts extra", price: 249, duration: "30-45 min" },
      { id: "ro-tank-cleaning", name: "RO Tank Cleaning", description: "Cleaning of purifier storage tank", price: 199, duration: "30-45 min" },
    ],
  },

  // 10. CHIMNEY & HOB — 6
  {
    id: "chimney-hob",
    name: "Kitchen Chimney & Hob",
    shortName: "Chimney & Hob",
    image: "/home-services/cleaning.jpg",
    icon: ShieldCheck,
    services: [
      { id: "chimney-cleaning", name: "Chimney Deep Cleaning", description: "Chimney degreasing and cleaning", price: 499, duration: "60-90 min" },
      { id: "chimney-repair", name: "Chimney Repair", description: "Chimney inspection and repair", price: 299, duration: "45-60 min" },
      { id: "chimney-installation", name: "Chimney Installation", description: "Kitchen chimney fitting", price: 799, duration: "2 hrs" },
      { id: "hob-repair", name: "Gas Hob Repair", description: "Hob inspection and repair", price: 249, duration: "45-60 min" },
      { id: "hob-cleaning", name: "Gas Hob Cleaning", description: "Cooktop cleaning service", price: 199, duration: "30-45 min" },
      { id: "chimney-filter", name: "Chimney Filter Cleaning", description: "Filter cleaning and inspection", price: 299, duration: "45 min" },
    ],
  },

  // 11. BATHROOM FITTINGS — 6
  {
    id: "bathroom-fittings",
    name: "Bathroom Fittings",
    shortName: "Bathroom Fittings",
    image: "/home-services/plumbing.jpg",
    icon: Droplets,
    services: [
      { id: "shower-installation", name: "Shower Installation", description: "Shower fitting and installation", price: 249, duration: "45-60 min" },
      { id: "flush-repair", name: "Flush Tank Repair", description: "Flush tank inspection and repair", price: 199, duration: "30-45 min" },
      { id: "washbasin-installation", name: "Washbasin Installation", description: "Washbasin fitting service", price: 399, duration: "60-90 min" },
      { id: "bathroom-mirror", name: "Bathroom Mirror Installation", description: "Mirror fitting and mounting", price: 199, duration: "30-45 min" },
      { id: "bathroom-accessories", name: "Bathroom Accessories Fitting", description: "Towel rod, hooks and holders fitting", price: 199, duration: "45 min" },
      { id: "drain-cleaning", name: "Bathroom Drain Cleaning", description: "Drain blockage inspection and cleaning", price: 199, duration: "30-60 min" },
    ],
  },

  // 12. WATERPROOFING — 6
  {
    id: "waterproofing",
    name: "Waterproofing Services",
    shortName: "Waterproofing",
    image: "/home-services/painting.jpg",
    icon: ShieldCheck,
    services: [
      { id: "terrace-waterproofing", name: "Terrace Waterproofing Inspection", description: "Terrace leakage assessment", price: 299, duration: "45-60 min" },
      { id: "bathroom-leakage", name: "Bathroom Leakage Inspection", description: "Bathroom seepage inspection", price: 249, duration: "45 min" },
      { id: "wall-dampness", name: "Wall Dampness Treatment", description: "Wall dampness inspection and treatment estimate", price: 399, duration: "60 min" },
      { id: "roof-leak-repair", name: "Roof Leakage Repair", description: "Roof leakage inspection and repair estimate", price: 399, duration: "60-90 min" },
      { id: "waterproofing-consult", name: "Waterproofing Consultation", description: "Expert site inspection and estimate", price: 299, duration: "45-60 min" },
      { id: "balcony-leakage", name: "Balcony Leakage Inspection", description: "Balcony seepage and leakage inspection", price: 249, duration: "45 min" },
    ],
  },

  // 13. GARDENING — 6
  {
    id: "gardening",
    name: "Gardening & Plants",
    shortName: "Gardening",
    image: "/home-services/cleaning.jpg",
    icon: Paintbrush,
    services: [
      { id: "garden-cleaning", name: "Garden Cleaning", description: "Garden cleanup and debris removal", price: 299, duration: "60 min" },
      { id: "plant-care", name: "Plant Care Visit", description: "Plant health check and care", price: 199, duration: "30-45 min" },
      { id: "lawn-mowing", name: "Lawn Mowing", description: "Lawn trimming and maintenance", price: 399, duration: "60-90 min" },
      { id: "plant-potting", name: "Plant Potting", description: "Repotting and soil replacement; materials extra", price: 249, duration: "45 min" },
      { id: "balcony-garden", name: "Balcony Garden Setup", description: "Basic balcony plant arrangement", price: 499, duration: "60-90 min" },
      { id: "hedge-trimming", name: "Hedge Trimming", description: "Hedge and shrub trimming", price: 299, duration: "45-60 min" },
    ],
  },

  // 14. DOORS & WINDOWS — 6
  {
    id: "doors-windows",
    name: "Doors & Windows",
    shortName: "Doors & Windows",
    image: "/home-services/carpentry.jpg",
    icon: Sofa,
    services: [
      { id: "window-repair", name: "Window Repair", description: "Window fitting and repair", price: 199, duration: "45 min" },
      { id: "door-lock-repair", name: "Door Lock Repair", description: "Door lock inspection and repair", price: 199, duration: "30-45 min" },
      { id: "door-handle-repair", name: "Door Handle Repair", description: "Handle repair and replacement fitting", price: 149, duration: "30 min" },
      { id: "hinge-repair", name: "Door Hinge Repair", description: "Door hinge adjustment and repair", price: 149, duration: "30-45 min" },
      { id: "curtain-rod", name: "Curtain Rod Installation", description: "Curtain rod mounting and fitting", price: 199, duration: "30-45 min" },
      { id: "mosquito-net", name: "Mosquito Net Installation", description: "Window mosquito net fitting; material extra", price: 299, duration: "45-60 min" },
    ],
  },

  // 15. HOME MAINTENANCE — 6
  {
    id: "home-maintenance",
    name: "Home Maintenance",
    shortName: "Home Maintenance",
    image: "/home-services/carpentry.jpg",
    icon: Wrench,
    services: [
      { id: "picture-hanging", name: "Picture & Wall Frame Hanging", description: "Wall frame installation", price: 149, duration: "30 min" },
      { id: "tv-wall-mount", name: "TV Wall Mounting", description: "TV bracket mounting; bracket extra", price: 299, duration: "45-60 min" },
      { id: "drill-installation", name: "Wall Drilling Service", description: "Drilling for household fittings", price: 149, duration: "30 min" },
      { id: "curtain-installation", name: "Curtain Installation", description: "Curtain fitting and setup", price: 199, duration: "30-45 min" },
      { id: "mirror-installation", name: "Wall Mirror Installation", description: "Wall mirror mounting", price: 199, duration: "30-45 min" },
      { id: "house-inspection", name: "Basic Home Maintenance Inspection", description: "General household maintenance check", price: 299, duration: "60 min" },
    ],
  },

  // 16. LAUNDRY — 6
  {
    id: "laundry",
    name: "Laundry & Ironing",
    shortName: "Laundry",
    image: "/home-services/cleaning.jpg",
    icon: WashingMachine,
    services: [
      { id: "laundry-pickup", name: "Laundry Pickup Assistance", description: "Laundry collection coordination", price: 99, duration: "30 min" },
      { id: "ironing-service", name: "Clothes Ironing", description: "Ironing service; charged by agreed quantity", price: 149, duration: "45 min" },
      { id: "curtain-cleaning", name: "Curtain Cleaning", description: "Curtain cleaning; size and fabric affect price", price: 299, duration: "60-90 min" },
      { id: "mattress-cleaning", name: "Mattress Cleaning", description: "Mattress surface cleaning", price: 499, duration: "60-90 min" },
      { id: "sofa-cleaning", name: "Sofa Cleaning", description: "Sofa vacuuming and surface cleaning", price: 499, duration: "60-90 min" },
      { id: "carpet-cleaning", name: "Carpet Cleaning", description: "Carpet cleaning; size affects price", price: 399, duration: "60-90 min" },
    ],
  },
];



export const popularServices: PopularService[] = serviceCategories.map(
  (category) => ({
    id: category.id,
    title: category.name,
    image: category.image,
    icon: category.icon,
  })
);

export const getServiceCategory = (categoryId: string) =>
  serviceCategories.find((category) => category.id === categoryId);

export const getServiceById = (serviceId: string) => {
  for (const category of serviceCategories) {
    const service = category.services.find((item) => item.id === serviceId);

    if (service) {
      return { ...service, categoryId: category.id };
    }
  }

  return undefined;
};
