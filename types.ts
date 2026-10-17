export interface Station {
  id: string;
  name: string;
  city: string;
  country: string;
  lat: number;
  lng: number;
  streamUrl: string;
  type: 'hls' | 'mp3';
  tags: string[];
  favicon?: string;
  homepage?: string;
  // Radio Browser station id, used to report plays back to the directory
  uuid?: string;
}
