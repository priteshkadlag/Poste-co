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

const AT = (f: string) => w("atisuto", f);
const SS = (f: string) => w("sailesh-singhania", f);
const SA = (f: string) => w("space-alchemist", f);
const CK = (f: string) => w("crafts-council-of-karnataka", f);

const legacy: Project[] = [
  {
    slug: "sailesh-singhania",
    client: "Sailesh Singhania",
    location: "India",
    discipline: "Brand launch · Social · PR",
    stat: { value: "60.9K", label: "followers" },
    summary:
      "A heritage handloom label from Hyderabad, launched on social media and dressed for the red carpet.",
    note: ["We coined", "#HeritageHandloom"],
    body: [],
    handle: "@sailesh_singhania",
    cover: { src: SS("sailesh-singhania-madhuri-dixit"), alt: "Madhuri Dixit wearing a pink Sailesh Singhania handloom saree", position: "center 30%" },
    tone: "blush",
    story: {
      title: "A heritage label, launched one post at a time",
      meta: "Brand launch, social media, celebrity styling and PR · Sailesh Singhania, Hyderabad",
      subtitle: "Launching a heritage handloom label from Hyderabad on social media, and dressing it for the red carpet.",
      paragraphs: [
        {
          text: "Sailesh Singhania is a heritage handloom brand from Hyderabad, built on providing sustainable livelihoods for artisans and now shipping worldwide. We launched it on social media and built its brand image, one post at a time.",
          media: [{ src: SS("sailesh-singhania-instagram-grid"), alt: "Sailesh Singhania Instagram grid of handloom sarees", fit: shot, bg: CREAM }],
        },
        {
          text: "We managed celebrity styling, dressing Madhuri Dixit and Deepika Padukone in the label, and handled PR for Lakmé Fashion Week.",
          media: [{ src: SS("sailesh-singhania-madhuri-instagram"), alt: "Madhuri Dixit wearing Sailesh Singhania, on Instagram", fit: shot, bg: CREAM }],
        },
        {
          text: "The press followed. We looked after the brand's reputation online, and along the way we coined the hashtag #HeritageHandloom. It is still in the brand's Instagram bio today.",
          media: [{ src: SS("sailesh-singhania-press-warp-and-weft"), alt: "Newspaper feature on Sailesh Singhania, Mastering the warp and weft" }],
        },
      ],
      stats: [
        { value: "60.9K", label: "Instagram followers" },
        { value: "2", label: "celebrity stylings, Madhuri Dixit and Deepika Padukone" },
        { value: "LFW", label: "PR for Lakmé Fashion Week" },
      ],
      gallery: [
        {
          title: "On Instagram and in print",
          items: [
            { src: SS("sailesh-singhania-instagram-sarees"), alt: "Sailesh Singhania Instagram grid of wedding sarees", fit: shot, bg: CREAM },
            { src: SS("sailesh-singhania-handloom-press"), alt: "Press coverage of Sailesh Singhania handloom sarees" },
            { src: SS("sailesh-singhania-logo"), alt: "Sailesh Singhania logo", fit: shot },
          ],
        },
      ],
      ps: "The smallest thing we made for Sailesh Singhania was a hashtag. It is still in their bio.",
      cta: { line: "Is your heritage brand ready to be seen?", button: "Start your project" },
      link: { href: "https://www.instagram.com/sailesh_singhania/", label: "@sailesh_singhania" },
      seo: {
        title: "Sailesh Singhania brand launch, social media and PR | Poste and Co",
        description:
          "How we launched Sailesh Singhania, a heritage handloom label from Hyderabad, on social media, styled Madhuri Dixit and Deepika Padukone, and coined #HeritageHandloom.",
      },
    },
  },
  {
    slug: "atisuto",
    client: "Ātisuto",
    location: "Dubai & India",
    discipline: "Rebrand · Logo · Website · Content",
    stat: { value: "84.4K", label: "followers" },
    summary:
      "More than five years with a bespoke wedding design studio in India and the UAE: rebrand, logo, website and the content in between.",
    note: ["Five years", "of happy endings"],
    body: [],
    handle: "@atisuto_events",
    cover: { src: AT("atisuto-wedding-floral-mandap"), alt: "Bride and groom seated in a floral mandap designed by Ātisuto Events", position: "center 40%" },
    tone: "sand",
    story: {
      title: "Weddings that are lived again and again",
      meta: "Rebrand, logo, website and content · Ātisuto Events, Mumbai and Dubai",
      subtitle: "More than half a decade with a bespoke wedding design studio in India and the UAE.",
      paragraphs: [
        {
          text: "Ātisuto Events was formed in 2016 as Mumbai's first minimal design company, the brainchild of Sabah Shaikh. Its belief is that a wedding is remembered for the smallest personal details, not for the noise it makes. Our journey with Ātisuto now spans more than half a decade.",
          media: [{ src: AT("atisuto-minimal-white-wedding"), alt: "Couple in white at a minimal wedding designed by Ātisuto Events" }],
        },
        {
          text: "Ātisuto means artist: a worker in a skilled trade, especially one who makes things by hand. The rebrand starts there. A fine line arch holds a hand drawn sprig of flowers, with the name set upright beside it and Bespoke Events beneath.",
          media: [{ src: AT("atisuto-logo-arch"), alt: "Ātisuto Bespoke Events logo, a fine line arch with a hand drawn floral sprig", fit: shot, bg: CREAM }],
        },
        {
          text: "We designed the website at atisutoevents.com to let the work speak first: a portfolio sorted into weddings, pre-weddings and receptions, the studio's story, a wall of the publications that have featured it, real wedding stories from Udaipur to the UAE, and offices in India and Dubai one tap away. Between launches, we keep the content coming.",
          media: [{ src: AT("atisuto-website-home"), alt: "Ātisuto Events website portfolio page designed by Poste and Co" }],
        },
      ],
      stats: [
        { value: "5+ years", label: "of work together" },
        { value: "84.4K", label: "Instagram followers" },
        { value: "India & UAE", label: "offices in Mumbai and Dubai" },
      ],
      gallery: [
        {
          title: "Weddings",
          items: [
            { src: AT("atisuto-wedding-courtyard"), alt: "Wedding mandap with a floral aisle overlooking a lake, by Ātisuto Events" },
            { src: AT("atisuto-wedding-seaside-mandap"), alt: "Seaside wedding mandap with a petal aisle, by Ātisuto Events" },
            { src: AT("atisuto-wedding-arches"), alt: "Couple under Moorish arches at a minimalist Arabian wedding, by Ātisuto Events" },
            { src: AT("atisuto-wedding-gazebo"), alt: "Flower covered gazebo at a wedding, by Ātisuto Events" },
            { src: AT("atisuto-wedding-lake-mandap"), alt: "Palace courtyard wedding with a garden aisle, by Ātisuto Events" },
            { src: AT("atisuto-wedding-reflecting-pool"), alt: "Wedding aisle along a palace reflecting pool, by Ātisuto Events" },
            { src: AT("atisuto-wedding-beach-aisle"), alt: "Beach wedding aisle beneath a palm tree, by Ātisuto Events" },
            { src: AT("atisuto-wedding-fort-stage"), alt: "Couple on a lit fort stage at night, by Ātisuto Events" },
          ],
        },
        {
          title: "Pre-wedding",
          layout: "strip",
          items: [
            { src: AT("atisuto-prewedding-floral-swing"), alt: "Bride on a floral swing at a mehendi, by Ātisuto Events" },
            { src: AT("atisuto-prewedding-bougainvillea"), alt: "Bougainvillea lounge for a pre-wedding event, by Ātisuto Events" },
            { src: AT("atisuto-prewedding-pink-sofa"), alt: "Pink sofa set among marigolds and palms, by Ātisuto Events" },
            { src: AT("atisuto-prewedding-cactus-lounge"), alt: "Cactus and terracotta lounge on a terrace, by Ātisuto Events" },
            { src: AT("atisuto-prewedding-terrace"), alt: "Draped terrace dining set for a pre-wedding lunch, by Ātisuto Events" },
            { src: AT("atisuto-prewedding-poolside"), alt: "Poolside seating with blue and white flowers, by Ātisuto Events" },
            { src: AT("atisuto-prewedding-pampas"), alt: "Pampas grass and rattan lounge on a lawn, by Ātisuto Events" },
            { src: AT("atisuto-prewedding-palms"), alt: "Carved door and cushions among palms, by Ātisuto Events" },
          ],
        },
        {
          title: "Receptions",
          layout: "strip",
          items: [
            { src: AT("atisuto-reception-chandelier-couple"), alt: "Couple beneath a crystal chandelier at a reception, by Ātisuto Events" },
            { src: AT("atisuto-reception-lanterns"), alt: "Hanging lanterns lit at night, by Ātisuto Events" },
            { src: AT("atisuto-reception-arch-lights"), alt: "Lit tree and pink drapes at a reception, by Ātisuto Events" },
            { src: AT("atisuto-reception-pampas-couple"), alt: "Couple framed by dried palms and pampas, by Ātisuto Events" },
            { src: AT("atisuto-reception-chandeliers"), alt: "Chandeliers hung in trees at night, by Ātisuto Events" },
            { src: AT("atisuto-reception-courtyard-glow"), alt: "Candlelit courtyard arches at a reception, by Ātisuto Events" },
            { src: AT("atisuto-reception-garden-stage"), alt: "Floral garden stage at dusk, by Ātisuto Events" },
          ],
        },
        {
          title: "The website",
          layout: "strip",
          items: [
            { src: AT("atisuto-website-about"), alt: "About section of the Ātisuto Events website" },
            { src: AT("atisuto-website-featured"), alt: "Social links and featured publications on the Ātisuto Events website" },
            { src: AT("atisuto-website-journal"), alt: "Blog of real weddings on the Ātisuto Events website" },
          ],
        },
      ],
      ps: "Their events do not end when the night falls. We like to think the same of a good brand.",
      cta: { line: "Does your brand feel as considered as the work you do?", button: "Start your project" },
      link: { href: "https://atisutoevents.com/home/", label: "atisutoevents.com" },
      seo: {
        title: "Ātisuto Events rebrand, logo and website | Poste and Co",
        description:
          "Five years with Ātisuto Events, Mumbai's first minimal wedding design company: a rebrand, a hand drawn arch logo, the atisutoevents.com website and ongoing content.",
      },
    },
  },
  {
    slug: "space-alchemist",
    client: "Space Alchemist",
    location: "Dubai",
    discipline: "Branding from scratch · Logo · Website",
    stat: { value: "A–Z", label: "name to website" },
    summary:
      "A Dubai home organising studio that runs on Kaizen, branded from scratch, logo included, and now live online.",
    note: ["From a name", "to a website"],
    body: [],
    handle: "@spacealchemistco",
    cover: { src: SA("space-alchemist-website-home"), alt: "Space Alchemist website home page, Creating spaces that bring clarity and order" },
    tone: "sage",
    story: {
      title: "From a name to a website",
      meta: "Name, logo, identity, social media and website · Space Alchemist, Dubai",
      subtitle: "Branding from scratch for a Dubai home organising studio built on Kaizen.",
      paragraphs: [
        {
          text: "Space Alchemist is Nehal Vora's home organising studio in Dubai. It organises, declutters and transforms kitchens, wardrobes, children's rooms, workspaces and new homes, with systems rooted in Kaizen and made to last.",
          media: [{ src: SA("space-alchemist-organised-living-room"), alt: "Calm, organised living room, from the Space Alchemist website" }],
        },
        {
          text: "We built the brand from scratch, logo included: the name, a line drawn mark, the tagline Organize, Simplify, Transform, an earthy palette of terracotta, sage and cream, and type set in Merriweather, California Signature and Open Sans. Then we carried it into her social media creatives.",
          media: [{ src: SA("space-alchemist-brand-board"), alt: "Space Alchemist brand board with logo, fonts, colour palette and social posts" }],
        },
        {
          text: "The website is now live at spacealchemist.co. It opens on one promise, creating spaces that bring clarity and order, gives every service its own name, from Kitchen and Pantry Alchemy to Relocation and Settling In Spells, and lets a before and after slider make the case.",
          media: [{ src: SA("space-alchemist-website-mobile"), alt: "Space Alchemist website on mobile", fit: shot }],
        },
      ],
      stats: [
        { value: "A–Z", label: "from the name to the website" },
        { value: "5", label: "services, each with its own name" },
        { value: "Dubai", label: "home and office organising, UAE" },
      ],
      gallery: [
        {
          title: "The website",
          layout: "strip",
          items: [
            { src: SA("space-alchemist-website-services"), alt: "Services section of the Space Alchemist website" },
            { src: SA("space-alchemist-website-approach"), alt: "Our approach section of the Space Alchemist website" },
            { src: SA("space-alchemist-before"), alt: "A living room before organising, from the Space Alchemist website" },
            { src: SA("space-alchemist-after"), alt: "The same living room after organising, from the Space Alchemist website" },
            { src: SA("space-alchemist-organised-pantry"), alt: "Organised pantry shelves, from the Space Alchemist website" },
          ],
        },
        {
          title: "Brand and social",
          items: [
            { src: SA("space-alchemist-logo"), alt: "Space Alchemist logo with the tagline Organize, Simplify, Transform", fit: shot },
            { src: SA("space-alchemist-social-posts"), alt: "Space Alchemist Instagram posts designed by Poste and Co" },
            { src: SA("space-alchemist-still-life"), alt: "Space Alchemist brand mood image, a vase and branches on a stand" },
            { src: SA("space-alchemist-coffee-moodboard"), alt: "Space Alchemist brand mood image, coffee and a notebook" },
            { src: SA("space-alchemist-dining-space"), alt: "Space Alchemist brand mood image, a calm dining space" },
          ],
        },
      ],
      ps: "Organize, simplify, transform. It works for brands too.",
      cta: { line: "Starting a brand from a blank page?", button: "Start your project" },
      link: { href: "https://spacealchemist.co/", label: "spacealchemist.co" },
      seo: {
        title: "Space Alchemist branding, logo and website | Poste and Co",
        description:
          "How we branded Space Alchemist, a Dubai home organising studio, from scratch: the name, logo, identity, social media and the spacealchemist.co website.",
      },
    },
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
    body: [],
    handle: "@craftscouncilkarnataka",
    cover: { src: CK("cck-vastrabharana-textiles"), alt: "Handwoven textiles and the Vastrabharana poster, Crafts Council of Karnataka" },
    tone: "sand",
    story: {
      title: "Straight from the makers",
      meta: "Event, social media and digital strategy · Vastrabharana, The Crafts Council of Karnataka",
      subtitle: "Social media and digital strategy for Vastrabharana in Mumbai, where craftspeople sold their work directly to the people who wear it.",
      paragraphs: [
        {
          text: "The Crafts Council of Karnataka works to preserve traditions and empower artisans, documenting, promoting and sustaining Karnataka's craft heritage. For Vastrabharana in Mumbai, it brought indigenous craftspeople from across India to sell their work directly to customers, with no middlemen.",
        },
        {
          text: "We led the social media marketing and digital strategy for the event, which drew a footfall of more than 2,500.",
        },
        {
          text: "We also took part in the global #FashionRevolution project, which asks that the people who make our clothes are credited for their work, towards a more sustainable, slower fashion industry.",
          media: [{ src: CK("cck-i-made-your-clothes"), alt: "Two artisans holding an I made your clothes sign for #FashionRevolution" }],
        },
      ],
      stats: [
        { value: "2,500+", label: "footfall at Vastrabharana" },
        { value: "0", label: "middlemen between maker and buyer" },
        { value: "28.6K", label: "Instagram followers today" },
      ],
      gallery: [],
      ps: "The best label on a handwoven saree is the name of the person who wove it.",
      cta: { line: "Have an event that deserves a crowd?", button: "Start your project" },
      link: { href: "https://www.instagram.com/craftscouncilkarnataka/", label: "@craftscouncilkarnataka" },
      seo: {
        title: "Vastrabharana social media and digital strategy | Poste and Co",
        description:
          "Social media and digital strategy for the Crafts Council of Karnataka's Vastrabharana in Mumbai, where craftspeople sold directly to customers, and our part in #FashionRevolution.",
      },
    },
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
