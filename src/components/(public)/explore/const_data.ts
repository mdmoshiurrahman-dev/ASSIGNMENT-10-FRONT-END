import { ExploreState } from "./types";

export const PAGE_SIZE = 12;

export const FILE_TYPE_OPTIONS = [
  "ZIP",
  "FIG",
  "PDF",
  "PPTX",
  "PSD",
  "HTML",
  "Other",
];

export const DEFAULT_STATE: ExploreState = {
  search: "",
  category: "",
  minPrice: "",
  maxPrice: "",
  rating: "",
  fileType: "",
  sort: "recent",
  page: 1,
};

type ExploreSortValue =
  | "recent"
  | "price_asc"
  | "price_desc"
  | "best_selling"
  | [];

export const SORT_VALUES: ExploreSortValue[] = [
  "recent",
  "price_asc",
  "price_desc",
  "best_selling",
];
