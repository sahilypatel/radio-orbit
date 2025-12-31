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
}

export interface GlobeState {
  isDragging: boolean;
}

export interface AudioState {
  isPlaying: boolean;
  isLoading: boolean;
  error: boolean;
  volume: number;
}