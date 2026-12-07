
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

const BASE_URL = "https://persiankittens.ca";

type Props = {
  params: Promise<{ locale: string }>;
};

const persianStyles = [
  {
    name: {
      en: "White Persian Cat",
      fr: "Chat Persan Blanc",
    },
    description: {
      en: "White Persian cats are admired for their beautiful, bright coats and elegant appearance. Regular brushing and gentle grooming help keep their long fur clean, soft and comfortable.",
      fr: "Les chats persans blancs sont appréciés pour leur magnifique pelage clair et leur apparence élégante. Un brossage régulier et un toilettage doux aident à garder leur longue fourrure propre et soyeuse.",
    },
    image: "/images/hero-kitten666.jpg",
  },
  {
    name: {
      en: "Cream Persian Cat",
      fr: "Chat Persan Crème",
    },
    description: {
      en: "Cream Persian cats have a soft, warm coat colour that gives them a gentle and charming appearance. Their long coat benefits from regular brushing and attentive care.",
      fr: "Les chats persans crème possèdent une robe douce et chaleureuse qui leur donne une apparence charmante. Leur long pelage demande un brossage régulier et des soins attentifs.",
    },
    image: "/images/hero-kitten11.jpg",
  },
  {
    name: {
      en: "Bi-Color Persian Cat",
      fr: "Chat Persan Bicolore",
    },
    description: {
      en: "Bi-color Persian cats have a combination of white and another coat colour. Their individual patterns make each cat distinctive and beautiful.",
      fr: "Les chats persans bicolores présentent une combinaison de blanc et d'une autre couleur. Leurs motifs uniques rendent chaque chat distinctif et magnifique.",
    },
    image: "/images/hero-kitten5555.jpg",
  },
];

const additionalColours = {
  en: [
    {
      name: "Black Persian Cats",
      description:
        "Black Persian cats have a dark, striking coat. Regular grooming helps keep their long fur clean and in good condition.",
    },
    {
      name: "Blue Persian Cats",
      description:
        "Blue Persian cats have a soft grey-blue coat. This distinctive colour is a recognised variation in Persian cats.",
    },
    {
      name: "Red Persian Cats",
      description:
        "Red Persian cats have warm reddish or orange-toned coats. Their colour can vary in depth and appearance.",
    },
    {
      name: "Brown Persian Cats",
      description:
        "Brown Persian cats have warm brown-toned colouring. The exact appearance of the coat can vary between individual cats.",
    },
  ],
  fr: [
    {
      name: "Chats persans noirs",
      description:
        "Les chats persans noirs possèdent une robe foncée et remarquable. Un toilettage régulier aide à garder leur long pelage propre et bien entretenu.",
    },
    {
      name: "Chats persans bleus",
      description:
        "Les chats persans bleus présentent une robe gris-bleu douce. Cette couleur distinctive fait partie des variations reconnues chez le chat persan.",
    },
    {
      name: "Chats persans roux",
      description:
        "Les chats persans roux ont un pelage aux tons rougeâtres ou orangés. L'intensité de la couleur peut varier d'un chat à l'autre.",
    },
    {
      name: "Chats persans bruns",
      description:
        "Les chats persans bruns présentent des nuances chaleureuses de brun. L'apparence exacte de leur robe peut varier selon chaque chat.",
    },
  ],
};

const faqs = {
  en: [
    {
      question: "What colours do Persian cats come in?",
      answer:
        "Persian cats come in a variety of coat colours and patterns, including white, cream, black, blue, red and bi-colour combinations. Each coat has its own distinctive appearance.",
    },
    {
      question: "Are cream Persian cats different from white Persian cats?",
      answer:
        "Yes. Cream Persian cats have a warm, pale cream-coloured coat, while white Persian cats have a predominantly white coat. Both are colour variations of the Persian breed.",
    },
    {
      question: "Do Persian cats come in brown?",
      answer:
        "Persian cats can have brown-toned coat colours and patterns. The appearance and shade of an individual cat's coat can vary.",
    },
    {
      question: "Do Persian cats need regular grooming?",
      answer:
        "Yes. Persian cats have long coats that benefit from regular brushing to help prevent tangles and mats. Their eyes and facial area may also need gentle, regular cleaning.",
    },
    {
      question: "Are Persian cats suitable as family companions?",
      answer:
        "Persian cats can make affectionate family companions. Every cat has an individual personality, so it is important to provide a calm, caring environment and give them time and attention.",
    },
    {
      question: "Where can I see available Persian kittens in Canada?",
      answer:
        "You can visit our available kittens page to see the Persian kittens currently listed by Modern Kittens. Availability can change, so contact us for the latest information.",
    },
  ],
  fr: [
    {
      question: "Quelles sont les couleurs des chats persans ?",
      answer:
        "Les chats persans présentent différentes couleurs et robes, notamment le blanc, le crème, le noir, le bleu, le roux et les combinaisons bicolores. Chaque robe possède son propre charme.",
    },
    {
      question: "Quelle est la différence entre un chat persan crème et un chat persan blanc ?",
      answer:
        "Le chat persan crème possède un pelage d'une teinte crème douce et chaleureuse, tandis que le chat persan blanc présente une robe principalement blanche. Ce sont deux variations de couleur de la même race.",
    },
    {
      question: "Les chats persans peuvent-ils être bruns ?",
      answer:
        "Les chats persans peuvent présenter des robes et des motifs dans des tons bruns. L'apparence et la nuance du pelage varient selon chaque chat.",
    },
    {
      question: "Les chats persans ont-ils besoin d'un toilettage régulier ?",
      answer:
        "Oui. Leur long pelage nécessite un brossage régulier afin de limiter les nœuds. Leurs yeux et leur visage peuvent également nécessiter un nettoyage doux et régulier.",
    },
    {
      question: "Les chats persans sont-ils de bons compagnons pour une famille ?",
      answer:
        "Les chats persans peuvent être d'affectueux compagnons pour une famille. Chaque chat possède sa propre personnalité. Il est important de lui offrir un environnement calme, attentionné et adapté à ses besoins.",
    },
    {
      question: "Où voir les chatons persans disponibles au Canada ?",
      answer:
        "Consultez notre page des chatons disponibles pour découvrir ceux qui sont actuellement présentés par Modern Kittens. Les disponibilités peuvent changer ; contactez-nous pour obtenir les informations les plus récentes.",
    },
  ],
};

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { locale } = await params;

  if (locale !== "en" && locale !== "fr") {
    notFound();
  }

  const isFrench = locale === "fr";
  const pageUrl = `${BASE_URL}/${locale}/breeds`;

  const title = isFrench
    ? "Couleurs du Chat Persan et Soins au Canada | Modern Kittens"
    : "Persian Cat Colours and Colors in Canada | Modern Kittens";

  const description = isFrench
    ? "Découvrez les couleurs du chat persan au Canada : persans blancs, crème, noirs, bleus, roux et bruns. Apprenez-en plus sur cette race, son pelage et ses soins."
    : "Explore Persian cat colours and colors in Canada, including white, cream, black, blue, red and brown Persian cats. Learn about coat patterns, breed characteristics and care with Modern Kittens.";

  return {
    title: {
      absolute: title,
    },
    description,
    alternates: {
      canonical: pageUrl,
      languages: {
        en: `${BASE_URL}/en/breeds`,
        fr: `${BASE_URL}/fr/breeds`,
        "x-default": `${BASE_URL}/en/breeds`,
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

export default async function BreedsPage({ params }: Props) {
  const { locale } = await params;

  if (locale !== "en" && locale !== "fr") {
    notFound();
  }

  const isFrench = locale === "fr";
  const pageFaqs = isFrench ? faqs.fr : faqs.en;
  const colourDetails = isFrench
    ? additionalColours.fr
    : additionalColours.en;

  return (
    <main className="min-h-screen bg-[#FAF8F3] text-[#294235]">
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9B8055]">
            {isFrench ? "Notre spécialité" : "Our specialty"}
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">
            {isFrench
              ? "La race du chat persan : couleurs et caractéristiques"
              : "Persian Cat Breed: Colours and Characteristics"}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-[#6C716B] sm:text-lg">
            {isFrench
              ? "Le chat persan est apprécié pour son long pelage, son visage expressif et son apparence élégante. Découvrez les différentes couleurs de chats persans, leurs caractéristiques et les soins nécessaires pour leur bien-être."
              : "Persian cats are loved for their long coats, expressive faces and elegant appearance. Discover different Persian cat colours and colors, learn about the characteristics of this popular breed and explore the care they need to thrive."}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href={`/${locale}/contact`}
              className="inline-flex items-center rounded-full bg-[#294235] px-7 py-3.5 text-sm font-medium text-white transition hover:bg-[#3B5848]"
            >
              {isFrench ? "Nous contacter" : "Make an inquiry"} →
            </Link>

            <Link
              href={`/${locale}/kittens`}
              className="inline-flex items-center rounded-full border border-[#D8D1C4] px-7 py-3.5 text-sm font-medium transition hover:bg-white"
            >
              {isFrench ? "Voir les chatons" : "View available kittens"}
            </Link>
          </div>
        </div>
      </section>

      {/* Breed introduction */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="grid gap-10 rounded-3xl border border-[#E9E4DA] bg-white p-6 sm:p-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9B8055]">
              {isFrench ? "La race persane" : "The Persian breed"}
            </p>

            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
              {isFrench
                ? "Une beauté tout en douceur"
                : "The beauty of Persian cats"}
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#6C716B]">
              {isFrench
                ? "Le chat persan est une race connue pour son long pelage, sa tête arrondie et son expression douce. Les chats persans peuvent avoir différentes couleurs de robe, notamment le blanc, le crème et les motifs bicolores. Chaque chat possède sa propre personnalité. Un brossage fréquent et des soins adaptés sont essentiels à son bien-être."
                : "The Persian cat is a well-known breed recognised for its long coat, rounded features and sweet expression. Persian cats come in different coat colours, including white, cream and bi-colour patterns. Every cat has an individual personality. Frequent brushing and appropriate everyday care are important for their wellbeing."}
            </p>

            <ul className="mt-6 space-y-3 text-sm leading-6 text-[#53685B]">
              <li>
                ♡ {isFrench ? "Pelage long et soyeux" : "Long, luxurious coat"}
              </li>
              <li>
                ♡{" "}
                {isFrench
                  ? "Différentes couleurs et motifs de robe"
                  : "Different coat colours and patterns"}
              </li>
              <li>
                ♡{" "}
                {isFrench
                  ? "Personnalité propre à chaque chat"
                  : "An individual personality in every cat"}
              </li>
              <li>
                ♡{" "}
                {isFrench
                  ? "Brossage et toilettage réguliers"
                  : "Regular brushing and grooming"}
              </li>
            </ul>
          </div>

          <div className="overflow-hidden rounded-2xl bg-[#EDE5D8]">
            <img
              src="/images/hero-kitten1.jpeg"
              alt={
                isFrench
                  ? "Chaton persan à poil long"
                  : "Persian kitten with a beautiful long coat"
              }
              className="h-72 w-full object-cover sm:h-[420px]"
            />
          </div>
        </div>
      </section>

      {/* Persian coat colours */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9B8055]">
            {isFrench ? "Couleurs et robes" : "Persian cat coat colours"}
          </p>

          <h2 className="mt-4 text-3xl font-semibold sm:text-5xl">
            {isFrench
              ? "Les différentes couleurs du chat persan"
              : "Popular Persian Cat Colours and Colors"}
          </h2>

          <p className="mt-5 text-sm leading-7 text-[#6C716B]">
            {isFrench
              ? "Les chats persans existent dans une grande variété de couleurs et de motifs. Voici quelques exemples de robes que l'on peut retrouver chez cette race."
              : "Persian cats are known for their variety of coat colours and patterns. Whether you search for Persian cat colours or Persian cat colors, these examples introduce some of the beautiful coats found in this breed."}
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {persianStyles.map((style) => (
            <article
              key={style.name.en}
              className="overflow-hidden rounded-3xl border border-[#E9E4DA] bg-white transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="overflow-hidden bg-[#EDE5D8]">
                <img
                  src={style.image}
                  alt={
                    isFrench
                      ? `Chat persan : ${style.name.fr}, exemple de couleur de robe`
                      : `${style.name.en}, Persian cat coat colour example`
                  }
                  className="h-64 w-full object-cover"
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold">
                  {isFrench ? style.name.fr : style.name.en}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#6C716B]">
                  {isFrench
                    ? style.description.fr
                    : style.description.en}
                </p>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-5 text-xs leading-6 text-[#777A73]">
          {isFrench
            ? "Ces exemples présentent des couleurs de robe, et non des races distinctes ni des chatons actuellement disponibles."
            : "These are coat colour examples, not separate breeds or confirmation of currently available kittens."}
        </p>
      </section>

      {/* More Persian cat colours */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9B8055]">
            {isFrench ? "Autres couleurs de robe" : "More Persian cat colours"}
          </p>

          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
            {isFrench
              ? "D'autres couleurs de chats persans"
              : "Other Persian Cat Colours and Patterns"}
          </h2>

          <p className="mt-5 text-sm leading-8 text-[#6C716B]">
            {isFrench
              ? "En plus des robes blanches, crème et bicolores, les chats persans peuvent présenter plusieurs autres couleurs. La teinte et l'apparence du pelage varient selon chaque chat."
              : "Beyond white, cream and bi-colour coats, Persian cats can have several other colours and patterns. People researching Persian kitten colours may also come across black, blue, red and brown Persian cats. Each individual coat has its own appearance."}
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {colourDetails.map((colour) => (
            <article
              key={colour.name}
              className="rounded-2xl border border-[#E9E4DA] bg-white p-6"
            >
              <h3 className="text-lg font-semibold">{colour.name}</h3>
              <p className="mt-3 text-sm leading-7 text-[#6C716B]">
                {colour.description}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-5 text-xs leading-6 text-[#777A73]">
          {isFrench
            ? "Les couleurs présentées sont des exemples généraux de robes persanes. Elles ne signifient pas que des chatons de ces couleurs sont actuellement disponibles chez Modern Kittens."
            : "These are general examples of Persian coat colours. They do not indicate that kittens in these colours are currently available from Modern Kittens."}
        </p>
      </section>

      {/* Persian cat care */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9B8055]">
            {isFrench ? "Soins quotidiens" : "Everyday care"}
          </p>

          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
            {isFrench
              ? "Comment prendre soin d'un chat persan ?"
              : "How to Care for a Persian Cat"}
          </h2>

          <p className="mt-5 text-sm leading-8 text-[#6C716B]">
            {isFrench
              ? "Le magnifique pelage du chat persan demande une attention régulière. Un environnement propre, une alimentation adaptée, un brossage fréquent et des visites vétérinaires contribuent à son bien-être."
              : "A Persian cat's beautiful long coat needs regular attention. A clean environment, appropriate nutrition, frequent brushing and routine veterinary care all contribute to a cat's wellbeing."}
          </p>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#E9E4DA] bg-white p-6">
              <h3 className="text-lg font-semibold">
                {isFrench ? "Brossage régulier" : "Regular brushing"}
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#6C716B]">
                {isFrench
                  ? "Brossez régulièrement le pelage pour limiter les nœuds et garder la fourrure confortable."
                  : "Brush the coat regularly to help prevent tangles and keep the fur clean and comfortable."}
              </p>
            </div>

            <div className="rounded-2xl border border-[#E9E4DA] bg-white p-6">
              <h3 className="text-lg font-semibold">
                {isFrench ? "Soins des yeux" : "Eye care"}
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#6C716B]">
                {isFrench
                  ? "Un nettoyage doux et régulier autour des yeux peut aider à garder le visage propre."
                  : "Gentle, regular cleaning around the eyes can help keep the facial area clean."}
              </p>
            </div>

            <div className="rounded-2xl border border-[#E9E4DA] bg-white p-6">
              <h3 className="text-lg font-semibold">
                {isFrench ? "Alimentation adaptée" : "Appropriate nutrition"}
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#6C716B]">
                {isFrench
                  ? "Offrez une alimentation complète et adaptée à l'âge et aux besoins de votre chat."
                  : "Provide a complete diet suited to your cat's age and individual nutritional needs."}
              </p>
            </div>

            <div className="rounded-2xl border border-[#E9E4DA] bg-white p-6">
              <h3 className="text-lg font-semibold">
                {isFrench ? "Suivi vétérinaire" : "Veterinary care"}
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#6C716B]">
                {isFrench
                  ? "Des visites vétérinaires régulières permettent de suivre la santé et le bien-être de votre compagnon."
                  : "Routine veterinary visits help monitor your cat's health and overall wellbeing."}
              </p>
            </div>
          </div>

          <div className="mt-8">
            <Link
              href={`/${locale}/about`}
              className="text-sm font-semibold text-[#294235] underline underline-offset-4 hover:text-[#9B8055]"
            >
              {isFrench
                ? "Découvrez notre histoire et nos pratiques de soins"
                : "Learn about our family and kitten care"}
              {" →"}
            </Link>
          </div>
        </div>
      </section>

      {/* Frequently asked questions */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9B8055]">
            {isFrench ? "Questions fréquentes" : "Frequently asked questions"}
          </p>

          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
            {isFrench
              ? "Questions sur les chats persans"
              : "Persian Cat Questions and Answers"}
          </h2>

          <div className="mt-8 divide-y divide-[#E9E4DA] border-y border-[#E9E4DA]">
            {pageFaqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold">
                  {faq.question}
                  <span className="shrink-0 text-xl text-[#9B8055] transition group-open:rotate-45">
                    +
                  </span>
                </summary>

                <p className="mt-4 text-sm leading-7 text-[#6C716B]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Available kittens link */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="rounded-3xl bg-[#294235] px-6 py-12 text-center text-white sm:px-12 sm:py-16">
          <h2 className="text-3xl font-semibold sm:text-4xl">
            {isFrench
              ? "Vous recherchez un chaton persan ?"
              : "Looking for a Persian kitten?"}
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/75">
            {isFrench
              ? "Découvrez les chatons présentés par Modern Kittens ou contactez-nous pour poser vos questions sur leurs soins et leur disponibilité."
              : "Explore the kittens listed by Modern Kittens or contact us with questions about their care and availability."}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href={`/${locale}/kittens`}
              className="inline-flex rounded-full bg-white px-7 py-3.5 text-sm font-medium text-[#294235] transition hover:bg-[#F0E9DD]"
            >
              {isFrench ? "Voir les chatons" : "View available kittens"} →
            </Link>

            <Link
              href={`/${locale}/contact`}
              className="inline-flex rounded-full border border-white/50 px-7 py-3.5 text-sm font-medium text-white transition hover:bg-white/10"
            >
              {isFrench ? "Nous contacter" : "Contact us"}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
