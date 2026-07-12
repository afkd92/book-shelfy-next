export type GenreType = "boy" | "both" | "girl";

export type PublishData = {
  id: number
  title: string;
  furigana: string;
  volume: string;
  publisher: string;
  genre: GenreType;
  releaseDate: string;
  confirmFlag: boolean;
  completeFlag:boolean;
};

export type PublishFormValues = {
  title: string;
  furigana: string;
  volume: string;
  publisher: string;
  genre: GenreType;
  releaseDate: string;
  confirmFlag: boolean;
  completeFlag:boolean;
};

export type UpdateFormValue = {
  releaseDate: string;
  confirmFlag: boolean;
};