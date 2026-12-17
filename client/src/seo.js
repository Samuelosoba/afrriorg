// Per-page search metadata. Used at build time (scripts/prerender.mjs writes these
// tags into each page's static HTML) and in the browser (RouteEffects swaps them on
// client-side navigation), so both always agree. Facts here must match site content.
import logo from "./assets/afrilogo.webp";
import { summerSchoolUrl, team } from "./data/content";

export const SITE_URL = "https://www.africarii.org";
const BRAND = "Africa-RII";
const ORG_NAME = "Africa-Rural Interventions Initiative";
const DEFAULT_IMAGE = "/og-image.jpg";
const EMAIL = "hello@africarii.org";
const ORG_ID = SITE_URL + "/#organization";
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const YEAR = /^\d{4}$/;

const pages = {
  "/": {
    title: "Africa-RII | Rural Education NGO in Oyo State, Nigeria",
    description:
      "Africa-Rural Interventions Initiative is a Nigerian NGO in Ilora, Oyo State, running free summer schools, scholarships, skills training and health awareness.",
  },
  "/about": {
    crumb: "About",
    title: "About Africa-RII | A Nigerian NGO Since 2012",
    description:
      "Founded in 2012 through Train A Child Today, Africa-RII works with rural communities in Ilora, Oyo State, Nigeria on education, skills and mentorship.",
  },
  "/programs": {
    crumb: "Programmes",
    title: "Our Programmes in Oyo State, Nigeria | Africa-RII",
    description:
      "Explore Africa-RII's five programme areas: rural education, the Ilora Community Resource Centre, health awareness, girls' mentorship and digital skills.",
  },
  "/impact": {
    crumb: "Impact",
    title: "Our Impact in Ilora, Oyo State | Africa-RII",
    description:
      "How Africa-RII's work has grown since 2012, from school supplies for rural students to free summer schools and a community resource centre in Ilora.",
  },
  "/stories": {
    crumb: "Stories",
    title: "Summer School Stories & Reports | Africa-RII",
    description:
      "Read Africa-RII's community journal: Summer School stories, photographs and reports from Ilora, Oyo State, since the first free edition in 2019.",
  },
  "/get-involved": {
    crumb: "Get involved",
    title: "Get Involved with a Nigerian NGO | Africa-RII",
    description:
      "Support rural education in Nigeria: donate, volunteer your skills or partner with Africa-RII on education, empowerment and community development.",
  },
  "/donate": {
    crumb: "Donate",
    title: "Donate to a Nigerian NGO | Africa-RII",
    description:
      "Give a secure one-time donation through Paystack to support Africa-RII's free summer school, scholarships and skills training in Ilora, Oyo State.",
  },
  "/volunteer": {
    crumb: "Volunteer",
    title: "Volunteer with an NGO in Nigeria | Africa-RII",
    description:
      "Share your time and skills with Africa-RII's community-led education and empowerment work in Ilora, Oyo State, Nigeria. Tell us how you'd like to help.",
  },
  "/partner": {
    crumb: "Partner",
    title: "Partner with an NGO in Nigeria | Africa-RII",
    description:
      "Work with Africa-RII on education, empowerment and community development in Oyo State, Nigeria. Tell us about your organisation and goals.",
  },
  "/contact": {
    crumb: "Contact",
    title: "Contact Africa-RII | NGO in Ilora, Oyo State, Nigeria",
    description:
      "Email hello@africarii.org or arrange a visit to the Africa-RII Community Resource Centre in Ilora, Oyo State. Ask about programmes, volunteering or giving.",
  },
};

// Hand-written metadata for known programme areas; new ones added in the
// dashboard fall back to their own title and intro.
const categoryPages = {
  education: {
    title: "Rural Education Programmes in Nigeria | Africa-RII",
    description:
      "Train A Child Today, Àjùmòbí Scholarships and a free summer school: Africa-RII's rural education work in Ilora, Oyo State, Nigeria.",
  },
  "community-resource-centre": {
    title: "Community Resource Centre in Ilora, Oyo State | Africa-RII",
    description:
      "A community learning space in Ilora, Oyo State, offering reading and book lending, computer learning, vocational workshops and mentorship.",
  },
  "community-health": {
    title: "Community Health Awareness in Nigeria | Africa-RII",
    description:
      "LifeLine combines female-health education with fundraising for urgent healthcare needs, as part of Africa-RII's community work in Nigeria.",
  },
  "women-and-girls": {
    title: "Mentorship for Girls & Young Women in Nigeria | Africa-RII",
    description:
      "Sisters' Club connects reading, writing, mentorship, leadership and digital access for girls and young women at Africa-RII in Ilora, Oyo State.",
  },
  innovation: {
    title: "Computer & IT Skills for Young People | Africa-RII",
    description:
      "Africa-RII's innovation and social enterprise work connects young people in Ilora, Oyo State, with digital learning and practical computer skills.",
  },
};

const programPages = {
  tact: {
    title: "Train A Child Today (TACT) | Africa-RII Nigeria",
    description:
      "Train A Child Today began Africa-RII's work in 2012 by providing school supplies to rural students in Nigeria, the foundation of its education work.",
  },
  ajumobi: {
    title: "Àjùmòbí Scholarships for Nigerian Students | Africa-RII",
    description:
      "Àjùmòbí Scholarships cover entrance-exam fees, tuition, learning materials and mentorship, with 7 awardees in the 2024 pilot and 37 in 2025.",
  },
  "summer-school": {
    title: "Free Summer School in Ilora, Oyo State | Africa-RII",
    description:
      "Africa-RII's free four-week summer school in Ilora, Oyo State, combines classroom learning, meals and extracurricular activities. 190 learners in 2025.",
  },
  crc: {
    title: "Community Resource Centre, Ilora | Africa-RII",
    description:
      "Opened in 2021 in a former family home in Ilora, Oyo State, the centre offers reading and book lending, vocational workshops and computer learning.",
  },
  "skills-acquisition": {
    title: "Free Skills Acquisition Training in Ilora | Africa-RII",
    description:
      "Free vocational and digital workshops for young people and women in Ilora, Oyo State: tie-dye, resin jewellery, soap making, beads, Adire and more.",
  },
  lifeline: {
    title: "LifeLine Community Health Programme | Africa-RII",
    description:
      "LifeLine offers female-health education and helps fund urgent healthcare needs, giving young women a stigma-free space to discuss health questions.",
  },
  "sisters-club": {
    title: "Sisters' Club: Mentorship for Girls in Nigeria | Africa-RII",
    description:
      "Sisters' Club brings girls and young women together for reading, discussion, writing, mentorship, leadership and digital access in Ilora, Oyo State.",
  },
  "computer-and-it": {
    title: "Computer & IT Learning for Young People | Africa-RII",
    description:
      "Digital learning and practical computer skills for young people through Africa-RII's Computer & IT programme in Ilora, Oyo State, Nigeria.",
  },
};

const notFound = {
  title: "Page not found | Africa-RII",
  description:
    "This page isn't available. Explore Africa-RII's programmes in Ilora, Oyo State, or return to the home page.",
  robots: "noindex",
};

function clamp(text, max) {
  const value = String(text || "")
    .replace(/\s+/g, " ")
    .trim();
  if (value.length <= max) return value;
  const cut = value.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:.-]+$/, "") + "…";
}

function branded(title) {
  const full = title + " | " + BRAND;
  return full.length <= 60 ? full : clamp(title, 60);
}

export function absoluteUrl(url) {
  try {
    return new URL(url || DEFAULT_IMAGE, SITE_URL).href;
  } catch {
    return SITE_URL + DEFAULT_IMAGE;
  }
}

function imageOf(item) {
  const src = item?.image || item?.photos?.[0]?.src;
  return typeof src === "string" && /^(https:\/\/|\/(?!\/))/.test(src)
    ? src
    : undefined;
}

function breadcrumbs(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map(
      (item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: SITE_URL + item.path,
      }),
    ),
  };
}

const publisher = {
  "@type": "NGO",
  "@id": ORG_ID,
  name: ORG_NAME,
  logo: { "@type": "ImageObject", url: absoluteUrl(logo) },
};

function organizationGraph() {
  const founder = team.find((person) => person.role === "Founder");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "NGO",
        "@id": ORG_ID,
        name: ORG_NAME,
        alternateName: BRAND,
        url: SITE_URL + "/",
        logo: { "@type": "ImageObject", url: absoluteUrl(logo) },
        image: absoluteUrl(DEFAULT_IMAGE),
        description: pages["/"].description,
        email: EMAIL,
        foundingDate: "2012",
        ...(founder && {
          founder: { "@type": "Person", name: founder.name },
        }),
        address: {
          "@type": "PostalAddress",
          addressLocality: "Ilora",
          addressRegion: "Oyo State",
          addressCountry: "NG",
        },
        location: {
          "@type": "Place",
          name: "Africa-RII Community Resource Centre",
          address: {
            "@type": "PostalAddress",
            streetAddress: "5 First Baptist Church Cemetery Road, Oke-gege",
            addressLocality: "Ilora",
            addressRegion: "Oyo State",
            addressCountry: "NG",
          },
        },
        areaServed: { "@type": "Country", name: "Nigeria" },
        knowsAbout: [
          "Rural education",
          "Summer schools",
          "Scholarships",
          "Skills acquisition",
          "Community health awareness",
          "Mentorship for girls and young women",
          "Digital skills",
        ],
      },
      {
        "@type": "WebSite",
        "@id": SITE_URL + "/#website",
        url: SITE_URL + "/",
        name: BRAND,
        alternateName: ORG_NAME,
        inLanguage: "en",
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}

function page(path, meta, extra = {}) {
  return {
    canonical: SITE_URL + (path === "/" ? "/" : path),
    type: "website",
    ...meta,
    ...extra,
    image: absoluteUrl(extra.image),
  };
}

export function normalizePath(pathname) {
  const path = (pathname || "/").split(/[?#]/)[0].replace(/\/+$/, "");
  return path || "/";
}

export function getSeo(pathname, { categories = [], stories = [] } = {}) {
  const path = normalizePath(pathname);
  if (path === "/admin" || path.startsWith("/admin/"))
    return { ...notFound, title: "Admin | Africa-RII", image: absoluteUrl() };
  if (path === "/")
    return page(path, pages[path], { jsonLd: [organizationGraph()] });
  if (pages[path])
    return page(path, pages[path], {
      jsonLd: [breadcrumbs([{ name: pages[path].crumb, path }])],
    });

  const parts = path.split("/").slice(1);
  const programmes = { name: "Programmes", path: "/programs" };
  if (parts[0] === "programs") {
    const category = categories.find((c) => c.slug === parts[1]);
    if (category && parts.length === 2)
      return page(
        path,
        categoryPages[category.slug] || {
          title: branded(category.title),
          description: clamp(category.intro || category.description, 155),
        },
        {
          image: imageOf(category),
          jsonLd: [breadcrumbs([programmes, { name: category.title, path }])],
        },
      );
    const program = category?.programs?.find((p) => p.slug === parts[2]);
    if (program && parts.length === 3)
      return page(
        path,
        programPages[program.slug] || {
          title: branded(program.title),
          description: clamp(program.summary || program.paragraphs?.[0], 155),
        },
        {
          image: imageOf(program) || imageOf(category),
          jsonLd: [
            breadcrumbs([
              programmes,
              { name: category.title, path: "/programs/" + category.slug },
              { name: program.title, path },
            ]),
          ],
        },
      );
    const story =
      path.startsWith(summerSchoolUrl + "/") &&
      parts.length === 4 &&
      stories.find((s) => String(s.year) === parts[3]);
    if (story) {
      const headline = "Summer School " + story.year + ": " + story.title;
      const description = clamp(story.subtitle, 155);
      const image = absoluteUrl(imageOf(story));
      const title =
        headline.length <= 60
          ? headline
          : "Summer School " + story.year + " | " + BRAND;
      return page(
        path,
        { title, description },
        {
          type: "article",
          image: imageOf(story),
          jsonLd: [
            breadcrumbs([
              programmes,
              { name: "Summer School", path: summerSchoolUrl },
              { name: "Summer School " + story.year, path },
            ]),
            {
              "@context": "https://schema.org",
              "@type": "Article",
              headline: clamp(headline, 110),
              description,
              image: [image],
              inLanguage: "en",
              mainEntityOfPage: SITE_URL + path,
              author: { "@type": "NGO", name: ORG_NAME, url: SITE_URL + "/" },
              publisher,
              about: {
                "@type": "Thing",
                name: "Africa-RII Summer School, Ilora, Oyo State",
              },
            },
          ],
        },
      );
    }
  }
  return { ...notFound, image: absoluteUrl() };
}

// Every URL that should be prerendered and listed in the sitemap.
export function indexablePaths({ categories = [], stories = [] } = {}) {
  const paths = new Set(Object.keys(pages));
  for (const category of categories) {
    if (!SLUG.test(category.slug || "")) continue;
    paths.add("/programs/" + category.slug);
    for (const program of category.programs || [])
      if (SLUG.test(program.slug || ""))
        paths.add("/programs/" + category.slug + "/" + program.slug);
  }
  for (const story of stories)
    if (YEAR.test(String(story.year)))
      paths.add(summerSchoolUrl + "/" + story.year);
  return [...paths];
}

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export function headTags(seo) {
  const meta = (attr, key, value) =>
    `<meta data-seo ${attr}="${key}" content="${escapeHtml(value)}">`;
  const tags = [
    `<title data-seo>${escapeHtml(seo.title)}</title>`,
    meta("name", "description", seo.description),
  ];
  if (seo.robots) tags.push(meta("name", "robots", seo.robots));
  if (seo.canonical)
    tags.push(
      `<link data-seo rel="canonical" href="${escapeHtml(seo.canonical)}">`,
      meta("property", "og:url", seo.canonical),
    );
  tags.push(
    meta("property", "og:type", seo.type || "website"),
    meta("property", "og:site_name", BRAND),
    meta("property", "og:title", seo.title),
    meta("property", "og:description", seo.description),
    meta("property", "og:image", seo.image || absoluteUrl()),
    meta("name", "twitter:card", "summary_large_image"),
  );
  for (const data of seo.jsonLd || [])
    tags.push(
      `<script data-seo type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`,
    );
  return tags.join("\n    ");
}

export function applySeo(seo) {
  const head = document.head;
  head.querySelectorAll("[data-seo]").forEach((node) => node.remove());
  const template = document.createElement("template");
  template.innerHTML = headTags(seo);
  head.append(template.content);
}
