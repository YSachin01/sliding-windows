/**
 * Demo configuration for one local workshop.
 * Replace these placeholders before publishing the site for a real shop.
 * Testimonials and project photos are samples until `sample` is set to false.
 * The WhatsApp number is read everywhere from `whatsappNumber` (digits only,
 * country code included, or with spaces — they are stripped before use).
 */

export const business = {
  name: "Hari Aluminum Work Shop",
  legalName: "Hari Aluminum Work Shop",
  owner: "Rahul Vishwakarma",
  people: ["Rahul Vishwakarma", "Hariprakas Vishwakarma"],
  blessing: "|| जय श्री श्याम ||",
  tagline: "All types windows, Domal & glazing",
  city: "Virar East",
  region: "Maharashtra",
  country: "India",
  shortDescription:
    "All types windows, Domal, glass partition and glazing etc done here. Shop No. 5, Aashiyan Apt., 120ft Road, Morgoan, Virar East.",
  description:
    "Hari Aluminum Work Shop, Shop No. 5, Aashiyan Apt., 120ft Road, Morgoan, Virar East. All types windows, Domal, glass partition and glazing. Call or WhatsApp +91 77094 18237.",
  phoneDisplay: "+91 77094 18237",
  phoneTel: "+917709418237",
  whatsappNumber: "917709418237",
  email: "",
  streetAddress: "Shop No. 5, Aashiyan Apt., 120ft Road, Morgoan",
  addressLines: ["Shop No. 5, Aashiyan Apt.", "120ft Road, Morgoan", "Virar East, Maharashtra"],
  mapQuery: "Shop No. 5, Aashiyan Apt, 120ft Road, Morgoan, Virar East, Maharashtra",
  hours: ["Call or WhatsApp +91 77094 18237 to confirm shop timing."],
  /** Set the live site URL after deploy so social and map metadata can use it. */
  siteUrl: "",
  /** Photos and reviews stay marked as samples. Contact details are the shop's own. */
  demoMode: false,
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
    alt: "White aluminium sliding window with mosquito mesh in an Indian flat",
    featured: true,
  },
  {
    id: "domal",
    name: "Domal Windows",
    category: "Domal",
    summary:
      "Domal section windows and doors for homes, shops and wider openings, cut to the size measured on site.",
    image: "/images/project-1.jpg",
    alt: "Aluminium sliding window with mesh, the kind of section used for Domal work",
    featured: true,
  },
  {
    id: "glass-partition",
    name: "Glass Partition",
    category: "Glass",
    summary: "Aluminium and glass partitions for offices, shops and halls.",
    image: "/images/project-5.jpg",
    alt: "Aluminium and glass partition in a hall",
    featured: true,
  },
  {
    id: "sliding-doors",
    name: "Aluminium Sliding Doors",
    category: "Sliding systems",
    summary:
      "Heavy sliding doors for balcony, terrace and shopfront openings, made to the measured size.",
    image: "/images/sliding-doors.jpg",
    alt: "Aluminium sliding doors opening onto an Indian apartment balcony",
    featured: false,
  },
  {
    id: "upvc-windows",
    name: "UPVC Windows",
    category: "Window systems",
    summary:
      "UPVC windows for rooms that need less noise and less painting than a metal frame.",
    image: "/images/upvc.jpg",
    alt: "White UPVC window fitted on an Indian house wall",
    featured: false,
  },
  {
    id: "glass-windows",
    name: "Glass Windows",
    category: "Glass",
    summary:
      "Clear, tinted or frosted glass, plus glazing for windows, partitions and shopfronts.",
    image: "/images/glass.jpg",
    alt: "Fixed clear glass window looking out at Indian apartment blocks",
  },
  {
    id: "casement-windows",
    name: "Aluminium Casement Windows",
    category: "Window systems",
    summary:
      "Openable side-hung windows where a sliding channel is not suitable. Good airflow when open.",
    image: "/images/casement.jpg",
    alt: "Open aluminium casement window with hinges and mosquito mesh",
  },
  {
    id: "balcony-doors",
    name: "Balcony Glass Doors",
    category: "Doors",
    summary:
      "Balcony glass doors to close the opening against dust and rain, with a clear view outside.",
    image: "/images/balcony.jpg",
    alt: "Balcony glass sliding doors on an Indian apartment",
  },
];

export const services = [
  {
    id: "manufacturing",
    icon: "factory",
    name: "All types of windows, including Domal",
    summary:
      "Sliding, casement, UPVC and Domal sections are cut to the opening measured at the house or shop.",
    points: [
      "All window types, made to the measured size",
      "Domal sections for heavier windows and doors",
      "Hardware fitted before delivery",
    ],
    image: "/images/sliding-windows.jpg",
    alt: "White aluminium sliding window with mosquito mesh",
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
    alt: "Aluminium sliding doors on an Indian apartment balcony",
  },
  {
    id: "glass-installation",
    icon: "grid",
    name: "Glass partition and glazing",
    summary:
      "Glass partitions and glazing for homes, offices and shops. Glass is cut to size and set in the frame.",
    points: [
      "Partitions for offices, shops and halls",
      "Glazing for windows, doors and shopfronts",
      "Beads and seals finished on site",
    ],
    image: "/images/glass.jpg",
    alt: "Fixed clear glass window facing Indian apartment blocks",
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
    alt: "White UPVC window on an Indian house wall",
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
    alt: "Balcony glass doors on an Indian apartment",
  },
];

export const projects = [
  {
    id: "p1",
    title: "3-track sliding window",
    caption:
      "Sample photo of a 3-track aluminium sliding window in an Indian flat. Replace it with your own fitting.",
    image: "/images/project-1.jpg",
    alt: "Sample photo of a 3-track aluminium sliding window with mesh",
    sample: true,
  },
  {
    id: "p2",
    title: "Shopfront sliding door",
    caption:
      "Sample photo of an aluminium and glass sliding door on an Indian shop. Replace it with your own fitting.",
    image: "/images/project-2.jpg",
    alt: "Sample photo of a brown aluminium sliding door on an Indian shopfront",
    sample: true,
  },
  {
    id: "p3",
    title: "UPVC windows on a flat",
    caption:
      "Sample photo of white UPVC windows on an Indian apartment. Replace it with your own fitting.",
    image: "/images/project-3.jpg",
    alt: "Sample photo of white UPVC windows on an Indian apartment wall",
    sample: true,
  },
  {
    id: "p4",
    title: "Casement window with grill",
    caption:
      "Sample photo of an open aluminium casement window with a safety grill. Replace it with your own fitting.",
    image: "/images/project-4.jpg",
    alt: "Sample photo of an open aluminium casement window with a metal grill",
    sample: true,
  },
  {
    id: "p5",
    title: "Hall glass partition",
    caption:
      "Sample photo of a glass partition in an Indian hall. Replace it with your own fitting.",
    image: "/images/project-5.jpg",
    alt: "Sample photo of an aluminium and glass partition in an Indian hall",
    sample: true,
  },
  {
    id: "p6",
    title: "Balcony glass doors",
    caption:
      "Sample photo of balcony glass doors on an Indian apartment. Replace it with your own fitting.",
    image: "/images/project-6.jpg",
    alt: "Sample photo of white balcony glass doors on an Indian apartment",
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
  lede: "Virar East ki shop jo ghar aur dukaan ke liye har type ki window, Domal, glass partition aur glazing karti hai.",
  paragraphs: [
    "Hari Aluminum Work Shop, Shop No. 5, Aashiyan Apt., 120ft Road, Morgoan, Virar East par hai. Rahul Vishwakarma aur Hariprakas Vishwakarma se +91 77094 18237 par baat kijiye.",
    "Kaam mein sliding windows, casement windows, UPVC, Domal sections, balcony doors, glass partition aur glazing shamil hai. Pehle opening measure hoti hai, phir frame workshop mein banta hai, aur glass site par fit hota hai.",
  ],
  experience:
    "The shop takes up windows of all types, Domal work, glass partitions and glazing around Virar East. No years-in-business or certificate claim is added here.",
  quality:
    "A job is right when the track is level, the glass is the size that was ordered, and the panel slides, closes and locks.",
  teamNote:
    "Rahul Vishwakarma and Hariprakas Vishwakarma handle measurement, fabrication and fitting. Call +91 77094 18237.",
  pillars: [
    {
      title: "All types of windows",
      text: "Sliding windows, casement windows, UPVC and balcony doors. The section is chosen for the opening, not from a stock size alone.",
    },
    {
      title: "Domal",
      text: "Domal sections for heavier windows and doors, including wider shop and house openings.",
    },
    {
      title: "Glass partition and glazing",
      text: "Glass partitions for offices, shops and halls, and glazing for windows, doors and shopfronts.",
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
    { icon: "shield", title: "Aftercare", text: "Call +91 77094 18237 when an older slider needs rollers, locks or brushes." },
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
      title: `${name} | Windows, Domal & Glazing in ${city}`,
      description: `${name} in Morgoan, ${city}. All types windows, Domal, glass partition and glazing. Call +91 77094 18237.`,
    },
    about: {
      title: `About | ${name}`,
      description: `${name} is a window and glazing shop in Morgoan, ${city}. Rahul Vishwakarma and Hariprakas Vishwakarma handle windows, Domal, glass partitions and glazing.`,
    },
    products: {
      title: `Products | ${name}`,
      description: `Windows, Domal, sliding doors, UPVC, glass partitions, glazing, casement windows and balcony glass doors from ${name} in ${city}.`,
    },
    services: {
      title: `Services | ${name}`,
      description: `Window fabrication, Domal, sliding installation, glass partition, glazing, repair and custom work from ${name} in ${city}.`,
    },
    projects: {
      title: `Projects | ${name}`,
      description: `Sample fitting photos on the ${name} site. Replace them with the shop’s own window, Domal and glazing jobs.`,
    },
    contact: {
      title: `Contact | ${name}`,
      description: `Call or WhatsApp +91 77094 18237 at ${name}, Shop No. 5, Aashiyan Apt., 120ft Road, Morgoan, ${city}. Rahul Vishwakarma and Hariprakas Vishwakarma.`,
    },
    quote: {
      title: `Get a Free Quote | ${name}`,
      description: `Ask ${name} in ${city} for a quotation on windows, Domal, glass partition or glazing. The form opens WhatsApp.`,
    },
    notFound: {
      title: `Page not found | ${name}`,
      description: `This page is not on the ${name} website.`,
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
