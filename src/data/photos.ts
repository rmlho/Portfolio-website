export interface Photo {
  id: string;
  src: string;
  alt: string;
  caption: string;
  date: string;
}

export const photos: Photo[] = [];

export const latestPhotos = [...photos].sort((a, b) =>
  b.date.localeCompare(a.date),
);
