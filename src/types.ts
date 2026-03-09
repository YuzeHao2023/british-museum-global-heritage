export interface Artifact {
  id: string;
  name: string;
  origin: string;
  coordinates: [number, number]; // [lat, lng]
  description: string;
  period: string;
  category: string;
  imageUrl?: string;
}

export interface MuseumData {
  artifacts: Artifact[];
}
