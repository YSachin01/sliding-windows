/**
 * Demo configuration for one local workshop.
 * Replace these placeholders before publishing the site for a real shop.
 * Testimonials and project photos are samples until `sample` is set to false.
 * The WhatsApp number is read everywhere from `whatsappNumber` (digits only,
 * country code included, or with spaces — they are stripped before use).
 */

export const business = {
  name: "Shree Aluminium Works",
  legalName: "Shree Aluminium Works",
  tagline: "Sliding windows, doors & glass fitting",
  city: "Your City",
  region: "Your Region",
  country: "India",
  shortDescription:
    "A neighbourhood shop for aluminium sliding windows, doors, UPVC and glass fitting. This is a sample site for a local Indian seller.",
  description:
    "Sample website for a local Indian aluminium and sliding-windows shop. Homes, shops and balconies. Measurement, fabrication and fitting.",
  phoneDisplay: "+91 98000 00000",
  phoneTel: "+919800000000",
  whatsappNumber: "919800000000",
  email: "shop@example.com",
  addressLines: ["Shop No. 18, Sample Market", "Your Locality, Your City — 000000"],
  mapQuery: "Sample Market, Your City",
  hours: ["Monday to Saturday, 9:30 AM – 7:30 PM", "Sunday: shop closed"],
  /** Set the live site URL after deploy so social and map metadata can use it. */
  siteUrl: "",
  /** Turn this off after real contact details replace the placeholders. */
  demoMode: true,
};

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/products", label: "Products" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
];

export const highlights = [
  {
    icon: "ruler",
    title: "Site pe measurement",
    text: "The shop visits the house or shop, checks width, height and the wall, then notes the size.",
  },
  {
    icon: "layers",
    title: "Frame workshop mein",
    text: "Aluminium or UPVC is cut to that size. Glass, channel, roller and lock are fixed before delivery.",
  },
  {
    icon: "shield",
    title: "Fitting at your place",
    text: "The team fits the window, runs the panels, and shows you how to lock it before leaving.",
  },
];

export const reasons = [
  {
    icon: "ruler",
    title: "Size is taken properly",
    text: "A wrong size wastes the section. Measurement at the opening comes before any cutting.",
  },
  {
    icon: "layers",
    title: "Daily use hardware",
    text: "Rollers, brush and lock are chosen for a bedroom, a shop shutter line, or a balcony door.",
  },
  {
    icon: "window",
    title: "Glass with the frame",
    text: "Clear, tinted or frosted glass is ordered with the sash, not as an afterthought.",
  },
  {
    icon: "spark",
    title: "Old windows bhi",
    text: "If an old slider drags or rattles, rollers, locks and brushes can be changed without a full new frame.",
  },
];

export const products = [
  {
    id: "sliding-windows",
    name: "Aluminium Sliding Windows",
    category: "Sliding systems",
    summary:
      "2-track and 3-track aluminium windows for bedrooms, halls and offices. Mesh can be added.",
    image: "/images/sliding-windows.jpg",
    alt: "Modern living space with wide aluminium-framed glass",
    featured: true,
  },
  {
    id: "sliding-doors",
    name: "Aluminium Sliding Doors",
    category: "Sliding systems",
    summary:
      "Heavy sliding doors for balcony, terrace and shopfront openings, made to the measured size.",
    image: "/images/sliding-doors.jpg",
    alt: "Bright interior opening onto a glazed sliding door",
    featured: true,
  },
  {
    id: "upvc-windows",
    name: "UPVC Windows",
    category: "Window systems",
    summary:
      "UPVC windows for rooms that need less noise and less painting than a metal frame.",
    image: "/images/upvc.jpg",
    alt: "White modern house exterior with large windows",
    featured: true,
  },
  {
    id: "glass-windows",
    name: "Glass Windows",
    category: "Glass",
    summary:
      "Clear, tinted or frosted glass for windows, partitions and shop display.",
    image: "/images/glass.jpg",
    alt: "Living room with tall glass windows and soft daylight",
  },
  {
    id: "casement-windows",
    name: "Aluminium Casement Windows",
    category: "Window systems",
    summary:
      "Openable side-hung windows where a sliding channel is not suitable. Good airflow when open.",
    image: "/images/casement.jpg",
    alt: "Sample architectural photo for aluminium casement windows",
  },
  {
    id: "balcony-doors",
    name: "Balcony Glass Doors",
    category: "Doors",
    summary:
      "Balcony glass doors to close the opening against dust and rain, with a clear view outside.",
    image: "/images/balcony.jpg",
    alt: "Luxury home exterior with glazed balcony openings",
  },
];

export const services = [
  {
    id: "manufacturing",
    icon: "factory",
    name: "Aluminium window manufacturing",
    summary:
      "Sections are cut, assembled, and checked against the measured opening before they leave the workshop.",
    points: [
      "Cut lists taken from site measurements",
      "Frames assembled and squared on the bench",
      "Hardware fitted before delivery",
    ],
    image: "/images/sliding-windows.jpg",
    alt: "Interior with a wide aluminium-framed glass wall",
  },
  {
    id: "sliding-installation",
    icon: "window",
    name: "Sliding window installation",
    summary:
      "Tracks are levelled, frames are fixed, and sashes are tested so the panels travel evenly.",
    points: [
      "Tracks checked for level and twist",
      "Fixings set into the real wall condition",
      "Panels run and adjusted before handover",
    ],
    image: "/images/sliding-doors.jpg",
    alt: "Glazed sliding opening in a bright room",
  },
  {
    id: "glass-installation",
    icon: "grid",
    name: "Glass installation",
    summary:
      "Glass is ordered to size and set with packing, beads, and seal so it sits square in the frame.",
    points: [
      "Glass specified with the frame, not after it",
      "Edges protected while the unit is carried",
      "Beads and seals finished on site",
    ],
    image: "/images/glass.jpg",
    alt: "Tall glass panes in a living room",
  },
  {
    id: "repair",
    icon: "wrench",
    name: "Window repair and maintenance",
    summary:
      "Rollers, locks, brushes, and handles can be serviced when an existing slider starts to drag or rattle.",
    points: [
      "Rollers and tracks cleaned or replaced",
      "Locks and handles checked",
      "Brushes refitted where the seal has worn",
    ],
    image: "/images/upvc.jpg",
    alt: "Neat exterior windows on a modern house",
  },
  {
    id: "custom",
    icon: "pen",
    name: "Custom window designs",
    summary:
      "Odd openings, corner sliders, and shopfront combinations are drawn from site measurements rather than a stock size.",
    points: [
      "Sketch agreed before fabrication",
      "Combinations of fixed and sliding panels",
      "Shopfronts, corners, and tall openings",
    ],
    image: "/images/balcony.jpg",
    alt: "Architectural home with custom glazed openings",
  },
];

export const projects = [
  {
    id: "p1",
    title: "Wide glazed front",
    caption:
      "Sample photograph of a house front with large glass panels. Replace it with your own installation.",
    image: "/images/project-1.jpg",
    alt: "Sample photo of a modern house with a wide glazed front",
    sample: true,
  },
  {
    id: "p2",
    title: "Evening glass doors",
    caption:
      "Sample photograph of a villa with full-height glass. Replace it with your own installation.",
    image: "/images/project-2.jpg",
    alt: "Sample photo of a modern villa with full-height glass doors",
    sample: true,
  },
  {
    id: "p3",
    title: "Street-facing windows",
    caption:
      "Sample photograph of a home exterior. Replace it with your own installation.",
    image: "/images/project-3.jpg",
    alt: "Sample photo of a residential exterior with windows",
    sample: true,
  },
  {
    id: "p4",
    title: "Living room opening",
    caption:
      "Sample photograph of an interior opening. Replace it with your own installation.",
    image: "/images/project-4.jpg",
    alt: "Sample photo of a living room with a large glazed opening",
    sample: true,
  },
  {
    id: "p5",
    title: "Interior glass wall",
    caption:
      "Sample photograph of an interior glass wall. Replace it with your own installation.",
    image: "/images/project-5.jpg",
    alt: "Sample photo of a contemporary interior glass wall",
    sample: true,
  },
  {
    id: "p6",
    title: "Tall glazed room",
    caption:
      "Sample photograph of a tall living space. Replace it with your own installation.",
    image: "/images/project-6.jpg",
    alt: "Sample photo of a tall room with glazing",
    sample: true,
  },
];

export const testimonials = [
  {
    id: "t1",
    quote: "A homeowner’s comment will appear here once you have permission to publish it.",
    name: "Customer name",
    detail: "Sample placeholder — not a real review",
    sample: true,
  },
  {
    id: "t2",
    quote: "A shopkeeper’s comment will appear here once you have permission to publish it.",
    name: "Customer name",
    detail: "Sample placeholder — not a real review",
    sample: true,
  },
  {
    id: "t3",
    quote: "A resident’s comment will appear here once you have permission to publish it.",
    name: "Customer name",
    detail: "Sample placeholder — not a real review",
    sample: true,
  },
];

export const aboutContent = {
  lede: "Ek local shop jo ghar, dukaan aur balcony ke liye aluminium window, sliding door aur glass lagati hai.",
  paragraphs: [
    "Shree Aluminium Works is a sample name for a neighbourhood fabrication shop. Replace it with the real shop name, owner and area.",
    "The usual job is simple: come and measure, make the frame in the workshop, fit the glass at the site, and leave the panel sliding smoothly.",
  ],
  experience:
    "This is a sample outline of the kind of work a workshop like this usually handles — not a claim about years in business or certifications. Replace it with the shop’s real background.",
  quality:
    "Quality, on a job like this, is visible in ordinary things: a track that is level, glass that is the size that was ordered, and a lock that meets the keep. Satisfaction is the customer being able to slide, close, and lock the panel without being shown twice.",
  teamNote:
    "These are sample roles for a fitting team, not named staff and not a claim about a particular crew. Replace them with your own people when you are ready.",
  pillars: [
    {
      title: "Experience and expertise",
      text: "Sliding windows, sliding doors, casement windows, UPVC, and balcony glass. The useful experience is knowing which of those belongs in a given opening.",
    },
    {
      title: "Quality and customer satisfaction",
      text: "The frame, the glass, and the hardware are agreed before cutting. At the end, the panels are operated with the customer in the room.",
    },
    {
      title: "Installation services",
      text: "Fixing, packing, sealing, and adjustment happen on site. An opening that is out of square is packed — it is not ignored.",
    },
  ],
  process: [
    { title: "Conversation", text: "The product, the room, and a rough size are enough to start. A site visit follows if the opening needs it." },
    { title: "Measurement", text: "Width, height, level, and the wall build-up are recorded before a cut list is made." },
    { title: "Fabrication", text: "The frame is assembled to those sizes and checked on the bench." },
    { title: "Fitting", text: "The unit is fixed, glazed if needed, adjusted, and handed over." },
  ],
  roles: [
    { icon: "ruler", title: "Measurement", text: "Reads the opening and notes what the wall will actually hold." },
    { icon: "factory", title: "Fabrication", text: "Cuts and assembles the aluminium or UPVC frame in the workshop." },
    { icon: "window", title: "Installation", text: "Sets the frame, glass, and hardware, then adjusts the travel of each panel." },
    { icon: "shield", title: "Aftercare", text: "Returns for rollers, locks, and brushes when an older slider needs attention." },
  ],
};

export const cta = {
  eyebrow: "Free quotation",
  title: "Size bataiye. Shop WhatsApp par rate batayegi.",
  text: "Product, rough size and area likh dijiye. Form WhatsApp kholkar message bhej deta hai. Koi detail server par save nahi hoti.",
};

export function pageMeta(page) {
  const { name, city } = business;
  const pages = {
    home: {
      title: `${name} | Aluminium Sliding Windows in ${city}`,
      description: `Demonstration website for a local aluminium workshop in ${city}. Sample layouts for sliding windows, sliding doors, UPVC windows, glass windows, casement windows, and balcony glass doors.`,
    },
    about: {
      title: `About | ${name}`,
      description: `Sample introduction to ${name}, a demonstration aluminium and sliding windows workshop serving ${city}. Replace this story with the shop’s own background.`,
    },
    products: {
      title: `Products | ${name}`,
      description: `Aluminium sliding windows, sliding doors, UPVC windows, glass windows, casement windows, and balcony glass doors. Enquire on WhatsApp for a quotation.`,
    },
    services: {
      title: `Services | ${name}`,
      description: `Aluminium window manufacturing, sliding window installation, glass installation, repair and maintenance, and custom window designs in ${city}.`,
    },
    projects: {
      title: `Projects | ${name}`,
      description: `Sample project gallery for an aluminium and glass workshop. Replace the photographs with completed installations from the shop.`,
    },
    contact: {
      title: `Contact | ${name}`,
      description: `Call, WhatsApp, or visit the sample shop address for ${name} in ${city}. Send a message and it opens in WhatsApp.`,
    },
    quote: {
      title: `Get a Free Quote | ${name}`,
      description: `Request a quotation for aluminium windows or doors in ${city}. The form sends your dimensions and requirements through WhatsApp.`,
    },
    notFound: {
      title: `Page not found | ${name}`,
      description: `This page is not part of the ${name} demonstration website.`,
    },
  };
  return pages[page];
}

export function mapsSearchUrl() {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.mapQuery)}`;
}

export function mapsEmbedUrl() {
  return `https://maps.google.com/maps?q=${encodeURIComponent(business.mapQuery)}&z=15&output=embed`;
}
