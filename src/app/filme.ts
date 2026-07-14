export interface Filme {
  Title: string;
  Year: string;
  imdbID: string;
  Type: string;
  Poster: string;
}

export interface RespostaFilmes {
  Search?: Filme[];
  totalResults?: string;
  Response: string;
  Error?: string;
}