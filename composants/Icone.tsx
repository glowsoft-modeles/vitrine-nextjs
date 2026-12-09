/** Trois pictogrammes dessinés à la main : aucun fichier ni service extérieur. */
export function Icone({ nom }: { nom: "cuisine" | "bibliotheque" | "dressing" }) {
  const commun = {
    width: 28,
    height: 28,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  if (nom === "cuisine")
    return (
      <svg {...commun}>
        <rect x="3" y="10" width="18" height="10" rx="1.5" />
        <path d="M3 14h18M9 10v10M7 6h2M15 4v6M13 6h4" />
      </svg>
    );
  if (nom === "bibliotheque")
    return (
      <svg {...commun}>
        <rect x="3" y="3" width="18" height="18" rx="1.5" />
        <path d="M3 9h18M3 15h18M7 5v3M9 5v3M14 11v3M16.5 11.5l1 2.5M7 17v3M10 17v3" />
      </svg>
    );
  return (
    <svg {...commun}>
      <rect x="4" y="3" width="16" height="18" rx="1.5" />
      <path d="M12 3v18M10 11v2M14 11v2M7 6h2M15 6h2" />
    </svg>
  );
}
