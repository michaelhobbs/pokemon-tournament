export interface MonoPage {
  slug: string;
  title: string;
  pageNumber: string;
  label: string;
  summary: string;
}

export const MONO_PAGES: MonoPage[] = [
  {
    slug: "overview",
    title: "GRASS MONO OVERVIEW",
    pageNumber: "M01",
    label: "OVERVIEW",
    summary: "The locked eight, default spreads and which four to bring.",
  },
  {
    slug: "electric",
    title: "VS ELECTRIC",
    pageNumber: "M02",
    label: "ELECTRIC",
    summary: "Ground immunity, Earth Power and dealing with coverage.",
  },
  {
    slug: "dragon",
    title: "VS DRAGON",
    pageNumber: "M03",
    label: "DRAGON",
    summary: "Snow, Blizzard and punishing Dragon Dance.",
  },
  {
    slug: "bug",
    title: "VS BUG",
    pageNumber: "M04",
    label: "BUG",
    summary: "Fire Blast before their Bug STAB takes over.",
  },
  {
    slug: "steel",
    title: "VS STEEL",
    pageNumber: "M05",
    label: "STEEL",
    summary: "Drain Punch, Wide Guard and avoiding Ghost immunities.",
  },
  {
    slug: "ghost",
    title: "VS GHOST",
    pageNumber: "M06",
    label: "GHOST",
    summary: "Crunch, Shadow Ball and stopping burns.",
  },
  {
    slug: "ice",
    title: "VS ICE",
    pageNumber: "M07",
    label: "ICE",
    summary: "Ferrothorn's bulk, Tera Fire and Wide Guard.",
  },
];
