/** Generated automotive imagery (placeholder assets) */
export const IMG = {
  hero: "https://image.qwenlm.ai/public_source/7bc324d9-aac0-4300-bc99-380ffcd30cc4/1a4f1a2c7-bfdc-4054-823f-77a92ecd2a33.png",
  chromeShift:
    "https://image.qwenlm.ai/public_source/7bc324d9-aac0-4300-bc99-380ffcd30cc4/189e65471-7fdd-4e76-8ea5-6ab5ebfc0184.png",
  matteNavy:
    "https://image.qwenlm.ai/public_source/7bc324d9-aac0-4300-bc99-380ffcd30cc4/1c0cafb68-cb1d-4b67-99ab-48918babdac0.png",
  satinEmerald:
    "https://image.qwenlm.ai/public_source/7bc324d9-aac0-4300-bc99-380ffcd30cc4/107c45265-0105-467a-b064-c0d6bb38fa44.png",
  raceLivery:
    "https://image.qwenlm.ai/public_source/7bc324d9-aac0-4300-bc99-380ffcd30cc4/15b8be8c2-dc8f-41f8-8a7e-a8e9b96bf860.png",
  install:
    "https://image.qwenlm.ai/public_source/7bc324d9-aac0-4300-bc99-380ffcd30cc4/1b499bfe2-e9a8-41db-b364-7eb3bb1a0080.png",
} as const;

/** Real project photos — folder name = slug */
export const PROJECTS = {
  "amarillo-terminado": {
    main: "/images/amarillo-terminado/main.jpeg",
    antes: "/images/amarillo-terminado/antes.jpg",
    gallery: [
      "/images/amarillo-terminado/IMG_2987.jpg",
      "/images/amarillo-terminado/IMG_3394.jpg",
      "/images/amarillo-terminado/IMG_3583.jpg",
    ],
  },
  "gris-satinado": {
    main: "/images/gris-satinado/main.jpeg",
    antes: "/images/gris-satinado/antes.jpg",
    gallery: [
      "/images/gris-satinado/IMG_4107.jpg",
      "/images/gris-satinado/IMG_4401.JPG.jpeg",
      "/images/gris-satinado/IMG_4403.JPG.jpeg",
    ],
  },
  "morado-midnight": {
    main: "/images/morado-midnight/main.jpeg",
    antes: "/images/morado-midnight/antes.jpg",
    gallery: [
      "/images/morado-midnight/IMG_1174.jpg",
      "/images/morado-midnight/IMG_4742.JPG.jpeg",
      "/images/morado-midnight/IMG_4745.JPG.jpeg",
    ],
  },
  "rojo-terminado": {
    main: "/images/rojo-terminado/main.jpeg",
    antes: "/images/rojo-terminado/antes.jpg",
    gallery: [
      "/images/rojo-terminado/IMG_3769.jpg",
      "/images/rojo-terminado/IMG_3943.JPG.jpeg",
      "/images/rojo-terminado/IMG_3944.JPG.jpeg",
    ],
  },
  "rosado-tronasol": {
    main: "/images/rosado-tronasol/main.jpeg",
    antes: "/images/rosado-tronasol/antes.jpg",
    gallery: [
      "/images/rosado-tronasol/IMG_4487.jpg",
      "/images/rosado-tronasol/IMG_4673.JPG.jpeg",
      "/images/rosado-tronasol/IMG_4678.JPG.jpeg",
      "/images/rosado-tronasol/IMG_4737.jpeg",
    ],
  },
  "tiffany-mate": {
    main: "/images/tiffany-mate/main.jpg",
    antes: null,
    gallery: [
      "/images/tiffany-mate/IMG_1954.jpg",
      "/images/tiffany-mate/IMG_2174.jpg",
      "/images/tiffany-mate/IMG_4740.JPG.jpeg",
      "/images/tiffany-mate/IMG_4741.JPG.jpeg",
    ],
  },
  "verde-lima": {
    main: null,
    antes: "/images/verde-lima/antes.jpg",
    gallery: [
      "/images/verde-lima/IMG_9825.jpg",
      "/images/verde-lima/IMG_9838.jpg",
      "/images/verde-lima/IMG_9946.JPG.jpeg",
      "/images/verde-lima/IMG_9947.JPG.jpeg",
    ],
  },
} as const;

/** Ordered images for detail pages: main first, then antes, then extras */
export function getProjectImages(slug: string): string[] {
  const p = PROJECTS[slug as keyof typeof PROJECTS];
  if (!p) return [];
  const imgs: string[] = [];
  if (p.main) imgs.push(p.main);
  if (p.antes) imgs.push(p.antes);
  imgs.push(...p.gallery);
  return imgs;
}

/** Hero image for carousel: main if available, fallback to first gallery, fallback to antes */
export function getProjectHero(slug: string): string | null {
  const p = PROJECTS[slug as keyof typeof PROJECTS];
  if (!p) return null;
  return p.main ?? p.gallery[0] ?? p.antes ?? null;
}
