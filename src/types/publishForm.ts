export type GenreType = "boy" | "both" | "girl";

export type PublishFormValues = {
  title: string;
  volume: string;
  publisher: string;
  genre: GenreType;
  releaseDate: string;
  confirmFlag: boolean;
  completeFlag:boolean;
};
