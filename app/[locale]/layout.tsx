import type { Metadata } from "next";
import Script from "next/script";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

type Props = {
  children: React.ReactNode;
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
  const title = isFrench
    ? "Chatons Persans au Canada | Modern Kittens"
    : "Persian Kittens in Canada | Modern Kittens";
  const description = isFrench
    ? "Découvrez nos chatons persans élevés en famille au Canada, leur personnalité, leurs soins et les chatons actuellement disponibles."
    : "Discover family-raised Persian kittens in Canada, their personalities, care information and current availability.";

  return {
    title: {
      default: title,
      template: "%s | Modern Kittens",
    },
    description,
    alternates: {
      canonical: `https://persiankittens.ca/${locale}`,
      languages: {
        en: "https://persiankittens.ca/en",
        fr: "https://persiankittens.ca/fr",
        "x-default": "https://persiankittens.ca/en",
      },
    },
    openGraph: {
      type: "website",
      siteName: "Modern Kittens",
      title,
      description,
      url: `https://persiankittens.ca/${locale}`,
      locale: isFrench ? "fr_CA" : "en_CA",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (locale !== "en" && locale !== "fr") {
    notFound();
  }

  const messages = await getMessages();

  return (
    <NextIntlClientProvider messages={messages}>
      <Header locale={locale as "en" | "fr"} />
      {children}
      <Footer locale={locale as "en" | "fr"} />
      <Script
        id="tawk-to"
        strategy="afterInteractive"
        src="https://embed.tawk.to/6b1dfb193f5e7043e342fe75/1k9mhpnrb"
        charSet="UTF-8"
        crossOrigin="anonymous"
      />
    </NextIntlClientProvider>
  );
}
