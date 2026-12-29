export type CatalogueStatusCounts = {
  approved: number;
  pending: number;
  rejected: number;
  archived: number;
};

export type CatalogueStatusSummary = {
  total: number;
  counts: CatalogueStatusCounts;
};

export type CatalogueStatusFetchResult =
  | { status: "ok"; data: CatalogueStatusSummary }
  | { status: "error"; message: string };
