export interface Result {
  pagination: any;
  data: Anime[];
}

export interface Anime {
  title: string;
  title_english: string;
  episodes: number;
  airing: boolean;
  score: number;
  images: {
    jpg: {
      image_url: string;
    };
  };
  url: string;
}
