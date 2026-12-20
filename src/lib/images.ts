export type SiteImage = { src: string; width: number; height: number; alt: string };

const imageUrl = (filename: string) => `${import.meta.env.BASE_URL}images/${filename}`;

export const images = {
  portrait: {
    src: imageUrl("dr-ellis-stock.jpg"),
    width: 1440,
    height: 1800,
    alt: "Stock photograph of a doctor wearing a white coat and stethoscope",
  },
  eucalyptusLight: {
    src: imageUrl("eucalyptus-light.jpg"),
    width: 1600,
    height: 1200,
    alt: "Eucalyptus stems against a pale background",
  },
  eucalyptusSprigs: {
    src: imageUrl("eucalyptus-sprigs.jpg"),
    width: 1600,
    height: 1067,
    alt: "Two slender eucalyptus sprigs on a white surface",
  },
  forestPath: {
    src: imageUrl("forest-path.jpg"),
    width: 1600,
    height: 1067,
    alt: "A quiet path leading through misty woodland",
  },
  journal: {
    src: imageUrl("journal-writing.jpg"),
    width: 1600,
    height: 1067,
    alt: "A person writing in a notebook beside a cup of coffee",
  },
  sageTea: {
    src: imageUrl("sage-tea.jpg"),
    width: 1600,
    height: 2400,
    alt: "A sprig of sage beside a cup of tea on a pale stone surface",
  },
  waterGlass: {
    src: imageUrl("water-glass.jpg"),
    width: 1600,
    height: 2240,
    alt: "Glasses of water in soft window light",
  },
} satisfies Record<string, SiteImage>;
