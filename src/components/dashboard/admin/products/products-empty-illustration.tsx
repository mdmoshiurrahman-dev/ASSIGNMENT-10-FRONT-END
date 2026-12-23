import { cn } from "@/lib/utils";

type ProductsEmptyIllustrationProps = {
  className?: string;
};

export function ProductsEmptyIllustration({
  className,
}: ProductsEmptyIllustrationProps) {
  return (
    <svg
      viewBox="0 0 320 220"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={cn("h-auto w-56 sm:w-64", className)}
    >
      <ellipse
        cx="160"
        cy="112"
        rx="128"
        ry="84"
        fill="var(--secondary)"
        opacity="0.65"
      />
      <circle cx="64" cy="54" r="11" fill="var(--accent)" />
      <circle
        cx="260"
        cy="88"
        r="5"
        fill="var(--primary)"
        opacity="0.18"
      />

      <ellipse
        cx="160"
        cy="191"
        rx="80"
        ry="8"
        fill="var(--foreground)"
        opacity="0.07"
      />

      {/* Back product card */}
      <g transform="rotate(7 160 93)">
        <rect
          x="106"
          y="28"
          width="108"
          height="130"
          rx="15"
          fill="var(--card)"
          stroke="var(--border)"
          strokeWidth="2"
        />
        <rect
          x="120"
          y="46"
          width="48"
          height="8"
          rx="4"
          fill="var(--muted)"
          opacity="0.75"
        />
      </g>

      {/* Front product card */}
      <g transform="rotate(-4 145 101)">
        <rect
          x="88"
          y="36"
          width="114"
          height="130"
          rx="16"
          fill="var(--card)"
          stroke="var(--border)"
          strokeWidth="2.5"
        />

        <rect x="102" y="52" width="44" height="8" rx="4" fill="var(--muted)" />
        <circle cx="184" cy="56" r="4.5" fill="var(--accent)" />

        <rect
          x="102"
          y="68"
          width="86"
          height="44"
          rx="10"
          fill="var(--secondary)"
        />
        <path
          d="M145 77L160 84.5V98L145 105.5L130 98V84.5L145 77Z"
          stroke="var(--primary)"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path
          d="M130 84.5L145 92L160 84.5"
          stroke="var(--primary)"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M145 92V105.5"
          stroke="var(--primary)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        <rect x="102" y="122" width="64" height="8" rx="4" fill="var(--muted)" />
        <rect
          x="102"
          y="137"
          width="44"
          height="7"
          rx="3.5"
          fill="var(--muted)"
          opacity="0.7"
        />
        <rect x="102" y="152" width="36" height="10" rx="5" fill="var(--accent)" />
      </g>

      {/* Magnifying glass */}
      <path
        d="M246 154L266 174"
        stroke="var(--primary)"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <circle
        cx="224"
        cy="132"
        r="31"
        fill="var(--card)"
        stroke="var(--primary)"
        strokeWidth="7"
      />
      <circle cx="224" cy="132" r="20" fill="var(--primary)" opacity="0.08" />

      {/* Check badge */}
      <circle
        cx="84"
        cy="48"
        r="14"
        fill="var(--card)"
        stroke="var(--border)"
        strokeWidth="2"
      />
      <path
        d="M77.5 48.5L82 53L90 44"
        stroke="var(--chart-3)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Decorative sparkles and dots */}
      <path
        d="M58 98L61 105L68 108L61 111L58 118L55 111L48 108L55 105L58 98Z"
        fill="var(--chart-4)"
        opacity="0.9"
      />
      <path
        d="M272 56L274.5 61.5L280 64L274.5 66.5L272 72L269.5 66.5L264 64L269.5 61.5L272 56Z"
        fill="var(--primary)"
        opacity="0.45"
      />
      <circle cx="72" cy="158" r="4" fill="var(--primary)" opacity="0.35" />
      <circle cx="286" cy="148" r="5" fill="var(--chart-2)" opacity="0.45" />
      <circle cx="278" cy="98" r="3" fill="var(--chart-3)" opacity="0.5" />
    </svg>
  );
}
