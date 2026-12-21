import sizes from "./media-sizes.json";

export type Media = {
  src: string;
  alt: string;
  fit?: "cover" | "contain";
  position?: string;
  /** MP4 to play in place of the image. `src` is then the poster frame. */
  video?: string;
  /** Play once and hold the last frame, instead of looping. */
  once?: boolean;
  /** Show the browser's video controls (for reels with sound). */
  controls?: boolean;
  /** Background behind a `contain` image or a transparent logo. */
  bg?: string;
};

/** Pixel size of a processed image, from content/media-sizes.json. */
export const sizeOf = (src: string): [number, number] =>
  ((sizes as Record<string, number[]>)[src] as [number, number] | undefined) ?? [1600, 1200];

export type Paragraph = {
  text: string;
  media?: Media[];
  /** "before-after": first item is the before, the rest sit under "After". */
  layout?: "stack" | "before-after";
};

export type GalleryGroup = {
  title?: string;
  /** grid: mixed-size masonry · strip: a row that scrolls sideways · before-after: old and new logo */
  layout?: "grid" | "strip" | "before-after";
  items: Media[];
};

/** The case study template from the December 2026 designer brief. */
export type Story = {
  /** H1, when it differs from the client name on the postcard */
  h1?: string;
  title: string;
  /** "2026 · Logo and website · JSF Industries, Goa" */
  meta: string;
  subtitle: string;
  paragraphs: Paragraph[];
  stats: { value: string; label: string }[];
  gallery: GalleryGroup[];
  ps: string;
  cta: { line: string; button: string };
  link?: { href: string; label: string };
  seo: { title: string; description: string };
  /** Page colours and type. Default is the Poste and Co palette. */
  theme?: "rudra";
};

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
  cover?: Media;
  /** Postcard image when it should differ from the cover */
  card?: Media;
  gallery?: Media[];
  story?: Story;
  tone: "forest" | "blush" | "sand" | "sage";
};

const w = (slug: string, file: string) => `/images/work/${slug}/${file}.webp`;
const shot = "contain" as const;
const CREAM = "#f3eee6";

/* ------------------------------------------------------------------ */
/* New case studies (designer brief, 20 December 2026)                 */
/* ------------------------------------------------------------------ */

const J = (f: string) => w("jsf-industries", f);
const jsf: Project = {
  slug: "jsf-industries",
  client: "JSF Industries",
  location: "India",
  discipline: "Logo · Website",
  year: "2026",
  stat: { value: "1 month", label: "content to live site" },
  summary: "A new logo and website for a Goa maker trusted by Isprava and Vianaar.",
  note: ["Thirty seven years of doors,", "no front door online"],
  body: [],
  cover: { src: J("jsf-industries-website-home"), alt: "JSF Industries website home page designed by Poste and Co" },
  tone: "forest",
  story: {
    title: "Thirty seven years of doors, and no front door online",
    meta: "2026 · Logo and website · JSF Industries, Goa",
    subtitle: "A logo and website for a Goa door and window maker, trusted since 1989.",
    paragraphs: [
      {
        text: "JSF Industries has made the doors and windows of some of Goa's most beautiful villas since 1989, for names like Isprava and Vianaar. In 2025 it was named Door Manufacturing Company of the Year at the Business Goa Awards. Yet an architect in Mumbai searching for it would have found almost nothing.",
        media: [{ src: J("jsf-industries-villa-doors"), alt: "Villa doors and windows made by JSF Industries in Goa" }],
      },
      {
        text: "We began with the mark. One brass line draws a Goan arch around the F, the name sits in a deep jewel green, and the palette was chosen with a Vastu consultant. Then we wrote the website for the people who actually hire JSF: architects, designers and developers, with twenty four villa projects to walk through and the Tuem factory shown as the reason the work arrives on time.",
        media: [{ src: J("jsf-industries-logo-goan-arch"), alt: "JSF Industries logo, a brass Goan arch framing the letter F", fit: shot, bg: CREAM }],
      },
      {
        text: "The content reached us on 30 October 2026. The site went live at jsfgroup.co.in on 1 December.",
        media: [{ src: J("jsf-industries-website-mobile"), alt: "JSF Industries website on mobile" }],
      },
    ],
    stats: [
      { value: "1 month", label: "from content to live site" },
      { value: "24", label: "villa projects on the site" },
      { value: "Since 1989", label: "doors, windows and joinery" },
    ],
    gallery: [
      {
        items: [
          { src: J("jsf-industries-logo-colourways"), alt: "JSF Industries logo in four colourways" },
          { src: J("jsf-industries-projects-page"), alt: "JSF Industries villa projects page" },
        ],
      },
    ],
    ps: "When your work is better than your website, the website is the problem.",
    cta: { line: "Is your work better than your website? We build brand led sites in about a month.", button: "Start your website" },
    link: { href: "https://www.jsfgroup.co.in/", label: "jsfgroup.co.in" },
    seo: {
      title: "JSF Industries logo and website design, Goa | Poste and Co",
      description:
        "How Poste and Co gave a Goa door and window maker, trusted since 1989, a new logo and a website that went live a month after the content arrived.",
    },
  },
};

const R = (f: string) => w("rudra-spiritual-pursuits", f);
const RUDRA_ALT = {
  bouquet: "Crystal Bouquets by Rudra Spiritual Pursuits",
  journey: "Rudra Spiritual Pursuits pilgrims at Mount Kailash and in Kathmandu",
  event: "Rudra Spiritual Pursuits workshops, retreats and community events",
  stage: "Event stages styled by Poste and Co for Rudra Spiritual Pursuits",
  products: "Rudra Spiritual Pursuits products",
};
const rudra: Project = {
  slug: "rudra-spiritual-pursuits",
  client: "Rudra Spiritual Pursuits and ĀURA",
  location: "India",
  discipline: "Branding · Product · Website · Social",
  year: "2018",
  stat: { value: "2018", label: "where our work together began" },
  summary: "Brochures, retreats, photography and a ritual mist, made to reach people rather than sell to them.",
  note: ["Helping a quiet practice", "reach further"],
  body: [],
  cover: { src: R("aura-ritual-mist-bottle"), alt: "ĀURA charged ritual mist, Baidyanath pilgrim edition, by Rudra Spiritual Pursuits" },
  tone: "sage",
  story: {
    theme: "rudra",
    h1: "Rudra Spiritual Pursuits",
    title: "Helping a quiet practice reach further",
    meta: "2018 to 2026 · Brand, brochures, photography, social media and product · Rudra Spiritual Pursuits",
    subtitle: "Brand, brochures, photography, social media and product for a wellness and spiritual house.",
    paragraphs: [
      {
        text: "Rudra Spiritual Pursuits is Jagriti Kajaria's world of meditation and healing courses, retreats from Rishikesh and Nepal to Sikkim and Bhutan, and pilgrimages to Kailash and Char Dham. It was never built to sell. It exists to reach people and help them change their lives from the inside out, and everything we make for Rudra begins there.",
        media: [{ src: R("rudra-living-liberation-retreat-logo"), alt: "Living Liberation retreat logo designed by Poste and Co", fit: shot, bg: "#0c223f" }],
      },
      {
        text: "We have walked beside Rudra since 2018, through the brochures that carry each retreat and pilgrimage, retreat identities like Living Liberation, the notebooks and certificates participants take home, the photographs of workshops and journeys, and the Instagram page that keeps the community close between them. In 2026 Rudra grew into a new identity, with a new logo and brand guidelines, and we carry it through every piece.",
        media: [
          { src: R("rudra-crystal-bouquet-jagriti"), alt: "Jagriti Kajaria with a handmade Crystal Bouquet" },
          { src: R("rudra-crystal-bouquet-real"), alt: "Jagriti Kajaria with a handmade Crystal Bouquet" },
        ],
      },
      {
        text: "ĀURA came from the same place. We shaped a crystal infused ritual mist from nothing and gave it a name, a bottle, packaging and photographs, so that a moment of the practice could stay with someone at home, and the handmade Crystal Bouquets now sit beside it in the same collection.",
      },
    ],
    stats: [
      { value: "Since 2018", label: "brochures, retreats and social media" },
      { value: "From scratch", label: "ĀURA's product, brand and packaging" },
      { value: "Kailash to Char Dham", label: "the journeys our brochures carry" },
    ],
    gallery: [
      {
        title: "The 2026 identity",
        layout: "before-after",
        items: [
          { src: R("rudra-old-logo"), alt: "Rudra Spiritual Pursuits old logo", fit: shot, bg: "#ffffff" },
          { src: R("rudra-logo-2026"), alt: "Rudra Spiritual Pursuits 2026 logo, wordmark and R mark", fit: "cover" },
        ],
      },
      {
        title: "Crystal Bouquets",
        items: [1, 2, 3, 4, 5, 6].map((n) => ({ src: R(`rudra-crystal-bouquet-${n}`), alt: RUDRA_ALT.bouquet })),
      },
      {
        title: "Journeys",
        layout: "strip",
        items: ["kailash-peak", "kailash-group", "prayer-flags", "pilgrims-under-flags", "arms-open", "swayambhunath"].map((n) => ({
          src: R(`rudra-journey-${n}`),
          alt: RUDRA_ALT.journey,
        })),
      },
      {
        title: "Workshops, retreats and community",
        layout: "strip",
        items: ["rishikesh", "sarangkot", "social-contribution", "healing-workshop", "meditation", "children", "rain-jackets", "evening-gathering"].map(
          (n) => ({ src: R(`rudra-event-${n}`), alt: RUDRA_ALT.event }),
        ),
      },
      {
        title: "Brochures, stages and products",
        items: [
          { src: R("rudra-brochure-mockup-1"), alt: "Rudra Spiritual Pursuits brochure designed by Poste and Co, shown as printed pages" },
          { src: R("rudra-event-stage-mahashivratri"), alt: RUDRA_ALT.stage },
          { src: R("rudra-living-liberation-notebook"), alt: "Living Liberation retreat notebook cover designed by Poste and Co" },
          { src: R("rudra-products-journal"), alt: RUDRA_ALT.products },
          { src: R("rudra-event-stage-om"), alt: RUDRA_ALT.stage },
          { src: R("rudra-brochure-mockup-2"), alt: "Rudra Spiritual Pursuits brochure designed by Poste and Co, shown as printed pages" },
          { src: R("rudra-products-t-shirts"), alt: RUDRA_ALT.products },
          { src: R("rudra-products-crystals"), alt: RUDRA_ALT.products },
        ],
      },
    ],
    ps: "A spiritual brand earns trust through restraint, never through noise.",
    cta: { line: "Building something that is meant to help people?", button: "Talk to us" },
    link: { href: "https://www.instagram.com/jagriti_kajaria/", label: "Rudra on Instagram" },
    seo: {
      title: "Rudra Spiritual Pursuits and ĀURA: wellness branding | Poste and Co",
      description:
        "Brochures, retreats, photography, Instagram and ĀURA, a ritual mist we created from scratch: brand work since 2018 for a spiritual house that exists to touch lives.",
    },
  },
};

const P = (f: string) => w("pegara", f);
const PEGARA_SAREE = "Pegara Gara saree, styled and photographed by Poste and Co";
const pegara: Project = {
  slug: "pegara",
  client: "Pegara",
  location: "India",
  discipline: "Rebrand · Styling · Photo shoot",
  year: "2026",
  stat: { value: "32", label: "page brand book" },
  summary: "A rebrand, a styled shoot and two lookbooks for hand embroidered Gara.",
  note: ["The needle", "was always there"],
  body: [],
  cover: {
    src: P("pegara-red-gara-saree-chair-hero"),
    alt: "Red hand embroidered Pegara Gara saree draped over a chair back beside a vase, styled and photographed by Poste and Co",
    position: "center 45%",
  },
  tone: "blush",
  story: {
    title: "The needle was always there",
    meta: "2026 · Rebrand, brand book, styling, photo shoot and lookbooks · Pegara",
    subtitle: "A new identity, a styled shoot and two lookbooks for a house of hand embroidered Parsi Gara.",
    paragraphs: [
      {
        text: "Pegara is named for Perveez Aggarwal, who spent decades reviving the hand embroidered Parsi Gara, and it is carried forward by her daughter Vanita Bhandari, author of Forever Gara. A logo audit usually ends in a new logo, and a quick phone photo usually flattens the very thing a Gara is loved for.",
        media: [{ src: P("pegara-gara-embroidery-detail"), alt: "Close detail of Gara embroidery" }],
      },
      {
        text: "We looked closer at both. Inside the old cursive script was a needle and thread shaping the letter P, the one idea that truly belonged to this house, so we kept the needle, let go of a script that was hard to read and a leaf that felt more European than Parsi, and set PEGARA in serif capitals in gold on burgundy. The shoot we built from scratch: the references and mood boards, the photographer we brought on board, the sarees we picked, the styling, every drape placed by hand, and the edit that followed, so that the ivory stitch on dark georgette reads as clearly on a screen as it does in the hand.",
        layout: "before-after",
        media: [
          { src: P("pegara-old-logo"), alt: "Pegara's old cursive logo before the rebrand", fit: shot, bg: "#3f1c2e" },
          { src: P("pegara-logo-gold-on-burgundy"), alt: "Pegara logo, a needle and thread forming the letter P, in gold on burgundy", fit: shot, bg: "#5a0f32" },
          {
            src: "/videos/pegara/pegara-logo-animation-p.webp",
            video: "/videos/pegara/pegara-logo-animation-p.mp4",
            once: true,
            alt: "Animation of the Pegara P, a needle and thread forming the letter",
          },
        ],
      },
      {
        text: "A thirty two page brand book, packaging and a teaser reel carried the new mark, and the shoot became the Festive Fall Lookbook, fourteen pages in which each of eight pieces has a name and a story, followed by a Christmas lookbook in the same language. Today the mark and the pictures travel together across Pegara's Instagram, its lookbooks and its WhatsApp conversations with clients.",
        media: [{ src: P("pegara-gara-saree-372"), alt: PEGARA_SAREE }],
      },
    ],
    stats: [
      { value: "32", label: "pages in the brand book" },
      { value: "2", label: "lookbooks from one shoot" },
      { value: "8", label: "pieces, each with a name and a story" },
    ],
    gallery: [
      {
        items: [
          { src: P("pegara-gara-saree-060"), alt: PEGARA_SAREE },
          { src: P("pegara-gara-saree-195"), alt: PEGARA_SAREE },
          { src: P("pegara-gara-saree-313"), alt: PEGARA_SAREE },
          { src: P("pegara-gara-saree-233"), alt: PEGARA_SAREE },
          { src: P("pegara-gara-saree-311"), alt: PEGARA_SAREE },
          {
            src: "/videos/pegara/pegara-logo-animation-full.webp",
            video: "/videos/pegara/pegara-logo-animation-full.mp4",
            alt: "Animation of the full Pegara logo in gold on burgundy",
          },
        ],
      },
      {
        title: "Brand book and packaging",
        items: [
          { src: P("pegara-brand-book-1"), alt: "Pegara brand guidelines spreads" },
          { src: P("pegara-brand-book-2"), alt: "Pegara brand guidelines spreads" },
          { src: P("pegara-packaging"), alt: "Pegara packaging with box, pouch, thank you card and tags" },
          { src: P("pegara-brand-book-3"), alt: "Pegara brand guidelines spreads" },
          { src: P("pegara-instagram-grid"), alt: "Pegara Instagram grid of the saree shoot" },
        ],
      },
    ],
    ps: "The best identities are rarely invented. They are noticed.",
    cta: { line: "Is your brand telling its whole story?", button: "Start your project" },
    link: { href: "https://www.instagram.com/pegaraofficial/", label: "@pegaraofficial" },
    seo: {
      title: "Pegara rebrand, styling and saree photo shoot | Poste and Co",
      description:
        "How we kept the needle and thread P at the heart of Pegara's logo, then styled and shot its hand embroidered Gara sarees for two lookbooks.",
    },
  },
};

const I = (f: string) => w("imc-ladies-wing", f);
const reel = (file: string, alt: string): Media => ({
  src: `/videos/imc-ladies-wing/${file}.webp`,
  video: `/videos/imc-ladies-wing/${file}.mp4`,
  controls: true,
  alt,
});
const imc: Project = {
  slug: "imc-ladies-wing",
  client: "IMC Ladies' Wing",
  location: "India",
  discipline: "Live coverage · Social",
  year: "2025",
  stat: { value: "377", label: "posts and reels" },
  summary: "The 2025 Women Entrepreneurs' Exhibition, covered live in Mumbai and Hyderabad.",
  note: ["286 founders", "and a Ravi Varma palette"],
  body: [],
  handle: "@imc_ladieswing",
  cover: {
    src: I("imc-ladies-wing-exhibition-2025"),
    alt: "Committee members at the IMC Ladies' Wing Women Entrepreneurs' Exhibition 2025",
    position: "center 40%",
  },
  tone: "forest",
  story: {
    title: "286 founders and a Ravi Varma palette",
    meta: "2025 · Event marketing and live coverage · IMC Ladies' Wing",
    subtitle: "Social media and live coverage for the Women Entrepreneurs' Exhibition 2025.",
    paragraphs: [
      {
        text: "The Ladies' Wing of the IMC Chamber of Commerce and Industry has more than 2,200 members, and its Women Entrepreneurs' Exhibition has grown from 18 stalls in 1987 into a national stage. In 2025, 286 entrepreneurs from 31 cities took part, and every one of them deserved to be seen.",
        media: [{ src: I("imc-exhibitor-at-stall"), alt: "An exhibitor at the IMC Ladies' Wing exhibition" }],
      },
      {
        text: "We gave the exhibition a visual language drawn from the paintings of Raja Ravi Varma, then gave each participant a post of her own. A shared tracker meant both teams checked every caption, tag and file before it went live. On the days, five to seven of us worked the floor and posted live across Instagram, LinkedIn and X, and we carried the same look to the Hyderabad edition.",
        media: [{ src: I("imc-ravi-varma-theme-poster"), alt: "Women Entrepreneurs' Exhibition 2025 poster themed on Raja Ravi Varma" }],
      },
      {
        text: "Three hundred and seventy seven posts and reels later, every participant had her moment, and our work with the Ladies' Wing has carried on ever since.",
        media: [
          { src: I("imc-hyderabad-edition"), alt: "Hyderabad edition of the IMC Women Entrepreneurs' Exhibition, 27 and 28 September 2025", fit: shot, bg: "#fffaf4" },
        ],
      },
    ],
    stats: [
      { value: "286", label: "entrepreneurs featured" },
      { value: "31", label: "cities" },
      { value: "377", label: "posts and reels" },
    ],
    gallery: [
      {
        title: "Reels from the exhibition",
        layout: "strip",
        items: [
          reel("imc-collaboration-reel", "IMC Ladies' Wing collaboration reel for the Women Entrepreneurs' Exhibition 2025"),
          reel("imc-category-reel", "Category reel for the IMC Ladies' Wing exhibition"),
          reel("imc-participant-reel-ayushi-gupta-mehra", "Participant reel for the IMC Ladies' Wing exhibition"),
          reel("imc-reel-with-captions", "IMC Ladies' Wing exhibition reel with captions"),
          reel("imc-previous-years-invites", "Invitations from previous editions of the Women Entrepreneurs' Exhibition"),
        ],
      },
      {
        items: [
          { src: I("imc-category-covers"), alt: "Category covers for the IMC exhibition posts", fit: shot, bg: "#fffaf4" },
          { src: I("imc-instagram-profile"), alt: "IMC Ladies' Wing Instagram profile", fit: shot },
        ],
      },
    ],
    ps: "When hundreds of voices share one stage, the system matters as much as the creative.",
    cta: { line: "Have an event coming up?", button: "Plan your coverage" },
    link: { href: "https://www.instagram.com/imc_ladieswing/", label: "@imc_ladieswing" },
    seo: {
      title: "IMC Ladies' Wing Women Entrepreneurs' Exhibition: live coverage | Poste and Co",
      description:
        "286 women entrepreneurs from 31 cities, 377 posts and reels, and live coverage in Mumbai and Hyderabad for the IMC Ladies' Wing exhibition 2025.",
    },
  },
};

/* ------------------------------------------------------------------ */
/* Existing case studies, kept as they were                            */
/* ------------------------------------------------------------------ */

const legacy: Project[] = [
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
    slug: "space-alchemist",
    client: "Space Alchemist",
    location: "Dubai",
    discipline: "Branding from scratch · Logo · Website",
    stat: { value: "A–Z", label: "name to website" },
    summary:
      "A Dubai brand that declutters and transforms homes using Kaizen principles, branded from scratch, logo included.",
    note: ["From a name", "to a website"],
    body: [
      "Space Alchemist is a Dubai brand that organises, declutters and transforms homes using principles inspired by Kaizen.",
      "We built the branding from scratch, logo included: the name, identity, visual design and social media creatives. The website is in progress.",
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
    client: "Sternhagen & Carysil",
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
  atisuto: {
    cover: { src: w("atisuto", "cover"), alt: "Ātisuto Instagram grid of wedding content", position: "center 30%" },
    gallery: [{ src: w("atisuto", "1"), alt: "Ātisuto Instagram profile", fit: shot }],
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

/** Order on the home page and in /work. */
export const projects: Project[] = [jsf, rudra, pegara, imc, ...legacy.map((p) => ({ ...p, ...media[p.slug] }))];

export const moreWork: { client: string; work: string; image?: string }[] = [
  { client: "Formscape Global", work: "Logo and website" },
  { client: "KIAP", work: "Brand video" },
  { client: "Vartika Sethi", work: "Personal brand" },
  { client: "Aura", work: "Concept, branding, packaging", image: "/images/more/aura.webp" },
  { client: "Honar Group & The Johri", work: "Social media" },
  { client: "Childreach", work: "Catalogue design, pro bono" },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
