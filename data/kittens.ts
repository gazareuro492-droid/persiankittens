
export type Kitten = {
  id: string;
  name: string;
  breed: string;
  color: string;
  age: string;
  sex: "Male" | "Female";
  price: number;
  currency: "CAD";
  image: string;
  available: boolean;
  description: {
    en: string;
    fr: string;
  };
};

export const kittens: Kitten[] = [
  {
    id: "PK001",
    name: "Ivy",
    breed: "Persian",
    color: "White",
    age: "11 weeks",
    sex: "Female",
    price: 1000,
    currency: "CAD",
    image: "/images/Ivy5.jpg",
    available: true,
    description: {
      en: "Meet Ivy, an 11-week-old white Persian kitten available in Canada. Discover her beautiful white coat and learn more about welcoming this Persian kitten into your family. Contact Modern Kittens for details.",
      fr: "Découvrez Ivy, une chatonne Persane blanche de 11 semaines disponible au Canada. Apprenez-en davantage sur son magnifique pelage et sur son adoption. Contactez Modern Kittens pour obtenir des renseignements."
    },
  },
  {
    id: "PK002",
    name: "Hector",
    breed: "Persian",
    color: "Grey",
    age: "12 weeks",
    sex: "Male",
    price: 1000,
    currency: "CAD",
    image: "/images/Hector3.jpg",
    available: true,
    description: {
      en: "Meet Hector, a 12-week-old grey Persian kitten available in Canada. Discover his lovely grey coat and learn more about bringing a Persian kitten into your home. Contact Modern Kittens for details.",
      fr: "Voici Hector, un chaton Persan gris de 12 semaines disponible au Canada. Découvrez son beau pelage gris et renseignez-vous sur son adoption. Contactez Modern Kittens pour en savoir plus."
    },
  },
  {
    id: "PK003",
    name: "Lady",
    breed: "Persian",
    color: "Golden Shaded",
    age: "11 weeks",
    sex: "Female",
    price: 1000,
    currency: "CAD",
    image: "/images/Lady8.jpeg",
    available: true,
    description: {
      en: "Meet Lady, an 11-week-old Golden Shaded Persian kitten available in Canada. Explore her distinctive golden shaded coat and learn more about welcoming her into your family. Contact Modern Kittens for details.",
      fr: "Découvrez Lady, une chatonne Persane Golden Shaded de 11 semaines disponible au Canada. Admirez sa robe dorée ombrée et renseignez-vous sur son adoption. Contactez Modern Kittens pour plus de renseignements."
    },
  },
  {
    id: "PK004",
    name: "Bella",
    breed: "Persian",
    color: "Cream White",
    age: "11 weeks",
    sex: "Female",
    price: 1000,
    currency: "CAD",
    image: "/images/Bella.jpeg",
    available: true,
    description: {
      en: "Meet Bella, an 11-week-old Cream White Persian kitten available in Canada. Discover her lovely cream and white colouring and learn more about making her part of your family. Contact Modern Kittens for details.",
      fr: "Voici Bella, une chatonne Persane crème et blanche de 11 semaines disponible au Canada. Découvrez sa jolie robe crème et blanche et renseignez-vous sur son adoption. Contactez Modern Kittens pour en savoir plus."
    },
  },
  {
    id: "PK005",
    name: "Bear",
    breed: "Persian",
    color: "Blue",
    age: "11 weeks",
    sex: "Male",
    price: 1000,
    currency: "CAD",
    image: "/images/Bear5.jpg",
    available: true,
    description: {
      en: "Meet Bear, an 11-week-old blue Persian kitten available in Canada. Learn more about his beautiful blue coat and discover how to welcome a Persian kitten into your home. Contact Modern Kittens for details.",
      fr: "Découvrez Bear, un chaton Persan bleu de 11 semaines disponible au Canada. Apprenez-en davantage sur son beau pelage bleu et renseignez-vous sur son adoption. Contactez Modern Kittens pour plus de détails."
    },
  },
  {
    id: "PK006",
    name: "Cooper",
    breed: "Persian",
    color: "Golden Tabby",
    age: "12 weeks",
    sex: "Male",
    price: 1100,
    currency: "CAD",
    image: "/images/Cooper.jpeg",
    available: true,
    description: {
      en: "Meet Cooper, a 12-week-old Golden Tabby Persian kitten available in Canada. Discover his golden tabby colouring and learn more about welcoming him into your family. Contact Modern Kittens for details.",
      fr: "Voici Cooper, un chaton Persan Golden Tabby de 12 semaines disponible au Canada. Découvrez sa robe dorée tigrée et renseignez-vous sur son adoption. Contactez Modern Kittens pour en savoir plus."
    },
  },
  {
    id: "PK007",
    name: "Lucy",
    breed: "Persian",
    color: "Calico Persian",
    age: "10 weeks",
    sex: "Female",
    price: 900,
    currency: "CAD",
    image: "/images/lucy.jpeg",
    available: true,
    description: {
      en: "Meet Lucy, a 10-week-old Calico Persian kitten available in Canada. Explore her calico colouring and learn more about making her part of your family. Contact Modern Kittens for details.",
      fr: "Découvrez Lucy, une chatonne Persane calico de 10 semaines disponible au Canada. Découvrez sa robe tricolore et renseignez-vous sur son adoption. Contactez Modern Kittens pour plus de renseignements."
    },
  },
  {
    id: "PK008",
    name: "Anna",
    breed: "Persian",
    color: "Cream Shaded",
    age: "11 weeks",
    sex: "Female",
    price: 1000,
    currency: "CAD",
    image: "/images/Anna.jpeg",
    available: true,
    description: {
      en: "Meet Anna, an 11-week-old Cream Shaded Persian kitten available in Canada. Discover her soft cream shaded colouring and learn more about welcoming her into your home. Contact Modern Kittens for details.",
      fr: "Voici Anna, une chatonne Persane crème ombrée de 11 semaines disponible au Canada. Découvrez sa robe crème ombrée et renseignez-vous sur son adoption. Contactez Modern Kittens pour en savoir plus."
    },
  },
  {
    id: "PK009",
    name: "Ayanna",
    breed: "Persian",
    color: "Golden Tabby",
    age: "11 weeks",
    sex: "Female",
    price: 1000,
    currency: "CAD",
    image: "/images/Ayanna.jpeg",
    available: true,
    description: {
      en: "Meet Ayanna, an 11-week-old Golden Tabby Persian kitten available in Canada. Discover her golden tabby colouring and learn more about welcoming her into your family. Contact Modern Kittens for details.",
      fr: "Découvrez Ayanna, une chatonne Persane Golden Tabby de 11 semaines disponible au Canada. Découvrez sa robe dorée tigrée et renseignez-vous sur son adoption. Contactez Modern Kittens pour plus de renseignements."
    },
  },
];
