export type PublishFormValues = {
  title: string;
  publisher: string;
  genre: GenreType;
  releaseDate: string;
  confirmFlag: boolean;
};

export type GenreType = "boy" | "both" | "girl"