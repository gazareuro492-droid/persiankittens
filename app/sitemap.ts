
import type { MetadataRoute } from "next";

const BASE_URL = "https://persiankittens.ca";

const pages = [
  "",
  "/kittens",
  "/breeds",
  "/about",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return pages.flatMap((page) => {
    const englishUrl = `${BASE_URL}/en${page}`;
    const frenchUrl = `${BASE_URL}/fr${page}`;

    return [
      {
        url: englishUrl,
        lastModified,
        alternates: {
          languages: {
            en: englishUrl,
            fr: frenchUrl,
            "x-default": englishUrl,
          },
        },
      },
      {
        url: frenchUrl,
        lastModified,
        alternates: {
          languages: {
            en: englishUrl,
            fr: frenchUrl,
            "x-default": englishUrl,
          },
        },
      },
    ];
  });
}
