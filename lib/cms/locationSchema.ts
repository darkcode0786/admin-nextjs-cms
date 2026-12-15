const SITE = "https://drmonadahiya.com";
const CLINIC_ID = SITE;
const PHYSICIAN_ID = `${SITE}/#physician`;

const CLINIC = {
  name: "Little Angel IVF — Dr. Mona Dahiya",
  phone: "+91-92679-82924",
  street: "3rd Floor, K-06, above FirstCry, Baraula, Sector 49",
  state: "UP",
  pin: "201301",
};

function practiceGraph(input: {
  pageUrl: string;
  title: string;
  description: string;
  area: string;
  city: string;
  sectionName: string;
  sectionUrl: string;
  crumbName: string;
}) {
  const area = input.area.trim() || input.city.trim() || "Noida";
  const city = input.city.trim() || "Noida";
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": `${input.pageUrl}/#webpage`,
        url: input.pageUrl,
        name: input.title,
        description: input.description,
        about: {
          "@type": "MedicalSpecialty",
          name: "Reproductive Endocrinology and Infertility",
        },
        mainEntity: { "@id": PHYSICIAN_ID },
        mentions: { "@id": CLINIC_ID },
      },
      {
        "@type": "Physician",
        "@id": PHYSICIAN_ID,
        name: "Dr. Mona Dahiya",
        url: `${SITE}/`,
        medicalSpecialty: ["Gynecologic", "Obstetric", "Reproductive Endocrinology and Infertility"],
        worksFor: { "@id": CLINIC_ID },
        areaServed: [
          { "@type": "Place", name: area },
          { "@type": "City", name: city },
        ],
      },
      {
        "@type": "MedicalClinic",
        "@id": CLINIC_ID,
        name: CLINIC.name,
        url: `${SITE}/`,
        telephone: CLINIC.phone,
        medicalSpecialty: "Reproductive Endocrinology and Infertility",
        address: {
          "@type": "PostalAddress",
          streetAddress: CLINIC.street,
          addressLocality: city,
          addressRegion: CLINIC.state,
          postalCode: CLINIC.pin,
          addressCountry: "IN",
        },
        areaServed: { "@type": "Place", name: area },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${input.pageUrl}/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: input.sectionName, item: input.sectionUrl },
          { "@type": "ListItem", position: 3, name: input.crumbName, item: input.pageUrl },
        ],
      },
    ],
  };
}

export function buildLocationSchema(input: {
  slug: string;
  title: string;
  description: string;
  area: string;
  city: string;
}) {
  const area = input.area.trim() || input.city.trim() || "Noida";
  const city = input.city.trim() || "Noida";
  return practiceGraph({
    pageUrl: `${SITE}/location/${input.slug}`,
    title: input.title,
    description: input.description,
    area,
    city,
    sectionName: "Locations",
    sectionUrl: `${SITE}/location`,
    crumbName: area,
  });
}

export function locationSchemaMarkup(input: {
  slug: string;
  title: string;
  description: string;
  area: string;
  city: string;
}) {
  return JSON.stringify(buildLocationSchema(input), null, 2);
}
