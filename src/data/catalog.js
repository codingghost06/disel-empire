// Catalog data: categories and brands. Add or edit brands here.
// Images are stored in /public/images and resolved with the `asset()` helper.
// NOTE: images are representative illustrations, not photos of specific models.
// No prices, stock, specifications or warranties are listed on purpose.

export const categories = {
  generators: {
    slug: 'generators',
    name: 'Generators',
    noun: 'generators',
    title: 'Diesel Generators',
    description: 'Diesel generator brands we can help you with. Contact us for availability.',
    intro:
      'Reliable backup and prime power starts with the right engine. Browse the diesel generator brands below and reach out on WhatsApp or by phone for availability and details.',
    image: 'images/generator.svg',
    brands: [
      {
        name: 'CAT',
        slug: 'cat',
        intro:
          'CAT (Caterpillar) is a long-established name in construction and power equipment. Ask us about CAT diesel generator options and current availability.',
      },
      {
        name: 'Yanmar',
        slug: 'yanmar',
        intro:
          'Yanmar is a Japanese engine maker known for compact diesel engines. Ask us about Yanmar diesel generator options and current availability.',
      },
      {
        name: 'Kubota',
        slug: 'kubota',
        intro:
          'Kubota is a Japanese maker of diesel engines and equipment. Ask us about Kubota diesel generator options and current availability.',
      },
      {
        name: 'Cummins',
        slug: 'cummins',
        intro:
          'Cummins is a US engine manufacturer with a wide range of power-generation engines. Ask us about Cummins generator options and current availability.',
      },
      {
        name: 'Deutz',
        slug: 'deutz',
        intro:
          'Deutz is a German engine maker known for industrial diesel engines. Ask us about Deutz generator options and current availability.',
      },
      {
        name: 'John Deere',
        slug: 'john-deere',
        intro:
          'John Deere is a US brand known for farm and industrial equipment, including diesel power units. Ask us about John Deere generator options and current availability.',
      },
      {
        name: 'Perkins',
        slug: 'perkins',
        intro:
          'Perkins is a UK-origin diesel engine brand used in industrial machinery and generator sets. Ask us about Perkins generator options and current availability.',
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
        intro:
          'Foton is a Chinese commercial vehicle manufacturer offering a range of light and heavy trucks. Ask us about Foton truck options and current availability.',
      },
      {
        name: 'Shacman',
        slug: 'shacman',
        intro:
          'Shacman is a Chinese heavy-truck brand. Ask us about Shacman truck options for your haulage needs and current availability.',
      },
      {
        name: 'HOWO',
        slug: 'howo',
        intro:
          'HOWO is a heavy-duty truck brand from China, widely seen on commercial routes. Ask us about HOWO truck options and current availability.',
      },
      {
        name: 'King Long',
        slug: 'king-long',
        intro:
          'King Long is a Chinese commercial vehicle maker known for buses and trucks. Ask us about King Long truck options and current availability.',
      },
      {
        name: 'JAC',
        slug: 'jac',
        intro:
          'JAC is a Chinese manufacturer of light and medium commercial trucks. Ask us about JAC truck options and current availability.',
      },
    ],
  },
}

export const categoryList = Object.values(categories)

// Brands shown on the home page "Featured brands" section.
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
