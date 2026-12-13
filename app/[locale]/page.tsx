import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HomePageContent from "@/components/HomePageContent";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { locale } = await params;

  if (locale !== "en" && locale !== "fr") {
    notFound();
  }

  const isFrench = locale === "fr";
  const pageUrl = `https://persiankittens.ca/${locale}`;
  const title = isFrench
    ? "Chatons Persans à Vendre au Canada | Élevés en Famille"
    : "Persian Kittens for Sale in Canada | Family-Raised Kittens";

  const description = isFrench
    ? "Découvrez nos chatons persans élevés en famille au Canada. Consultez les chatons disponibles, découvrez leur personnalité et leurs soins, puis contactez-nous pour trouver votre compagnon."
    : "Find family-raised Persian kittens for sale in Canada. View available kittens, learn about their care and personalities, and contact Modern Kittens about your new companion.";

  return {
    metadataBase: new URL("https://persiankittens.ca"),
    title: {
      absolute: title,
    },
    description,
    alternates: {
      canonical: pageUrl,
      languages: {
        en: "https://persiankittens.ca/en",
        fr: "https://persiankittens.ca/fr",
        "x-default": "https://persiankittens.ca/en",
      },
    },
    openGraph: {
      title,
      description,
      url: pageUrl,
      siteName: "Modern Kittens",
      type: "website",
      locale: isFrench ? "fr_CA" : "en_CA",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default function HomePage() {
  return <HomePageContent />;
}
