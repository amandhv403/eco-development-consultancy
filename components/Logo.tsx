import Link from "next/link";
import { brand } from "@/lib/brand";

export function LogoMark({ size = 36 }: { size?: number }) {
  if (brand.logoSrc) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={brand.logoSrc} alt="" width={size} height={size} />;
  }
  return (
    <span
      aria-hidden
      className="flex items-center justify-center rounded-[2px] bg-forest font-serif text-xl font-semibold text-offwhite"
      style={{ width: size, height: size }}
    >
      {brand.monogram}
    </span>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label={`${brand.name} — home`}>
      {light ? (
        <span
          aria-hidden
          className="flex h-9 w-9 items-center justify-center rounded-[2px] bg-offwhite font-serif text-xl font-semibold text-forest"
        >
          {brand.monogram}
        </span>
      ) : (
        <LogoMark />
      )}
      <span className="leading-tight">
        <span className={`block font-serif text-xl font-semibold ${light ? "text-offwhite" : "text-forest"}`}>
          {brand.name}
        </span>
        <span className={`block text-[0.62rem] font-semibold uppercase tracking-[0.2em] ${light ? "text-offwhite/70" : "text-forest/65"}`}>
          {brand.tagline}
        </span>
      </span>
    </Link>
  );
}
