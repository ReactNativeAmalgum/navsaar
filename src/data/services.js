export const services = [
  {
    slug: "design-consultation",
    title: "Design Consultation",
    image: "/work/kitchen-7.webp",
    summary: "Talk through your space, your budget and what is possible before any work starts.",
    intro:
      "The first conversation decides most of what follows. We look at the space, how you use it and what you want to spend, then agree a direction you can see and question.",
    includes: [
      "A discussion of needs, habits and budget",
      "A review of the existing layout",
      "Colour, material and finish directions",
      "Advice on what to keep and what to change",
    ],
    project: "teak-and-oxblood-kitchen",
  },
  {
    slug: "residential-interiors",
    title: "Residential Interiors",
    image: "/work/home-living-1.webp",
    summary: "Living rooms, bedrooms, kitchens and bathrooms designed as one home.",
    intro:
      "Homes work best when the rooms are planned together. We design layout, storage, lighting and finishes for the whole home, or for the one room that needs it most.",
    includes: [
      "Living and dining rooms",
      "Bedrooms and wardrobes",
      "Modular kitchens",
      "Bathrooms and passages",
    ],
    project: "family-apartment",
  },
  {
    slug: "commercial-interiors",
    title: "Commercial Interiors",
    image: "/work/optics-1.webp",
    summary: "Shops, salons, cafés and offices that are easy to run and easy to remember.",
    intro:
      "A shop has to sell, a salon has to flow and a café has to turn tables. We plan the customer's path first, then the counters, displays, lighting and signage around it.",
    includes: [
      "Retail stores and display walls",
      "Salons",
      "Cafés and restaurants",
      "Offices, reception areas and signage",
    ],
    project: "optical-store",
  },
  {
    slug: "turnkey-solutions",
    title: "Turnkey Solutions",
    image: "/work/home-dining-1.webp",
    summary: "One team from the first drawing to the finished room.",
    intro:
      "You deal with one studio instead of chasing separate contractors. We draw it, quote it item by item, bring in the trades and hand the space over ready to use.",
    includes: [
      "Design and working drawings",
      "Item-by-item quotation",
      "Carpentry, glass, panelling and painting",
      "Site supervision and handover",
    ],
    project: "family-apartment",
  },
  {
    slug: "space-planning-3d-visualization",
    title: "Space Planning & 3D Visualization",
    image: "/work/cafe-4.webp",
    summary: "See the room before you pay for it to be built.",
    intro:
      "We model the space to scale and render it with real materials and light. You walk through it, change your mind on screen and approve a version that everyone on site can follow.",
    includes: [
      "2D furniture and layout plans",
      "3D models with real dimensions",
      "Rendered views and video walkthroughs",
      "Alternative colour schemes to compare",
    ],
    project: "corner-cafe",
  },
  {
    slug: "custom-furniture-decor",
    title: "Custom Furniture & Décor",
    image: "/work/home-bed-a-1.webp",
    summary: "Storage, counters and furniture drawn for the exact wall they stand on.",
    intro:
      "Ready-made furniture leaves gaps. We draw each piece to the inch, choose the veneer, laminate or stone with you, and give the carpenter a dimensioned drawing to build from.",
    includes: [
      "Wardrobes and TV units",
      "Display racks, counters and reception desks",
      "Wall panelling and staircases",
      "Lighting and décor selection",
    ],
    project: "optical-store",
  },
  {
    slug: "renovation-remodeling",
    title: "Renovation & Remodeling",
    image: "/work/home-kitchen-1.webp",
    summary: "New life for a home or shop that no longer fits.",
    intro:
      "Renovation starts with what is already there. We survey the site, decide what is worth keeping, and plan the work in an order that makes sense for people still living or trading there.",
    includes: [
      "Site survey and measurements",
      "Kitchen and bathroom upgrades",
      "Shop refits and new shopfronts",
      "New lighting, ceilings and finishes",
    ],
    project: "teak-and-oxblood-kitchen",
  },
  {
    slug: "sustainable-smart-design",
    title: "Sustainable & Smart Design",
    image: "/work/home-bed-b-1.webp",
    summary: "Daylight, efficient lighting and simple automation, planned in from the start.",
    intro:
      "The cheapest light is the window you already have. We plan around daylight and airflow, then add efficient lighting and the smart controls you will really use.",
    includes: [
      "Daylight and ventilation planning",
      "LED and layered lighting",
      "Smart switches and lighting control",
      "Durable materials that need less replacing",
    ],
    project: "family-apartment",
  },
  {
    slug: "project-management-execution",
    title: "Project Management & Execution",
    image: "/work/salon-1.webp",
    summary: "Drawings, trades and site work kept in step.",
    intro:
      "Good designs are lost on badly run sites. We coordinate the carpenter, electrician, painter and glass vendor, check the work against the drawings and keep you informed.",
    includes: [
      "Work schedule and sequencing",
      "Vendor and contractor coordination",
      "Site visits and quality checks",
      "Snag list and handover",
    ],
    project: "arched-salon",
  },
];

export const getService = (slug) => services.find((s) => s.slug === slug);
