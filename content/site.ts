export const contact = {
  phone: "+91 98337 16611",
  phoneHref: "tel:+919833716611",
  // TODO: confirm this is the studio's WhatsApp number
  whatsappHref: "https://wa.me/919833716611?text=" + encodeURIComponent("Hello Poste and Co, I would like to talk about a project."),
  email: "riddhika@posteandco.com",
  address: ["267, Pushpanjali,", "Khar (W), Mumbai, India"],
  // TODO: confirm the studio's real social handles (the deck's Socials page links to a different account)
  socials: [
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
  ],
};

export const services = [
  {
    title: "Brand strategy",
    image: "/images/services/brand-strategy.webp",
    /** width / height of the image, so the hover preview shows it whole */
    aspect: 0.954,
    line: "We study your brand before we design, then set out where it should go.",
  },
  {
    title: "Identity & design",
    image: "/images/services/identity.webp",
    aspect: 0.703,
    line: "We name, design and dress brands from the first sketch to the final package.",
  },
  {
    title: "Social media",
    image: "/images/services/social.webp",
    aspect: 0.814,
    line: "Content that sounds like the brand and gives people a reason to follow.",
  },
  {
    title: "Content & film",
    image: "/images/services/film.webp",
    aspect: 0.562,
    line: "Brand films, founder videos and reels edited to hold attention.",
  },
  {
    title: "Websites",
    image: "/images/services/websites.webp",
    aspect: 0.979,
    line: "Brand-led websites that are clear, fast and simple for the client to run.",
    more: { text: "Brand led websites, built in about a month once your content is ready.", href: "/work/jsf-industries" },
  },
  {
    title: "Experiences",
    image: "/images/services/experiences.webp",
    aspect: 0.75,
    line: "We capture the energy of an event before it begins and while it happens.",
  },
];

export const approach = [
  "We shape aspirational brand identities as well as running social channels.",
  "We specialise in brand-led storytelling, written for each brand.",
  "Creative direction is boutique and customised to each client.",
  "We have taken niche labels toward cult status and wider cultural relevance.",
];

export const edge = [
  { title: "We study your brand before we design", n: "I" },
  { title: "Drawn by hand, then built digitally", n: "II" },
  { title: "Made for one client, never copied", n: "III" },
  { title: "Marketing plus social, tied to sales", n: "IV" },
];

export const designThinking = [
  { step: "Observe", line: "Watch how customers behave." },
  { step: "Listen", line: "Hear what customers say they need." },
  { step: "Map", line: "Map each point where customers meet the brand." },
  { step: "Define", line: "Agree on the problem to solve." },
  { step: "Imagine", line: "Sketch out possible answers." },
  { step: "Test", line: "Try the strongest ideas with real customers." },
  { step: "Roadmap", line: "Turn what works into a marketing plan." },
];

/** Step names are from the deck; the one-line descriptions were written for the site (review before launch). */
export const process = [
  { n: "01", step: "Listen", line: "We start with conversations: you, your team and your customers." },
  { n: "02", step: "Frame", line: "What we hear becomes a clear brief and a creative direction." },
  { n: "03", step: "Make", line: "Ideas are drawn by hand, then built digitally." },
  { n: "04", step: "Refine", line: "We review the work together and polish it until it is right." },
  { n: "05", step: "Deliver", line: "The work goes out into the world, set up for you to run." },
];
