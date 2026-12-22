// Fixed list of approved tags. The seller selects tags; there is no free typing.

export type ProductTagGroup = {
  label: string;
  tags: string[];
};

export const PRODUCT_TAG_GROUPS: ProductTagGroup[] = [
  {
    label: "Type",
    tags: [
      "template",
      "ui-kit",
      "source-code",
      "graphics",
      "illustration",
      "ebook",
      "presentation",
    ],
  },
  {
    label: "Style",
    tags: ["minimal", "modern", "creative", "dark-mode", "responsive"],
  },
  {
    label: "Tool",
    tags: ["figma", "react", "nextjs", "tailwind", "html-css"],
  },
  {
    label: "Use",
    tags: ["landing-page", "portfolio", "business", "dashboard"],
  },
];

export const PRODUCT_TAGS: string[] = PRODUCT_TAG_GROUPS.flatMap(
  (group) => group.tags,
);
