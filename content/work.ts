export type Media = { src: string; alt: string; fit?: "cover" | "contain"; position?: string };

export type Project = {
  slug: string;
  client: string;
  location: "India" | "Dubai" | "Dubai & India";
  discipline: string;
  /** Only where the deck states one */
  year?: string;
  stat: { value: string; label: string };
  summary: string;
  /** Two short lines, written on the back of the postcard */
  note: [string, string];
  body: string[];
  handle?: string;
  /** Filled in from `media` below */
  cover?: Media;
  gallery?: Media[];
  tone: "forest" | "blush" | "sand" | "sage";
};

const base: Project[] = [
  {
    slug: "sailesh-singhania",
    client: "Sailesh Singhania",
    location: "India",
    discipline: "Brand launch · Social · PR",
    stat: { value: "63.4K", label: "followers" },
    summary:
      "A heritage handloom label from Hyderabad, launched on social media and dressed for the red carpet.",
    note: ["We coined", "#HeritageHandloom"],
    body: [
      "Sailesh Singhania, a heritage brand from Hyderabad, was launched on social media by us.",
      "We built the brand image, managed celebrity styling for Madhuri Dixit and Deepika Padukone, handled PR for Lakmé Fashion Week and looked after online reputation.",
      "Along the way we coined the hashtag #HeritageHandloom.",
    ],
    handle: "@sailesh_singhania",
    tone: "blush",
  },
  {
    slug: "imc-ladies-wing",
    client: "IMC Ladies' Wing",
    location: "India",
    discipline: "Live coverage · Social",
    year: "2025",
    stat: { value: "2,200+", label: "members" },
    summary:
      "Women Entrepreneurs' Exhibition 2025, covered live in Mumbai and Hyderabad across three platforms.",
    note: ["Mumbai & Hyderabad,", "every moment between"],
    body: [
      "The Ladies' Wing of the IMC Chamber of Commerce and Industry is a premier business and professional women's organisation with over 2,200 members. The Women Entrepreneurs' Exhibition is held every year.",
      "We covered both the Mumbai and Hyderabad 2025 editions and every event leading up to them: participant creatives, committee insights and live coverage on the ground across Instagram, X and LinkedIn.",
      "Our journey began at the 2025 WE Exhibition, themed on Raja Ravi Varma. Since then we have grown into one team, building on each event to make the next one stronger.",
    ],
    handle: "@imc_ladieswing",
    tone: "forest",
  },
  {
    slug: "sokka-design-studio",
    client: "Sokka Design Studio",
    location: "India",
    discipline: "Film · Creative direction",
    stat: { value: "32.6K", label: "followers" },
    summary:
      "Films about ancient structures, art and architecture that went viral, then the launch of SDS Tableware.",
    note: ["Old stones,", "new audiences"],
    body: [
      "SDS began with a vision to educate people about art, design and architecture. Through films exploring ancient structures, the videos went viral.",
      "We played a central role in launching SDS Tableware, including photoshoots and creative direction for Sokka Tableware.",
    ],
    handle: "@sokkadesignstudio",
    tone: "sage",
  },
  {
    slug: "atisuto",
    client: "Ātisuto",
    location: "Dubai & India",
    discipline: "Rebrand · Website · Content",
    stat: { value: "84.4K", label: "followers" },
    summary:
      "More than five years with a wedding and events company: rebrand, logo, website and the content in between.",
    note: ["Five years", "of happy endings"],
    body: [
      "Our journey with Ātisuto spans more than half a decade.",
      "It covers a rebrand, logo design, website design and regular content: clean aesthetics and aspirational wedding stories.",
    ],
    handle: "@atisuto_events",
    tone: "sand",
  },
  {
    slug: "sharrp-summit",
    client: "Sharrp Summit",
    location: "India",
    discipline: "Event identity · Art direction",
    stat: { value: "01", label: "inaugural edition" },
    summary:
      "A bold identity for the first invite-only summit of Sharrp Ventures, founded by Harsh Mariwala.",
    note: ["Built for new-age", "entrepreneurs"],
    body: [
      "For the inaugural Sharrp Summit, hosted by Sharrp Ventures, the family-run investment firm founded by Harsh Mariwala, we crafted a bold, contemporary visual identity for today's new-age entrepreneurs.",
      "We developed an edgy, consumer-focused colour palette and art-directed and styled the official team photoshoot. Every element was designed to reflect the spirit of the summit.",
    ],
    tone: "forest",
  },
  {
    slug: "harsh-mariwala",
    client: "Harsh Mariwala",
    location: "India",
    discipline: "Personal brand",
    stat: { value: "20.2K", label: "followers" },
    summary:
      "A personal brand that gathers a community of like-minded entrepreneurs across platforms.",
    note: ["A community,", "built organically"],
    body: [
      "Our goal is to build, organically, a community of like-minded entrepreneurs across platforms.",
    ],
    handle: "@hcmariwala",
    tone: "blush",
  },
  {
    slug: "space-alchemist",
    client: "Space Alchemist",
    location: "Dubai",
    discipline: "Naming · Identity · Website",
    stat: { value: "A–Z", label: "name to website" },
    summary:
      "A Dubai brand that declutters and transforms homes using Kaizen principles, named and built from scratch.",
    note: ["From a name", "to a website"],
    body: [
      "Space Alchemist is a Dubai brand that organises, declutters and transforms homes using principles inspired by Kaizen.",
      "We built the branding: the name, identity, visual design and social media creatives. The website is in progress.",
    ],
    tone: "sage",
  },
  {
    slug: "crafts-council-of-karnataka",
    client: "Crafts Council of Karnataka",
    location: "India",
    discipline: "Event · Digital strategy",
    stat: { value: "2,500+", label: "footfall" },
    summary:
      "Vastrabharana in Mumbai: indigenous craftspeople selling directly to the people who buy their work.",
    note: ["Straight from", "the makers"],
    body: [
      "We led social media marketing and digital strategy for Vastrabharana in Mumbai, an event that brought indigenous craftspeople from across India to sell their work directly to customers, with no middlemen.",
      "We also took part in the global #FashionRevolution project, which highlights the importance of craftspeople receiving credit for their work, towards a more sustainable, slower fashion industry.",
    ],
    handle: "@craftscouncilkarnataka",
    tone: "sand",
  },
  {
    slug: "sterhagen-carysil",
    client: "Sterhagen & Carysil",
    location: "India",
    discipline: "Live coverage · Creative direction",
    stat: { value: "3", label: "celebrity collaborations" },
    summary:
      "The launch of a diamond-encrusted faucet, with Sussanne Khan, Vaani Kapoor and Farah Khan.",
    note: ["Diamonds,", "on tap"],
    body: [
      "Live event coverage and social media creative direction for collaborations with Sussanne Khan, Vaani Kapoor and Farah Khan, for the launch of a diamond-encrusted faucet.",
    ],
    tone: "blush",
  },
];

const w = (slug: string, file: string) => `/images/work/${slug}/${file}.webp`;
const shot = "contain" as const;

/** Images taken from the Poste and Co master deck. Replace with original files when available. */
const media: Record<string, { cover: Media; gallery: Media[] }> = {
  "sailesh-singhania": {
    cover: { src: w("sailesh-singhania", "cover"), alt: "Press coverage of Sailesh Singhania handloom sarees" },
    gallery: [
      { src: w("sailesh-singhania", "1"), alt: "Sailesh Singhania Instagram grid of handloom sarees", fit: shot },
      { src: w("sailesh-singhania", "2"), alt: "Madhuri Dixit wearing Sailesh Singhania, on Instagram", fit: shot },
      { src: w("sailesh-singhania", "3"), alt: "Sailesh Singhania Instagram profile", fit: shot },
    ],
  },
  "imc-ladies-wing": {
    cover: { src: w("imc-ladies-wing", "cover"), alt: "Committee members at the Women Entrepreneurs' Exhibition 2025", position: "center 40%" },
    gallery: [
      { src: w("imc-ladies-wing", "1"), alt: "An exhibitor at the IMC Ladies' Wing exhibition" },
      { src: w("imc-ladies-wing", "2"), alt: "Women Entrepreneurs' Exhibition 2025 poster, themed on Raja Ravi Varma" },
      { src: w("imc-ladies-wing", "3"), alt: "IMC Ladies' Wing Instagram profile", fit: shot },
    ],
  },
  "sokka-design-studio": {
    cover: { src: w("sokka-design-studio", "cover"), alt: "Sokka tableware set for tea in a garden", position: "center 75%" },
    gallery: [
      { src: w("sokka-design-studio", "1"), alt: "Sokka tableware styled with gifts" },
      { src: w("sokka-design-studio", "2"), alt: "A Sokka plate with a rose and gold cutlery" },
      { src: w("sokka-design-studio", "3"), alt: "Sokka Design Studio website", fit: shot },
    ],
  },
  atisuto: {
    cover: { src: w("atisuto", "cover"), alt: "Ātisuto Instagram grid of wedding content", position: "center 30%" },
    gallery: [{ src: w("atisuto", "1"), alt: "Ātisuto Instagram profile", fit: shot }],
  },
  "sharrp-summit": {
    cover: { src: w("sharrp-summit", "cover"), alt: "Harsh Mariwala at the Sharrp Summit backdrop", position: "center 30%" },
    gallery: [
      { src: w("sharrp-summit", "1"), alt: "Sharrp Summit panel discussion poster", fit: shot },
      { src: w("sharrp-summit", "2"), alt: "Sharrp Ventures team photoshoot on the website", fit: shot },
      { src: w("sharrp-summit", "3"), alt: "Sharrp Summit identity banner" },
    ],
  },
  "harsh-mariwala": {
    cover: { src: w("harsh-mariwala", "cover"), alt: "Economic Times feature shared on Harsh Mariwala's Instagram", fit: shot },
    gallery: [{ src: w("harsh-mariwala", "1"), alt: "Harsh Mariwala Instagram profile", fit: shot }],
  },
  "space-alchemist": {
    cover: { src: w("space-alchemist", "cover"), alt: "Space Alchemist website design", fit: shot },
    gallery: [
      { src: w("space-alchemist", "1"), alt: "Space Alchemist logo", fit: shot },
      { src: w("space-alchemist", "2"), alt: "Space Alchemist brand story post" },
      { src: w("space-alchemist", "3"), alt: "Space Alchemist 'what we do' post" },
    ],
  },
  "crafts-council-of-karnataka": {
    cover: { src: w("crafts-council-of-karnataka", "cover"), alt: "Textiles and posters from Vastrabharana" },
    gallery: [{ src: w("crafts-council-of-karnataka", "1"), alt: "Artisans holding an 'I made your clothes' sign" }],
  },
  "sterhagen-carysil": {
    cover: { src: w("sterhagen-carysil", "cover"), alt: "Vaani Kapoor at the Carysil launch" },
    gallery: [
      { src: w("sterhagen-carysil", "1"), alt: "Sussanne Khan for Sterhagen campaign images" },
      { src: w("sterhagen-carysil", "2"), alt: "Guests at the Carysil launch event" },
      { src: w("sterhagen-carysil", "3"), alt: "Unveiling of the Aayat faucet", fit: shot },
    ],
  },
};

export const projects: Project[] = base.map((p) => ({ ...p, ...media[p.slug] }));

export const moreWork: { client: string; work: string; image?: string }[] = [
  { client: "Pegara", work: "Full rebrand", image: "/images/more/pegara.webp" },
  { client: "Formscape Global", work: "Logo and website" },
  { client: "JSF Industries", work: "Logo and website" },
  { client: "KIAP", work: "Brand video" },
  { client: "Vartika Sethi", work: "Personal brand" },
  { client: "Rudra Spiritual Pursuits", work: "Retreats and lookbooks", image: "/images/more/rudra.webp" },
  { client: "Aura", work: "Concept, branding, packaging", image: "/images/more/aura.webp" },
  { client: "Honar Group & The Johri", work: "Social media" },
  { client: "Childreach", work: "Catalogue design, pro bono" },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
