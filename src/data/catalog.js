// Catalog data: categories and brands. Edit here to add or change brands.
// Images live in /public/images and are resolved with `asset()`.
// Images are drawn illustrations, not photos of specific models.
// Copy avoids prices, stock, specifications, warranties and testimonials on purpose.

export const categories = {
  generators: {
    slug: 'generators',
    name: 'Generators',
    noun: 'generators',
    title: 'Diesel Generators',
    description: 'Diesel generator brands we can help you with. Contact us for availability.',
    intro:
      'Reliable backup and prime power starts with the right engine. Browse the diesel generator brands below, then reach out on WhatsApp or by phone to ask about availability and details.',
    image: 'images/generator.svg',
    brands: [
      {
        name: 'CAT',
        slug: 'cat',
        image: 'images/brands/cat.svg',
        intro:
          'CAT, short for Caterpillar, is a US company known for construction and power equipment. Its diesel engines are widely used in generator sets for homes, businesses and sites that need dependable power.',
        askAbout: ['Available models and power ratings', 'Stock and delivery timing', 'Installation and fuel-system needs'],
      },
      {
        name: 'Yanmar',
        slug: 'yanmar',
        image: 'images/brands/yanmar.svg',
        intro:
          'Yanmar is a Japanese engine maker known for compact, efficient diesel engines. It suits smaller generator sets and applications where space is limited.',
        askAbout: ['Compact or portable options', 'Available power ratings', 'Stock and delivery timing'],
      },
      {
        name: 'Kubota',
        slug: 'kubota',
        image: 'images/brands/kubota.svg',
        intro:
          'Kubota is a Japanese maker of diesel engines and farm and construction equipment. Its engines are often chosen for steady, everyday use in generator sets.',
        askAbout: ['Available models and power ratings', 'Stock and delivery timing', 'Fuel and maintenance guidance'],
      },
      {
        name: 'Cummins',
        slug: 'cummins',
        image: 'images/brands/cummins.svg',
        intro:
          'Cummins is a US engine manufacturer with a broad range of power-generation engines. It is a common choice for standby and prime power across many sectors.',
        askAbout: ['Available models and power ratings', 'Standby or prime power options', 'Stock and delivery timing'],
      },
      {
        name: 'Deutz',
        slug: 'deutz',
        image: 'images/brands/deutz.svg',
        intro:
          'Deutz is a German engine maker known for robust industrial diesel engines, including air-cooled designs. It is often used where reliable operation in tough conditions matters.',
        askAbout: ['Air-cooled or liquid-cooled options', 'Available power ratings', 'Stock and delivery timing'],
      },
      {
        name: 'John Deere',
        slug: 'john-deere',
        image: 'images/brands/john-deere.svg',
        intro:
          'John Deere is a US brand known for farm and industrial equipment, including diesel power units. Its engines are used in a wide range of generator and power applications.',
        askAbout: ['Available models and power ratings', 'Stock and delivery timing', 'Application and installation advice'],
      },
      {
        name: 'Perkins',
        slug: 'perkins',
        image: 'images/brands/perkins.svg',
        intro:
          'Perkins is a UK-origin diesel engine brand used in industrial machinery and generator sets. It is a familiar name for steady, long-running power.',
        askAbout: ['Available models and power ratings', 'Stock and delivery timing', 'Installation and fuel-system needs'],
      },
    ],
  },
  trucks: {
    slug: 'trucks',
    name: 'Trucks',
    noun: 'trucks',
    title: 'Commercial Trucks',
    description: 'Commercial truck brands we can help you with. Contact us for availability.',
    intro:
      'From light-duty to heavy-duty haulage, explore the commercial truck brands below. Reach out on WhatsApp or by phone to discuss what you need and what is available.',
    image: 'images/truck.svg',
    brands: [
      {
        name: 'Foton',
        slug: 'foton',
        image: 'images/brands/foton.svg',
        intro:
          'Foton is a Chinese commercial vehicle maker that offers a range of light, medium and heavy trucks for goods transport and business use.',
        askAbout: ['Available models and payload options', 'Stock and delivery timing', 'Body and configuration choices'],
      },
      {
        name: 'Shacman',
        slug: 'shacman',
        image: 'images/brands/shacman.svg',
        intro:
          'Shacman is a Chinese heavy-truck brand, built for long-haul and construction-related transport. Ask us about the models that fit your route and load.',
        askAbout: ['Heavy-duty model options', 'Stock and delivery timing', 'Body and configuration choices'],
      },
      {
        name: 'HOWO',
        slug: 'howo',
        image: 'images/brands/howo.svg',
        intro:
          'HOWO is a heavy-duty truck brand from China, produced by Sinotruk. It is commonly seen on commercial and freight routes.',
        askAbout: ['Heavy-duty model options', 'Stock and delivery timing', 'Body and configuration choices'],
      },
      {
        name: 'King Long',
        slug: 'king-long',
        image: 'images/brands/king-long.svg',
        intro:
          'King Long is a Chinese commercial vehicle maker known for buses and trucks. Ask us about the truck models available for your business.',
        askAbout: ['Available models and payload options', 'Stock and delivery timing', 'Body and configuration choices'],
      },
      {
        name: 'JAC',
        slug: 'jac',
        image: 'images/brands/jac.svg',
        intro:
          'JAC is a Chinese manufacturer of light and medium commercial trucks, often used for city deliveries and small-business transport.',
        askAbout: ['Light and medium model options', 'Stock and delivery timing', 'Body and configuration choices'],
      },
    ],
  },
}

export const categoryList = Object.values(categories)

// Brands shown in the home page "Featured brands" section.
export const featuredBrandSlugs = [
  ['generators', 'cummins'],
  ['generators', 'cat'],
  ['generators', 'kubota'],
  ['trucks', 'foton'],
  ['trucks', 'howo'],
  ['trucks', 'shacman'],
]

export function getCategory(categorySlug) {
  return categories[categorySlug]
}

export function getBrand(categorySlug, brandSlug) {
  const category = categories[categorySlug]
  if (!category) return undefined
  const brand = category.brands.find((b) => b.slug === brandSlug)
  return brand ? { ...brand, category } : undefined
}
