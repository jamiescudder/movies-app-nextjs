export interface Movie {
  id: string;
  title: string;
  year: number;
  rating: number;
  poster: string;
  plot: string;
  genre: string[];
  director: string;
  cast: string[];
  runtime: string;
  imdb_id: string;
}

export interface MovieResponse {
  movies: Movie[];
  total: number;
  page: number;
  limit: number;
}
