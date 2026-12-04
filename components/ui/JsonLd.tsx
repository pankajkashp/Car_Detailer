import { brand, contact } from "@/content/site";
import { siteUrl } from "@/lib/site";

export default function JsonLd() {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "AutoBodyShop",
    name: brand.full,
    description: brand.description,
    url: siteUrl,
    image: `${siteUrl}/opengraph-image.jpg`,
    logo: `${siteUrl}/brand/logo-512.png`,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "10:00",
        closes: "19:00",
      },
    ],
  };
  if (!contact.isPlaceholder) {
    data.telephone = contact.phone;
    data.address = { "@type": "PostalAddress", streetAddress: contact.address, addressLocality: contact.city };
  }
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
