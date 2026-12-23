// 产品数据：Raw Silk、坯绸、双宫丝（主推三个，其余品类以后再加）
// 规格为行业通用值占位，上线前与工厂核对真实值
// title 按 6 段公式：品牌背书 + 品类 + 规格 + 场景 + 采购意图 + 产地/贸易条款 + silk fabric supplier

// Raw Silk三分类子条目（用于 raw-silk 等需要细分类别的产品页）
export type SilkYarnVariant = {
  key: string;
  name: string;
  description: string;
  specs: { label: string; value: string }[];
  image: string;
  imageAlt: string;
};

export type Product = {
  slug: string;
  name: string;
  // SEO/GEO
  title: string;
  h1: string;
  metaDescription: string;
  introAnswer: string; // 40-60 字直接答案（GEO 关键）
  category: "raw-silk" | "greige-fabric" | "dupioni" | "satin" | "jacquard-luo" | "organic-silk" | "georgette" | "habotai" | "stretch-silk" | "blended-silk";
  featured: boolean;
  // 长尾关键词（落地到 meta keywords + 内链锚文本）
  keywords: string[];
  // 正文段落（自然融入长尾词，GEO/SEO 深度落地）
  body: string[];
  // 产品图（测试占位图，正式上线前需替换为自有/授权图）
  image: string;
  imageAlt: string; // 长尾词 alt 文本
  // 规格字段
  specs: { label: string; value: string }[];
  // 应用场景
  useCases: string[];
  // FAQ
  faq: { q: string; a: string }[];
  // 可选：Raw Silk纱线分类（仅 raw-silk 类产品需要时提供）
  yarnVariants?: SilkYarnVariant[];
};

export const products: Product[] = [
  {
    slug: "raw-silk",
    name: "Raw Silk Yarn",
    title:
      "Raw Silk Yarn: 20/22D, Dupion & Organic",
    h1: "Raw Silk Yarn: 20/22D, Dupion, Luxury & Organic Silk",
    metaDescription:
      "Raw silk yarn from Yizhou in four varieties: 20/22D white, natural dupion, 1-ply luxury and GOTS organic. For weaving, knitting, embroidery. B2B bulk.",
    introAnswer:
      "We supply four varieties of raw silk yarn — 20/22 denier white raw silk, natural dupion silk yarn, luxury silk yarn and GOTS-certified organic silk — sourced from Yizhou, China, the country's largest raw silk producing county.",
    category: "raw-silk",
    featured: true,
    keywords: [
      "mulberry raw silk yarn",
      "20/22 denier silk",
      "filature silk supplier",
      "white raw silk",
      "raw silk for weaving",
      "dupion silk yarn",
      "luxury silk yarn",
      "1 ply silk yarn",
      "organic silk yarn",
      "GOTS certified silk",
      "raw silk yarn wholesale",
      "silk yarn supplier",
      "raw silk yarn export China",
      "Yizhou raw silk supplier",
    ],
    body: [
      "As a Yizhou raw silk supplier, we ship mulberry raw silk yarn — also called filature silk or white raw silk — directly to weaving and knitting mills and textile manufacturers worldwide. We stock four varieties of raw silk yarn, so you can source the exact yarn your production needs from a single supplier: 20/22 denier white raw silk, natural dupion silk yarn, luxury silk yarn and GOTS-certified organic silk.",
      "Raw silk begins with the Bombyx mori silkworm, which feeds only on mulberry leaves and spins a single continuous filament. Each cocoon is boiled to soften the sericin gum, then carefully unwound into a thread of 600 to 900 meters. Multiple filaments are then twisted together into the strong, even yarn we ship, which is why raw silk is measured in denier (20/22D), not momme like woven cloth.",
      "If you are a fashion designer or brand sourcing raw silk for weaving, hand and evenness are what separate a smooth production run from a costly one. Silk is prized for its high breathability, natural moisture-wicking and surprising strength, with low elasticity and little tendency to pill. Our raw silk yarn export from China is produced to GB/T 1797-2008, with moisture controlled below 11% and packaging sized for containerised, export-ready bales.",
    ],
    image: "/products/raw-silk-20-22d.webp",
    imageAlt:
      "20/22 denier mulberry raw silk yarn in natural white from Yizhou raw silk supplier",
    specs: [
      { label: "Type", value: "Mulberry raw silk yarn (filature silk)" },
      { label: "Varieties", value: "20/22D white raw silk · Natural dupion silk yarn · Luxury silk yarn · GOTS-certified organic silk" },
      { label: "Origin", value: "Bombyx mori silkworm, mulberry-fed" },
      { label: "Denier", value: "20/22D standard, with 13/19D also in regular supply" },
      { label: "Standard", value: "GB/T 1797-2008" },
      { label: "Color", value: "Natural white or natural dupion; dyed to order from a standard shade card or your custom color" },
      { label: "Moisture", value: "Max 11%" },
      { label: "Character", value: "Highly breathable, moisture-wicking, strong, low elasticity" },
      { label: "Organic", value: "GOTS-certified organic raw silk available" },
      { label: "Packaging", value: "Export cartons / bales (60 kg per bale typical); luxury silk in 5 kg bundles" },
      { label: "MOQ", value: "Reference MOQ — no fixed minimum; confirmed in the written quotation" },
    ],
    useCases: [
      "Silk weaving & knitting mills",
      "Textile manufacturers",
      "Embroidery & handloom",
      "Sarees & luxury garments",
      "Home textiles",
      "Luxury brand sourcing teams",
    ],
    faq: [
      {
        q: "What varieties of raw silk yarn do you supply?",
        a: "We supply four varieties of raw silk yarn from a single source: 20/22 denier white raw silk (the workhorse for crepe and satin), natural dupion silk yarn (thick, slubbed and unbleached for textured weaving and interior textiles), luxury silk yarn (1-ply, 20 denier, selected from the finest batches for statement pieces), and GOTS-certified organic silk (verifiable organic status for brands with organic sourcing requirements).",
      },
      {
        q: "What is 20/22D white raw silk yarn?",
        a: "20/22D white raw silk is a filature silk measured at the 20–22 denier range for ultimate consistency and fineness. It is the standard for silk crepes and satins — weavers value it for creating intricate patterns without adding bulk, and dyers prize its pure white base for accurate color matching.",
      },
      {
        q: "Do you supply deniers other than 20/22D?",
        a: "20/22D is the standard and 13/19D are also held in regular supply. Other specifications, including finer and coarser deniers, can be offered on request — state the denier and grade you need and we confirm availability, packing and price in the written quotation.",
      },
      {
        q: "What is natural dupion silk yarn?",
        a: "Natural dupion silk yarn is the unbleached, un-dyed form of dupion — left in its natural state with a warm, earthy cocoon tone. It is thick and full of character, with prominent slubs that create a beautiful, random pattern when woven. It is the classic choice for interior textiles such as curtains and lampshades.",
      },
      {
        q: "What is luxury silk yarn?",
        a: "Luxury silk yarn is curated from the finest batches of the silk harvest — every strand selected for exceptional length and brilliant white sheen. It is a 1-ply, 20 denier yarn treated with extra care during spinning to preserve the silk proteins, designed for statement pieces where quality and radiance are the point.",
      },
      {
        q: "How is raw silk made?",
        a: "Raw silk comes from the Bombyx mori silkworm, which feeds on mulberry leaves and spins a single continuous filament. Each cocoon is boiled to soften the sericin gum, then unwound into a thread of 600–900 meters. Several filaments are twisted together into the strong, even yarn that is wound and shipped.",
      },
      {
        q: "What is the difference between denier and momme?",
        a: "Denier measures silk yarn weight — our 20/22D raw silk is 20/22 denier. Momme measures the weight of woven silk fabric (e.g. 19 momme). You use denier when buying yarn, and momme when buying cloth.",
      },
      {
        q: "What are the key properties of mulberry raw silk?",
        a: "Mulberry raw silk is highly breathable and naturally moisture-wicking, with surprising tensile strength, low elasticity and little tendency to pill. These properties make it ideal for warp and weft that must hold tension and take color evenly.",
      },
      {
        q: "What is the minimum order quantity (MOQ) for raw silk yarn export?",
        a: "Raw silk is sold by weight, not by the meter. There is no universal fixed MOQ — the reference minimum varies by variety (for example, dupion silk yarn is typically quoted around 10 kg and luxury silk yarn around 5 kg), and the final MOQ and any organic status are confirmed in the written quotation.",
      },
      {
        q: "Can I get a raw silk yarn sample before bulk ordering?",
        a: "Yes. Free mini fabric samples may be supplied after availability is confirmed, and full-size samples are chargeable. See our free sample service for details.",
      },
    ],
    yarnVariants: [
      {
        key: "20-22d-white",
        name: "20/22D White Raw Silk Yarn",
        description:
          "20/22 denier filature silk — the modern reeling benchmark. Fine, uniform mulberry yarn for weaving, knitting, embroidery and sarees. B2B from Yizhou.",
        specs: [
          { label: "Denier", value: "20/22D" },
          { label: "Grade", value: "4A / 5A / 6A" },
          { label: "Color", value: "White (bright, clean)" },
          { label: "Usage", value: "Dress material, embroidery, weaving, knitting, sarees, home textile" },
        ],
        image: "/products/raw-silk-20-22d.webp",
        imageAlt:
          "20/22 denier white mulberry raw silk yarn with bright clean color for weaving and embroidery",
      },
      {
        key: "natural-dupion",
        name: "Natural Dupion Silk Yarn",
        description:
          "Natural, unbleached dupion silk with warm, earthy tone and prominent slubs. The organic choice for curtains, lampshades and interiors. B2B from Yizhou.",
        specs: [
          { label: "Material", value: "Dupion silk yarn (mulberry)" },
          { label: "Color", value: "Natural (unbleached, un-dyed)" },
          { label: "Usage", value: "Knitting, weaving, interior textiles (curtains, lampshades)" },
          { label: "Reference MOQ", value: "≈10 kg (confirmed in quotation)" },
        ],
        image: "/products/dupion-silk-yarn.webp",
        imageAlt:
          "Natural dupion silk yarn skeins in warm earthy unbleached tone for knitting and interior textiles",
      },
      {
        key: "luxury",
        name: "Luxury Silk Yarn",
        description:
          "Premium mulberry silk yarn, exceptional length and high-gloss sheen. Spun to preserve silk proteins — for statement garments with liquid drape. B2B Yizhou.",
        specs: [
          { label: "Ply", value: "1 ply" },
          { label: "Denier", value: "20" },
          { label: "Color", value: "White" },
          { label: "Usage", value: "Weaving, luxury garments, statement pieces" },
          { label: "Packaging", value: "5 kg bundles" },
          { label: "Reference MOQ", value: "≈5 kg (confirmed in quotation)" },
        ],
        image: "/products/luxury-silk-yarn.webp",
        imageAlt:
          "Luxury silk yarn in brilliant white sheen for high-end weaving and statement garments",
      },
      {
        key: "organic",
        name: "Organic Silk (GOTS certificate scope by quotation)",
        description:
          "Organic mulberry silk supplied under our local manufacturer's GOTS certificate: raw, greige yarn or fabric, undyed or dyed to order. Certificate number, holder, validity and scope are provided with the quotation for compliance buyers. B2B Yizhou.",
        specs: [
          { label: "Certification", value: "GOTS certificate held by local manufacturer; number, holder, validity and scope provided with quotation" },
          { label: "License no.", value: "Provided with quotation" },
          { label: "Validity", value: "Provided with quotation" },
          { label: "Organic content", value: "As stated on the certificate scope provided with quotation" },
          { label: "Forms", value: "Raw silk (filature silk), greige yarns, greige fabrics" },
          { label: "Finish", value: "Greige (undyed) or dyed to order (standard shade card / custom color)" },
        ],
        image: "/products/organic-silk.webp",
        imageAlt:
          "Organic mulberry silk cocoons and raw silk hanks from Yizhou",
      },
    ],
  },
  {
    slug: "greige-fabric",
    name: "Greige Silk Fabric",
    title:
      "Greige Silk Fabric: Undyed Mulberry",
    h1: "Greige Silk Fabric (Undyed, Unfinished)",
    metaDescription:
      "Greige (undyed, unfinished) mulberry silk from Yizhou: cloth before dyeing or finishing, by base weave. Bulk supply; OEKO-TEX & GOTS on request.",
    introAnswer:
      "Undyed mulberry silk straight off the loom — the blank base your color and finish start from.",
    category: "greige-fabric",
    featured: true,
    keywords: [
      "greige silk fabric",
      "mulberry silk fabric wholesale",
      "undyed silk fabric",
      "unfinished silk fabric",
      "silk fabric for custom dyeing",
      "greige silk by weave",
      "undyed silk fabric wholesale",
      "dyed silk fabric to order",
    ],
    body: [
      "Because greige is a state, not a variety, the momme follows the base weave you choose (roughly 8–30 mm), so you specify the weave and target weight and we quote the greige to match, which means the cloth arrives ready for your own color and finish, not a fixed weight you have to work around.",
      "Because it ships undyed and unfinished, you can finish it in-house or have it dyed to order from a standard shade card or your custom color, which means your signature color stays yours — the same base cloth, developed your way.",
      "Because GOTS-certified organic greige is available, the organic claim travels with the cloth, which means compliance buyers get the certification with the quotation instead of chasing documents.",
      "Because there is no fixed minimum and the reference MOQ is confirmed in the written quotation, a small trial run is a conversation, not a commitment, which means you can test a weave and a color before scaling the order.",
    ],
    image: "/products/greige-fabric.webp",
    imageAlt:
      "Greige silk fabric undyed unfinished straight off the loom for custom dyeing and finishing",
    specs: [
      { label: "Type", value: "Greige (undyed, unfinished) mulberry silk fabric" },
      { label: "Weave", value: "By base weave — double crepe, habotai (pongee), charmeuse (satin) and more" },
      { label: "Momme", value: "Follows the base weave (roughly 8–30 mm across weaves)" },
      { label: "Width", value: "114 cm / 140 cm (by weave)" },
      { label: "Finish", value: "Greige (undyed) or dyed to order (standard shade card / custom color)" },
      { label: "Organic", value: "GOTS-certified organic greige fabric available" },
      { label: "MOQ", value: "Reference MOQ — no fixed minimum; confirmed in the written quotation" },
    ],
    useCases: [
      "Garment manufacturing",
      "Luxury home textiles",
      "Brands developing signature colors",
    ],
    faq: [
      {
        q: "What is greige silk fabric, and why buy it undyed?",
        a: "Greige (or gray) fabric is undyed, unfinished silk cloth straight off the loom — the raw state before any dyeing or finishing. Buying greige gives you full control over color and finishing for your own production.",
      },
      {
        q: "What momme is your greige silk?",
        a: "Greige is a state, not a variety, so it has no single momme — the weight follows the base weave you choose. Tell us the weave and target weight, and we quote the greige to match.",
      },
      {
        q: "Can you dye the fabric for me?",
        a: "Yes. You can take the fabric greige and finish it yourself, or have it dyed to order — we offer both a standard shade card and custom color matching. Contact our team with your target color or Pantone reference for a quotation.",
      },
    ],
  },
  {
    slug: "satin",
    name: "Satin Silk Fabric",
    title:
      "Satin Silk Fabric: Bridal & Eveningwear",
    h1: "Satin Silk Fabric for Bridal & Eveningwear",
    metaDescription:
      "Satin silk from Yizhou: 10–30 momme, 114/140 cm, greige or dyed to order. For bridal, eveningwear and luxury linings. B2B bulk supply.",
    introAnswer:
      "Mulberry silk satin, 10–30 momme — the liquid-lustre cloth bridal and eveningwear are cut from.",
    category: "satin",
    featured: true,
    keywords: [
      "satin silk fabric",
      "silk satin wholesale",
      "satin silk fabric supplier",
      "charmeuse silk",
      "charmeuse satin",
      "silk charmeuse fabric",
      "crepe-back satin",
      "bridal satin silk",
      "19 momme satin silk",
      "silk satin for eveningwear",
      "dyed satin silk fabric",
      "Yizhou satin silk supplier",
    ],
    body: [
      "Because the weave floats the warp over the weft, the face is high-gloss and the reverse is matt, so the cloth catches light as it moves, which means a gown reads as liquid, not flat — the shine comes from the weave itself.",
      "Because it is genuine mulberry silk, it is properly charmeuse, so it carries the weight, breathability and depth of lustre the name implies, which means your customer feels the difference against polyester satin the moment the garment is handled.",
      "Because the range runs 10 to 30 momme with the use matched to the weight — 16–19 mm for sleepwear and shirts, 22–25 mm for high-end bedding, 30 mm for heavyweight structured pieces — you order the weight the garment needs, which means no over-specifying a heavy cloth for a light garment, and no under-specifying a drape that has to hold a shape.",
      "Because it ships greige or dyed to order from a standard shade card or your custom color, the finished shade is exactly what your collection needs, which means the color is developed to your spec instead of chosen from someone else's stock.",
    ],
    image: "/products/satin.webp",
    imageAlt:
      "Mulberry silk satin fabric with a high-gloss face and fluid drape, shown in deep red",
    specs: [
      { label: "Type", value: "Mulberry silk satin (crepe-back satin, 5-end weave)" },
      { label: "Momme", value: "10 / 12 / 14 / 16 / 19 / 22 / 25 / 30 mm" },
      { label: "Weight", value: "≈43–130 g/m² (1 mm ≈ 4.34 g/m²)" },
      { label: "Width", value: "114 cm / 140 cm" },
      { label: "Finish", value: "Greige (undyed) or dyed to order (standard shade card / custom color)" },
      { label: "Character", value: "High-gloss face, matt reverse, fluid drape" },
      { label: "MOQ", value: "Reference MOQ — no fixed minimum; confirmed in the written quotation" },
    ],
    useCases: [
      "Bridal & evening gowns",
      "Luxury linings",
      "Lingerie & sleepwear",
      "Soft furnishings",
    ],
    faq: [
      {
        q: "What is satin silk fabric used for?",
        a: "Satin silk's high-gloss face and fluid drape make it the standard choice for bridal and evening gowns, luxury linings, lingerie and soft furnishings — anywhere a smooth, lustrous silk surface is part of the design.",
      },
      {
        q: "What is the difference between satin, charmeuse and crepe-back satin?",
        a: "They describe the same family of fabric. Satin is the weave (a glossy face over a matt reverse); crepe-back satin is satin woven with a crepe reverse. When that satin weave is worked in genuine mulberry silk, it is properly called charmeuse — a term reserved for silk. A polyester or rayon fabric in the same weave may be sold as satin, but only real silk charmeuse has the weight, breathability and depth of lustre the name implies.",
      },
      {
        q: "What momme weights does your satin silk come in?",
        a: "We supply satin silk in 10, 12, 14, 16, 19, 22, 25 and 30 momme. The 16–19 momme range suits sleepwear and shirts, 22–25 momme suits high-end bedding, and 30 momme is the heavyweight choice for structured pieces.",
      },
      {
        q: "Is your satin silk available in color?",
        a: "Yes. Satin is supplied greige (undyed) or dyed to order — we offer both a standard shade card and custom color matching, so you get the exact shade your collection needs.",
      },
    ],
  },
  {
    slug: "jacquard-luo",
    name: "Jacquard Luo Silk",
    title:
      "Jacquard Luo Silk: Custom Motifs",
    h1: "Jacquard Luo Silk for Couture & Occasionwear",
    metaDescription:
      "Jacquard luo silk from Yizhou: motifs woven into mulberry cloth on jacquard looms. Custom pattern development for couture and occasionwear. B2B.",
    introAnswer:
      "Motifs woven into mulberry silk on a jacquard loom — the pattern is the cloth, not something printed on it.",
    category: "jacquard-luo",
    featured: true,
    keywords: [
      "jacquard silk fabric",
      "silk jacquard fabric",
      "jacquard luo silk",
      "luo silk fabric",
      "silk luo weave",
      "custom jacquard silk",
      "woven motif silk fabric",
      "mulberry silk jacquard",
      "jacquard fabric for couture",
      "jacquard loom silk supplier",
      "Yizhou jacquard silk",
    ],
    body: [
      "Because the loom raises and lowers individual warp threads to form the pattern as the fabric is woven, the motif is part of the cloth itself, so it holds a crisp, dimensional motif that survives wear, which means the design does not fade or peel the way a print can.",
      "Because custom pattern development is available — from a house motif to a commissioned artwork — your motif can be woven, not just bought off the shelf, which means the cloth carries your brand's own pattern instead of a stock design anyone can buy.",
      "Because a custom jacquard carries a higher minimum (cutting a new card and setting the loom has to be spread over enough cloth), the reference MOQ is confirmed in the written quotation, which means you know the real minimum before you commit to a custom run.",
      "Because it is supplied greige or dyed to order, including multi-color jacquard where motif and ground are woven in different colors, the finished color is developed to your spec, which means a two-color motif arrives as woven, not as two separate processes.",
    ],
    image: "/products/jacquard-luo.webp",
    imageAlt:
      "Jacquard luo silk fabric with tone-on-tone woven scroll motifs in ivory for couture",
    specs: [
      { label: "Type", value: "Mulberry silk jacquard luo" },
      { label: "Weave", value: "Jacquard (motif woven into the cloth)" },
      { label: "Momme", value: "16 / 19 / 22 / 24 / 30 mm (by motif)" },
      { label: "Width", value: "114 cm / 140 cm (luo often narrower, ~110 cm)" },
      { label: "Finish", value: "Greige (undyed) or dyed to order (standard shade card / custom color)" },
      { label: "Pattern", value: "Stock motifs or custom pattern development" },
      { label: "MOQ", value: "Reference MOQ — no fixed minimum for custom jacquard; confirmed in the written quotation" },
    ],
    useCases: [
      "Couture & occasionwear",
      "Bridal",
      "Structured garments",
      "Branded woven-motif pieces",
    ],
    faq: [
      {
        q: "What is jacquard luo silk?",
        a: "Jacquard luo is a mulberry silk with the motif woven into the cloth on a jacquard loom, rather than printed or embroidered on top. The pattern is raised and lowered into the warp as the fabric is woven, so it is part of the cloth itself.",
      },
      {
        q: "Can I weave my own custom motif?",
        a: "Yes. We offer custom pattern development — from a house motif to a commissioned artwork. Custom jacquard carries no fixed minimum; the reference MOQ is confirmed in the written quotation, since cutting a new card and setting the loom has to be spread over the right amount of cloth.",
      },
      {
        q: "How is jacquard different from embroidery?",
        a: "Jacquard puts the motif inside the weave — it is formed by the loom as the cloth is woven. Embroidery adds thread to a finished cloth. A buyer specifying one should not be quoted the other.",
      },
      {
        q: "Is your jacquard silk available in color?",
        a: "Yes. Jacquard luo is supplied greige (undyed) or dyed to order — we offer both a standard shade card and custom color matching, including multi-color jacquard where the motif and ground are woven in different colors.",
      },
    ],
  },
  {
    slug: "georgette",
    name: "Georgette Silk",
    title:
      "Georgette Silk: Scarves & Garments",
    h1: "Georgette Silk for Scarves & Flowing Garments",
    metaDescription:
      "Georgette silk from Yizhou: sheer crinkled mulberry, 8–16 momme, 114/140 cm. For scarves, summer wear and flowing dresses. B2B bulk supply.",
    introAnswer:
      "Sheer, crinkled mulberry georgette, 8–16 momme — the cloth that floats instead of clinging.",
    category: "georgette",
    featured: true,
    keywords: [
      "georgette silk",
      "georgette silk fabric",
      "silk georgette wholesale",
      "double georgette silk",
      "heavy georgette fabric",
      "8 momme georgette",
      "12 momme georgette",
      "sheer silk fabric",
      "georgette for scarves",
      "crinkled silk fabric",
      "silk crepe georgette",
      "Yizhou georgette supplier",
    ],
    body: [
      "Because it is woven from highly twisted yarns, the cloth has a subtle crinkle and a soft, flowing drape that floats rather than clings, which means a scarf or summer dress moves with air instead of sticking to the body.",
      "Because the range runs 8 to 16 momme — 8–12 mm the classic sheer, floaty weight, 14–16 mm with enough body for garments, and a heavy 22 mm for jackets — you pick the weight by the garment, which means a scarf stays sheer and a jacket gets the body it needs from the same family of cloth.",
      "Because it is supplied greige or dyed to order from a standard shade card or your custom color, the color is developed to your spec, which means a summer collection gets its exact shade instead of a stock color.",
    ],
    image: "/products/georgette.webp",
    imageAlt:
      "Georgette silk fabric in a sheer, semi-transparent black drape for scarves and flowing garments",
    specs: [
      { label: "Type", value: "Mulberry silk georgette" },
      { label: "Momme", value: "8 / 10 / 12 / 14 / 16 mm (heavy georgette 22 mm)" },
      { label: "Weight", value: "≈35–95 g/m² (1 mm ≈ 4.34 g/m²)" },
      { label: "Width", value: "114 cm / 140 cm" },
      { label: "Finish", value: "Greige (undyed) or dyed to order (standard shade card / custom color)" },
      { label: "Character", value: "Sheer, crinkled texture, flowing drape" },
      { label: "MOQ", value: "Reference MOQ — no fixed minimum; confirmed in the written quotation" },
    ],
    useCases: [
      "Scarves & shawls",
      "Summer dresses & blouses",
      "Flowing, airy garments",
    ],
    faq: [
      {
        q: "What is georgette silk used for?",
        a: "Georgette's sheer, crinkled texture and flowing drape make it the standard choice for scarves, summer dresses, blouses and any airy garment where movement matters.",
      },
      {
        q: "What momme weights does your georgette come in?",
        a: "Georgette is supplied in 8, 10, 12, 14 and 16 momme, with a heavy 22 momme georgette for outerwear. The 8–12 momme range is the classic sheer weight; 14–16 momme gives more body for garments.",
      },
      {
        q: "Is your georgette silk available in color?",
        a: "Yes. Georgette is supplied greige (undyed) or dyed to order — we offer both a standard shade card and custom color matching.",
      },
    ],
  },
  {
    slug: "habotai",
    name: "Habotai Silk",
    title:
      "Habotai Silk: Linings & Shirts",
    h1: "Habotai Silk for Linings & Light Shirts",
    metaDescription:
      "Habotai (pongee/China silk) from Yizhou: 6–16 momme plain-weave mulberry, 114 cm, crisp hand. For linings, scarves, light shirts. B2B bulk supply.",
    introAnswer:
      "Plain-weave mulberry habotai, 6–16 momme, 114 cm — the crisp silk that holds its shape.",
    category: "habotai",
    featured: true,
    keywords: [
      "habotai silk",
      "habotai silk fabric",
      "habotai fabric",
      "silk habotai wholesale",
      "habutai silk",
      "china silk fabric",
      "silk lining fabric",
      "pongee silk",
      "pongee silk fabric",
      "silk pongee wholesale",
      "plain weave silk fabric",
      "silk for linings",
      "8 momme habotai",
      "12 momme habotai",
      "15 momme habotai",
      "crisp silk fabric",
      "Yizhou habotai supplier",
    ],
    body: [
      "Because it is a plain weave with a crisp, slightly firm hand and a fine, even surface, habotai holds its shape where satin would drape away, which means a lining stays put and a light shirt keeps its line instead of collapsing.",
      "Because the range runs 6 to 16 momme — 6–8 mm the classic scarf and lining weight, 10–12 mm for shirts, 14–16 mm firmer for heavier shirts and light outerwear — you order the weight the piece needs, which means a lining is not cut from a shirting weight and a shirt is not cut from a lining weight.",
      "Because it comes in a 114 cm width, the cutting layout is set to one width, which means your pattern maker works to a single width instead of re-laying the marker.",
      "Because it is supplied greige or dyed to order from a standard shade card or your custom color, the finished shade matches your collection, which means the lining color is yours, not whatever the mill had in stock.",
    ],
    image: "/products/pongee.webp",
    imageAlt:
      "Habotai silk fabric (pongee) in a light plain weave with soft pearl sheen for linings and light shirts",
    specs: [
      { label: "Type", value: "Mulberry silk habotai (pongee, plain weave)" },
      { label: "Momme", value: "6 / 8 / 10 / 12 / 14 / 15 / 16 mm" },
      { label: "Weight", value: "≈26–69 g/m² (1 mm ≈ 4.34 g/m²)" },
      { label: "Width", value: "114 cm" },
      { label: "Finish", value: "Greige (undyed) or dyed to order (standard shade card / custom color)" },
      { label: "Character", value: "Crisp, firm hand, even surface" },
      { label: "MOQ", value: "Reference MOQ — no fixed minimum; confirmed in the written quotation" },
    ],
    useCases: [
      "Linings",
      "Scarves",
      "Light shirts & blouses",
    ],
    faq: [
      {
        q: "What is habotai silk used for?",
        a: "Habotai's crisp, firm hand makes it ideal for linings, scarves and light shirts — anywhere a silk that holds its shape is preferred over a liquid drape.",
      },
      {
        q: "Are habotai and pongee the same thing?",
        a: "In today's trade the two names are used interchangeably for the same family of crisp, plain-weave mulberry silk linings. Habotai is the classic lightweight Japanese plain weave (also spelled habutai); pongee once referred to the heavier, ribbed Chinese silks. We list the fabric under habotai and keep pongee as a synonym.",
      },
      {
        q: "What weights does your habotai come in?",
        a: "Habotai is supplied in 6, 8, 10, 12, 14, 15 and 16 momme, in a 114 cm width. The 6–8 momme range is the classic scarf and lining weight, 10–12 momme suits shirts, and 14–16 momme is firmer for heavier shirts and light outerwear.",
      },
      {
        q: "Is your habotai silk available in color?",
        a: "Yes. Habotai is supplied greige (undyed) or dyed to order — we offer both a standard shade card and custom color matching.",
      },
    ],
  },
  {
    slug: "stretch-silk",
    name: "Silk Stretch Satin",
    title:
      "Silk Stretch Satin: 14 to 28mm, 140cm",
    h1: "Silk Stretch Satin for Comfort & Fit",
    metaDescription:
      "Stretch satin from Yizhou: mulberry-spandex satin weave, 14–28 momme, 140 cm, comfort stretch. Luminous face for bridal and eveningwear. B2B.",
    introAnswer:
      "Silk stretch satin, 14–28 momme, 140 cm — the luminous satin face, with stretch that forgives the cut.",
    category: "stretch-silk",
    featured: true,
    keywords: [
      "silk stretch satin",
      "stretch satin fabric",
      "silk spandex satin",
      "silk elastane satin",
      "stretch charmeuse",
      "stretch satin for dresses",
      "satin silk with stretch",
      "silk lycra satin",
      "comfort stretch satin",
      "Yizhou stretch satin supplier",
    ],
    body: [
      "Because the silk content stays dominant — typically around 94% silk with 6% spandex, or 93% silk with 7% spandex — the fabric reads and wears as satin, which means the customer feels silk, not a synthetic stretch cloth with a satin look.",
      "Because the spandex adds stretch and recovery to the satin weave, a fitted dress moves with the body instead of against it, which means the garment forgives the cut — it fits more bodies without a pattern change.",
      "Because the range runs 14 to 28 momme in a 140 cm width, the weight and the width are set for fitted and occasionwear cutting, which means one cloth covers slips, dresses and blouses without switching suppliers.",
      "Because it is supplied greige or dyed to order from a standard shade card or your custom color, the finished shade is developed to your spec, which means the color matches the rest of your satin program instead of arriving as a near-miss.",
    ],
    image: "/products/stretch-silk.webp",
    imageAlt:
      "Silk stretch satin fabric in a soft knit drape with satin sheen and comfort stretch for fitted dresses",
    specs: [
      { label: "Type", value: "Mulberry silk satin + spandex blend" },
      { label: "Weave", value: "Satin (5-end)" },
      { label: "Composition", value: "~94% silk / 6% spandex, or ~93% silk / 7% spandex" },
      { label: "Momme", value: "14 / 16 / 19 / 22 / 25 / 28 mm" },
      { label: "Weight", value: "≈61–122 g/m² (1 mm ≈ 4.34 g/m²)" },
      { label: "Width", value: "140 cm" },
      { label: "Finish", value: "Greige (undyed) or dyed to order (standard shade card / custom color)" },
      { label: "Character", value: "Satin face, comfort stretch, good recovery" },
      { label: "MOQ", value: "Reference MOQ — no fixed minimum; confirmed in the written quotation" },
    ],
    useCases: [
      "Fitted dresses",
      "Slips & occasionwear",
      "Blouses & tops",
      "Comfort-driven apparel",
    ],
    faq: [
      {
        q: "What is silk stretch satin?",
        a: "Silk stretch satin is a satin-weave blend of mulberry silk and spandex, keeping the luminous satin face and fluid drape while adding stretch and recovery for ease of movement.",
      },
      {
        q: "What is the composition of your silk stretch satin?",
        a: "Silk stretch satin is typically around 94% mulberry silk with 6% spandex, or 93% silk with 7% spandex. The silk content stays dominant so the fabric reads and wears as satin, with spandex added only for stretch and recovery.",
      },
      {
        q: "Is your silk stretch satin available in color?",
        a: "Yes. Silk stretch satin is supplied greige (undyed) or dyed to order — we offer both a standard shade card and custom color matching.",
      },
    ],
  },
  {
    slug: "blended-silk",
    name: "Silk Blend (Silk-Cotton / Silk-Linen)",
    title:
      "Silk Blend: Silk-Cotton & Silk-Linen",
    h1: "Silk Blend (Silk-Cotton / Silk-Linen)",
    metaDescription:
      "Blended silk from Yizhou: silk-cotton and silk-linen weaves, 114/140 cm. Cotton or linen comfort with silk's sheen. For shirts and summer wear. B2B.",
    introAnswer:
      "Mulberry silk blended with cotton or linen — silk's sheen, with the breathability of a natural fiber.",
    category: "blended-silk",
    featured: true,
    keywords: [
      "silk cotton blend fabric",
      "silk linen blend fabric",
      "blended silk fabric",
      "silk cotton fabric wholesale",
      "silk linen fabric wholesale",
      "silk blend for shirts",
      "natural fiber blend silk",
      "breathable silk fabric",
      "Yizhou blended silk supplier",
    ],
    body: [
      "Because silk-cotton leans soft and easy-care while silk-linen adds texture and a cool, crisp hand, the blend is chosen by the garment, which means a summer shirt gets linen's cool hand and an everyday blouse gets cotton's easy care — the same silk sheen, two different wears.",
      "Because both silk and cotton are natural, biodegradable fibers, the blend is a more responsible alternative to synthetic mixes, which means a breathable, temperature-regulating cloth that is gentle on the skin, with silk's natural sheen removing the need for a chemical shine finish.",
      "Because the composition and momme are specified by you — tell us the fiber ratio and target momme and we source or develop the blend to that specification — the cloth is built to your spec, which means the balance of lustre, drape and breathability is set by your garment, not by a stock blend.",
      "Because the stated momme reflects the total cloth weight, not pure silk weight, the number you order is the number you cut, which means no surprise when the cloth arrives heavier or lighter than the silk content suggested.",
    ],
    image: "/products/silk-blend.webp",
    imageAlt:
      "Silk blend fabric with a soft matte sheen and fine weave for shirts and summer wear",
    specs: [
      { label: "Type", value: "Mulberry silk blended with cotton or linen" },
      { label: "Blends", value: "Silk-cotton, silk-linen (composition by specification)" },
      { label: "Composition & momme", value: "Specified by the buyer — tell us your fiber ratio and target momme" },
      { label: "Width", value: "114 cm / 140 cm" },
      { label: "Finish", value: "Greige (undyed) or dyed to order (standard shade card / custom color)" },
      { label: "Character", value: "Silk sheen with cotton/linen breathability, temperature-regulating" },
      { label: "MOQ", value: "Reference MOQ — no fixed minimum; confirmed in the written quotation" },
    ],
    useCases: [
      "Shirts & blouses",
      "Dresses & skirts",
      "Summer wear",
      "Scarves & accessories",
      "Bedding & home textiles",
    ],
    faq: [
      {
        q: "What is silk blend fabric?",
        a: "Silk blend combines mulberry silk with cotton or linen, pairing silk's sheen and softness with the breathability and matte comfort of natural fibers — silk-cotton for softness and easy care, silk-linen for texture and a cool, crisp hand.",
      },
      {
        q: "What blend ratios do you offer?",
        a: "We do not fix the ratio up front — you specify the silk/cotton or silk/linen composition and target momme, and we source or develop the blend to that specification. The ratio sets the balance of lustre, drape and breathability.",
      },
      {
        q: "What is silk-cotton fabric used for?",
        a: "Silk-cotton is used across apparel, home textiles and accessories: blouses, dresses, shirts and skirts, scarves and wraps, and high-quality bedding and pillowcases. Higher-cotton blends suit everyday wear, while higher-silk blends suit evening and formal pieces.",
      },
      {
        q: "Is silk blend more sustainable than synthetic blends?",
        a: "Yes. Both silk and cotton are natural, biodegradable fibers, so silk blends reduce reliance on synthetic fibers and decompose more readily. Silk's natural sheen also removes the need for chemical finishing to add shine.",
      },
      {
        q: "Is your silk blend available in color?",
        a: "Yes. Silk blend is supplied greige (undyed) or dyed to order — we offer both a standard shade card and custom color matching.",
      },
    ],
  },
  {
    slug: "dupioni",
    name: "Dupioni Silk",
    title:
      "Greige Silk Dupioni: Gowns & Tailoring",
    h1: "Dupioni Silk for Gowns & Sculptural Tailoring",
    metaDescription:
      "Dupioni silk with signature slub texture from Yizhou: 16/19 momme (up to 22), 114/140 cm. For evening gowns, bridal and structured couture. B2B.",
    introAnswer:
      "Double-cocoon dupioni, 16–19 momme — bold slubs, a sculptural drape, and a two-tone shimmer no solid dye can match.",
    category: "dupioni",
    featured: true,
    keywords: [
      "dupioni silk",
      "douppioni silk",
      "doupion silk",
      "dupion silk",
      "doppione silk",
      "dupioni silk for evening gowns",
      "19 momme dupioni",
      "silk dupioni wholesale",
      "slub silk fabric",
      "dupioni for bridal",
      "textured silk for couture",
      "Yizhou dupioni supplier",
    ],
    body: [
      "Because the weft is an uneven yarn reeled from two or more entangled cocoons, the cloth carries bold, prominent slubs across the grain, which means the texture is the design — a gown reads as dupioni from across the room, not as a plain silk.",
      "Because the warp and weft are often woven in different colors, the cloth carries a natural two-tone iridescence that shifts as it catches light, which means the color changes with movement — a subtle luxury a solid-dyed silk cannot match.",
      "Because it is a tightly woven, crisp silk with exceptional body and a stiff, sculptural drape, a gown holds its shape, which means the silhouette you cut is the silhouette the customer sees — the cloth does the structuring, not the underlining.",
      "Because shrinkage is around 5% and accounted for in cutting, the finished piece measures as cut, which means the size you pattern is the size that arrives — no re-cut after the first wash.",
      "Because 19 momme is the most-requested weight for gowns and bridal, with 16 momme for blouses, linings and softer structured pieces and heavier 21–22 momme on request, you order the weight the garment needs, which means a bridal gown gets the body it needs and a blouse does not arrive over-built.",
    ],
    image: "/products/dupioni2.webp",
    imageAlt:
      "Dupioni silk fabric 19 momme with slub texture for evening gowns and bridal",
    specs: [
      { label: "Type", value: "Dupioni (double-cocoon) mulberry silk" },
      { label: "Momme", value: "16 / 19 mm (up to 21–22 mm)" },
      { label: "Weight", value: "≈69–95 g/m² (1 mm ≈ 4.34 g/m²)" },
      { label: "Width", value: "114 cm / 140 cm" },
      { label: "Texture", value: "Slubbed, textured surface" },
      { label: "Finish", value: "Greige (undyed) or dyed to order (standard shade card / custom color)" },
      { label: "Shrinkage", value: "Approx. 5%" },
      { label: "MOQ", value: "Reference MOQ — no fixed minimum; confirmed in the written quotation" },
    ],
    useCases: [
      "Evening gowns",
      "Bridal & occasion wear",
      "Structured couture",
      "Jackets & tailored pieces",
      "Light home decorating (draperies, cushions, upholstery)",
    ],
    faq: [
      {
        q: "What is dupioni silk used for?",
        a: "Dupioni's slubbed, textured character makes it a favorite for evening gowns, bridal wear and special-occasion garments, as well as light home decorating such as draperies, cushions and upholstery — anywhere the fabric's bold slubs and structured drape are part of the design.",
      },
      {
        q: "Why does dupioni silk have a two-tone, iridescent sheen?",
        a: "Dupioni's iridescence comes from the weave itself: the warp and weft are often spun in different colors, so the fabric shimmers and shifts between two tones as it catches light. It is a natural quality of the fabric, not an applied finish.",
      },
      {
        q: "Are the slubs and irregularities in dupioni a defect?",
        a: "No. Dupioni is woven from uneven double-cocoon threads, so minor variations and irregularities are characteristic of a fine silk yarn. They are a signature of the fabric and should not be treated as defects.",
      },
      {
        q: "Is your dupioni hand-woven or machine-woven?",
        a: "Traditional high-quality dupioni is hand-woven, which adds to its irregular, artisanal character and heavier weight; more affordable versions are machine-woven. Contact our team to confirm the weave for the weight you are sourcing.",
      },
      {
        q: "Is dupioni silk for evening gowns available in color?",
        a: "Yes. Dupioni is supplied greige (undyed) or dyed to order — we offer both a standard shade card and custom color matching, so you get the exact shade your collection needs.",
      },
      {
        q: "What weights does dupioni silk come in?",
        a: "Dupioni is woven in 16 and 19 momme, with heavier 21–22 momme available on request. The 19 momme dupioni is the standard weight for gowns and bridal; the 16 momme weight suits blouses, linings and softer structured pieces.",
      },
    ],
  },
];

export const featuredProducts = products.filter((p) => p.featured);

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
