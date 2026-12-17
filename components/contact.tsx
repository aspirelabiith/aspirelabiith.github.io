import { Mail } from "lucide-react";

/* A row of outbound links; entries without a URL are left out. */
export function LinkRow({
  links,
  className = "",
}: {
  links: [string, string | undefined][];
  className?: string;
}) {
  const present = links.filter((l): l is [string, string] => Boolean(l[1]));
  if (present.length === 0) return null;
  return (
    <p className={`flex flex-wrap gap-x-4 gap-y-1 ${className}`}>
      {present.map(([label, href]) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="link"
        >
          {label}
        </a>
      ))}
    </p>
  );
}

/* An email address stored reversed in the data, shown the right way round. */
export function ObfuscatedEmail({
  email,
  className = "",
}: {
  email: string;
  className?: string;
}) {
  return (
    <p className={`flex items-center gap-2 text-[0.9375rem] ${className}`}>
      <Mail
        aria-hidden="true"
        className="h-4 w-4 shrink-0 text-muted-foreground"
      />
      <span className="sr-only">Email: </span>
      {/* Reversed in the source and flipped back by CSS, to deter scrapers. */}
      <span
        className="break-all"
        style={{ unicodeBidi: "bidi-override", direction: "rtl" }}
      >
        {email}
      </span>
    </p>
  );
}
