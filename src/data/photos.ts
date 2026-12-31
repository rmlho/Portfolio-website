export interface Photo {
  id: string;
  src: string;
  alt: string;
  caption: string;
  date: string;
}

export const photos: Photo[] = [
  {
    id: "programming",
    src: "/photos/programming.jpeg",
    alt: "Photo of a computer screen showing code",
    caption: "Code for the development of my portfolio",
    date: "2026-12-31",
  },
];

export const latestPhotos = [...photos].sort((a, b) =>
  b.date.localeCompare(a.date),
);
