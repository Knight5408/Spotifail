export interface Music {
  trackId: number;
  trackName: string;
  artistName: string;
  collectionName: string;
  artworkUrl100: string;
  trackTimeMillis: number;
  releaseDate: string;
  primaryGenreName?: string;
  trackPrice?: number;
  previewUrl?: string;
}

export interface iTunesResponse {
  resultCount: number;
  results: Music[];
}