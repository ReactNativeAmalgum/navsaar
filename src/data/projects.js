// Client names are left out on purpose until each client agrees to be named.
const shots = (prefix, alts) =>
  alts.map((alt, i) => ({ src: `/work/${prefix}-${i + 1}.webp`, alt }));

export const projects = [
  {
    slug: "teak-and-oxblood-kitchen",
    title: "Teak and oxblood kitchen",
    type: "Residential",
    scope: "Modular kitchen",
    summary:
      "Warm wood above, deep red below, and a patterned splashback lit from under the cabinets.",
    body: [
      "Two strong colours carry this kitchen: wood-grain overhead units and oxblood drawers with curved brass pulls. A speckled counter sits between them and keeps the contrast calm.",
      "Smoked glass cabinets show the good crockery and hide the rest. A tall unit stacks the ovens at a comfortable height, and a strip light under every shelf lights the counter where the work happens.",
    ],
    images: shots("kitchen", [
      "Kitchen counter with hob, patterned splashback and wood overhead cabinets",
      "Kitchen seen from the sink end, with oxblood drawers",
      "Under-cabinet lighting over a speckled counter and brass tap",
      "Smoked glass crockery cabinets over an oxblood shelf",
      "Tall unit with stacked ovens beside the counter",
      "Counter, glass cabinets and tall oven unit",
      "Lit shelf with blender and fruit bowl",
      "Hob with pots, wooden boards and planters",
    ]),
  },
  {
    slug: "optical-store",
    title: "Optical store",
    type: "Commercial",
    scope: "Retail interior",
    summary:
      "A long, narrow eyewear shop planned as one clear walk between two lit display walls.",
    body: [
      "The shop is deep and narrow, so the displays run the full length on both sides and a slim table sits in the middle. Customers can see every frame without turning back.",
      "The ceiling panel and cabinets repeat one red from the entrance to the back wall. An earlier scheme in teal and brass is shown last for comparison.",
    ],
    images: shots("optics", [
      "Optical store interior with lit display walls on both sides",
      "Reception desk against a red panelled wall",
      "View down the store from the entrance beside the stairs",
      "Frame displays with open drawers and a central table",
      "Store seen from the desk, with a floating staircase",
      "Earlier scheme in teal and brass, front view",
      "Earlier scheme in teal and brass, display wall",
    ]),
  },
  {
    slug: "arched-salon",
    title: "Arched salon",
    type: "Commercial",
    scope: "Salon interior",
    summary:
      "Tall arched mirrors, bottle green chairs and enough light to judge a hair colour properly.",
    body: [
      "Each styling station gets its own arched mirror with a light around the edge, so faces are lit evenly from both sides. Product shelves fill the gaps between the arches.",
      "Bottle green runs through the chairs, frames and storage against a pale plaster wall. The first scheme, in terracotta, is included for comparison.",
    ],
    images: shots("salon", [
      "Salon with arched mirrors, green chairs and product shelves",
      "View through the salon to the glass shopfront",
      "Salon washroom with scalloped white tiles",
      "Two styling stations beside a green sofa",
      "First scheme with terracotta chairs",
    ]),
  },
  {
    slug: "corner-cafe",
    title: "Two-storey café",
    type: "Commercial",
    scope: "Café interior and front",
    summary:
      "Terracotta walls, a long velvet bench and an open timber stair behind a glass front.",
    body: [
      "Two small floors had to feel like one place. A fully glazed front shows both levels from the street, and the open timber stair draws people up.",
      "A long bench on one wall seats more people than loose chairs would. Bar stools along the other wall suit anyone who has come in alone.",
    ],
    compare: { before: "/work/cafe-5.webp", after: "/work/cafe-4.webp" },
    images: shots("cafe", [
      "Glazed two-storey café front at dusk",
      "Café interior with velvet bench and patterned screen",
      "Bar counter with stools against a terracotta wall",
      "Upper floor of the café with bench seating and pendant lights",
    ]),
  },
  {
    slug: "family-apartment",
    title: "Family apartment",
    type: "Residential",
    scope: "Full home interior",
    summary:
      "A complete home: living, dining, kitchen, bedrooms and bathrooms, each with its own character.",
    body: [
      "The shared rooms stay pale and quiet, with fluted panels, marble and a repeated note of deep red in the chairs. That gives every bedroom the freedom to be different.",
      "One bedroom is built around a bookmatched stone wall and green wardrobes, another around soft beige and a tan headboard. Wardrobes are built in, so the floor stays clear.",
    ],
    images: [
      ...shots("home-living", [
        "Dining table under a crystal light with a sculpted mirror wall",
        "Living room opening on to the dining area",
        "Living room with red armchairs and a mirrored bar unit",
      ]),
      ...shots("home-dining", [
        "Dining room with dark stone table and petal pendant lights",
        "Dining room with arched wall panels",
        "Living room with cream sofa and framed art",
      ]),
      ...shots("home-bed-a", [
        "Bedroom with stone feature wall and green glass wardrobes",
        "Bedroom with brass screens and a long desk",
      ]),
      ...shots("home-bed-b", [
        "Beige bedroom with tan upholstered headboard",
        "Dressing table and full-height wardrobes",
      ]),
      ...shots("home-bed-c", ["Bedroom with dark green bed and stone wall"]),
      ...shots("home-bath", [
        "Bathroom with blue tiles and a lit mirror",
        "Bathroom with a carved stone basin",
      ]),
      ...shots("home-kitchen", ["Kitchen with stone counter and lit glass cabinet"]),
    ],
  },
];

export const walkthroughs = [
  {
    src: "/videos/green-bedroom.webm",
    poster: "/work/video-green.webp",
    title: "Green master bedroom",
  },
  {
    src: "/videos/floral-bedroom.webm",
    poster: "/work/video-floral.webp",
    title: "Bedroom with botanical wall",
  },
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);
