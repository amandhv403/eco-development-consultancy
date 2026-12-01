import React from "react";
import Image from "next/image";
import { pickPhoto, photoUrl } from "@/lib/photos";

export type SceneVariant =
  | "forest"
  | "lake"
  | "farm"
  | "aerial"
  | "mountain"
  | "river"
  | "resort"
  | "treehouse"
  | "blueprint"
  | "dusk";

type Palette = {
  sky: [string, string];
  sun: string;
  layers: string[];
};

const palettes: Record<string, Palette> = {
  forest: { sky: ["#F1EBDA", "#C9D6BF"], sun: "#F6E7B8", layers: ["#A9BFA0", "#7E9F83", "#4F7A5A", "#315B43", "#183C2E"] },
  lake: { sky: ["#F4E6CF", "#D6DFD0"], sun: "#F9D98E", layers: ["#B7C7B0", "#8BA88C", "#5E8466", "#2F5841"] },
  farm: { sky: ["#F3EBD6", "#D9E2C8"], sun: "#F7E6A6", layers: ["#B9C9A3", "#8DAA7E"] },
  mountain: { sky: ["#E7EAE2", "#BFCBC0"], sun: "#F3F0E2", layers: ["#9DB0A7", "#6F8A83", "#46645E", "#274640"] },
  river: { sky: ["#F2EAD7", "#CFDCCB"], sun: "#F6E3B0", layers: ["#A7BFA2", "#6F9577", "#3F6E51", "#1F4735"] },
  resort: { sky: ["#F1D9B5", "#9DB5A4"], sun: "#FBE3A1", layers: ["#7C9A86", "#456E57", "#244B39"] },
  treehouse: { sky: ["#E6EDD9", "#B8CDA9"], sun: "#F6F0C4", layers: ["#86A874", "#5B8758", "#34603F", "#1B422D"] },
  dusk: { sky: ["#2A3A36", "#C98F5E"], sun: "#F3C98B", layers: ["#4A5C52", "#2F4239", "#1C2B25"] },
};

function rnd(i: number): number {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function hillPath(seed: number, base: number, amp: number): string {
  let d = `M0 800 L0 ${base.toFixed(1)}`;
  for (let x = 0; x <= 1200; x += 30) {
    const y =
      base +
      Math.sin((x / 1200) * Math.PI * (1.6 + seed * 0.35) + seed * 1.9) * amp +
      Math.cos(x / 130 + seed * 2.3) * amp * 0.35;
    d += ` L${x} ${y.toFixed(1)}`;
  }
  d += " L1200 800 Z";
  return d;
}

function hillY(seed: number, base: number, amp: number, x: number): number {
  return (
    base +
    Math.sin((x / 1200) * Math.PI * (1.6 + seed * 0.35) + seed * 1.9) * amp +
    Math.cos(x / 130 + seed * 2.3) * amp * 0.35
  );
}

function Pines({
  seed,
  base,
  amp,
  count,
  size,
  fill,
}: {
  seed: number;
  base: number;
  amp: number;
  count: number;
  size: number;
  fill: string;
}) {
  const items: React.ReactNode[] = [];
  for (let i = 0; i < count; i++) {
    const x = (i / count) * 1200 + rnd(i + seed * 10) * (1200 / count);
    const y = hillY(seed, base, amp, x) + 6;
    const s = size * (0.7 + rnd(i * 3 + seed) * 0.7);
    items.push(
      <g key={i} fill={fill}>
        <polygon points={`${x},${y - s * 2.2} ${x - s * 0.55},${y - s * 0.9} ${x + s * 0.55},${y - s * 0.9}`} />
        <polygon points={`${x},${y - s * 1.6} ${x - s * 0.75},${y - s * 0.2} ${x + s * 0.75},${y - s * 0.2}`} />
        <rect x={x - s * 0.06} y={y - s * 0.25} width={s * 0.12} height={s * 0.3} />
      </g>
    );
  }
  return <>{items}</>;
}

function Sky({ id, p, sunX, sunY, sunR }: { id: string; p: Palette; sunX: number; sunY: number; sunR: number }) {
  return (
    <>
      <defs>
        <linearGradient id={`sky-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.sky[0]} />
          <stop offset="1" stopColor={p.sky[1]} />
        </linearGradient>
      </defs>
      <rect width="1200" height="800" fill={`url(#sky-${id})`} />
      <circle cx={sunX} cy={sunY} r={sunR * 2.4} fill={p.sun} opacity="0.22" />
      <circle cx={sunX} cy={sunY} r={sunR} fill={p.sun} opacity="0.95" />
    </>
  );
}

function Villa({ x, y, w, h, warm }: { x: number; y: number; w: number; h: number; warm: boolean }) {
  return (
    <g>
      <polygon points={`${x - 10},${y} ${x + w / 2},${y - h * 0.45} ${x + w + 10},${y}`} fill="#1a2d24" />
      <rect x={x} y={y} width={w} height={h} fill="#243d31" />
      <rect x={x + w * 0.12} y={y + h * 0.18} width={w * 0.76} height={h * 0.5} fill={warm ? "#F6C97A" : "#7c8f84"} opacity={warm ? 0.95 : 0.7} />
      <rect x={x - 6} y={y + h} width={w + 12} height={6} fill="#13241c" />
      <rect x={x + 8} y={y + h + 6} width={5} height={26} fill="#13241c" />
      <rect x={x + w - 13} y={y + h + 6} width={5} height={26} fill="#13241c" />
    </g>
  );
}

export function Landscape({
  variant = "forest",
  className = "",
  worn = false,
  label,
  seed,
  priority = false,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  vector = false,
}: {
  variant?: SceneVariant;
  className?: string;
  /** Draws a visually tired/run-down version (used for the illustrative "before" side). */
  worn?: boolean;
  label?: string;
  /** Varies which photo is chosen for a scene so repeated scenes don't all look the same. */
  seed?: string | number;
  priority?: boolean;
  sizes?: string;
  /** Force the vector illustration even when a photo exists. */
  vector?: boolean;
}) {
  const photo = vector ? undefined : pickPhoto(variant, seed);
  if (photo) {
    return (
      <Image
        src={photoUrl(photo.id)}
        alt={label || photo.alt}
        fill
        sizes={sizes}
        priority={priority}
        className={`object-cover ${className}`}
        style={worn ? { filter: "grayscale(0.9) brightness(0.72) contrast(0.9) sepia(0.25)" } : undefined}
      />
    );
  }

  const id = `${variant}${worn ? "-w" : ""}`;
  const base = variant === "blueprint" ? null : palettes[variant === "aerial" ? "forest" : variant];

  let scene: React.ReactNode = null;

  if (variant === "forest" && base) {
    scene = (
      <>
        <Sky id={id} p={base} sunX={860} sunY={300} sunR={62} />
        <path d={hillPath(1, 430, 40)} fill={base.layers[0]} />
        <path d={hillPath(2, 500, 46)} fill={base.layers[1]} />
        <Pines seed={2} base={500} amp={46} count={26} size={34} fill={base.layers[2]} />
        <path d={hillPath(3, 575, 52)} fill={base.layers[2]} />
        <Pines seed={3} base={575} amp={52} count={22} size={52} fill={base.layers[3]} />
        <path d={hillPath(4, 670, 40)} fill={base.layers[4]} />
        <Pines seed={4} base={670} amp={40} count={14} size={86} fill="#10291f" />
      </>
    );
  } else if (variant === "lake" && base) {
    scene = (
      <>
        <Sky id={id} p={base} sunX={600} sunY={340} sunR={70} />
        <path d={hillPath(5, 410, 60)} fill={base.layers[0]} />
        <path d={hillPath(6, 450, 36)} fill={base.layers[1]} />
        <rect x="0" y="470" width="1200" height="330" fill="#8FB0AE" />
        <rect x="0" y="470" width="1200" height="330" fill="#2F5841" opacity="0.25" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <rect key={i} x={600 - (70 - i * 8)} y={500 + i * 22} width={(70 - i * 8) * 2} height="5" fill="#F9D98E" opacity={0.55 - i * 0.06} />
        ))}
        <path d={hillPath(7, 650, 34)} fill={base.layers[2]} />
        <Pines seed={7} base={650} amp={34} count={12} size={70} fill={base.layers[3]} />
        <path d={hillPath(8, 730, 20)} fill={base.layers[3]} />
      </>
    );
  } else if (variant === "farm" && base) {
    const strips: React.ReactNode[] = [];
    const fills = ["#B8C98A", "#9DB872", "#D9CE8C", "#86A863", "#C7C57F", "#A5BF7B"];
    for (let i = 0; i < 12; i++) {
      const x0 = -300 + i * 150;
      strips.push(
        <polygon
          key={i}
          points={`${600 + (x0 - 600) * 0.12},470 ${600 + (x0 + 150 - 600) * 0.12},470 ${x0 + 150},800 ${x0},800`}
          fill={fills[i % fills.length]}
        />
      );
    }
    scene = (
      <>
        <Sky id={id} p={base} sunX={300} sunY={250} sunR={56} />
        <path d={hillPath(9, 420, 40)} fill={base.layers[0]} />
        <path d={hillPath(10, 465, 28)} fill={base.layers[1]} />
        <rect x="0" y="470" width="1200" height="330" fill="#8DAA7E" />
        {strips}
        <rect x="860" y="430" width="70" height="42" fill="#8A4B3A" />
        <polygon points="850,432 895,398 940,432" fill="#5C2F25" />
        <rect x="885" y="446" width="14" height="26" fill="#3d2018" />
        {[180, 230, 300, 380].map((x, i) => (
          <g key={x}>
            <rect x={x} y={440 - i * 2} width="5" height="30" fill="#3b4a35" />
            <circle cx={x + 2} cy={430 - i * 2} r={22 - i * 2} fill="#3F6E3E" />
          </g>
        ))}
      </>
    );
  } else if (variant === "aerial" && base) {
    const plots: React.ReactNode[] = [];
    const fills = ["#B8C98A", "#9DB872", "#D9CE8C", "#6F9577", "#C9B98A", "#A9BFA0", "#DCD2B4", "#86A863"];
    let k = 0;
    for (let r = 0; r < 6; r++) {
      let x = -20;
      while (x < 1200) {
        const w = 120 + rnd(k * 5 + r) * 150;
        const h = 118;
        plots.push(
          <rect key={k} x={x + 4} y={r * 134 + 4} width={w - 8} height={h} fill={fills[Math.floor(rnd(k + 2) * fills.length)]} />
        );
        x += w;
        k++;
      }
    }
    scene = (
      <>
        <rect width="1200" height="800" fill="#DCD2B4" />
        {plots}
        <path d="M-20 560 C 220 470, 380 700, 640 560 S 1020 430, 1240 520" stroke="#7FA7A8" strokeWidth="46" fill="none" strokeLinecap="round" />
        <path d="M-20 560 C 220 470, 380 700, 640 560 S 1020 430, 1240 520" stroke="#A8C6C4" strokeWidth="26" fill="none" strokeLinecap="round" />
        <path d="M420 -10 L 470 810" stroke="#EFE8D4" strokeWidth="10" fill="none" />
        <path d="M-10 250 L1210 290" stroke="#EFE8D4" strokeWidth="8" fill="none" />
        {Array.from({ length: 46 }).map((_, i) => (
          <circle key={i} cx={rnd(i * 3) * 1200} cy={rnd(i * 7 + 1) * 800} r={7 + rnd(i) * 9} fill="#315B43" opacity="0.8" />
        ))}
        <rect x="760" y="230" width="90" height="60" fill="#FAF9F5" opacity="0.9" />
        <rect x="860" y="250" width="50" height="40" fill="#E9E3D4" opacity="0.9" />
      </>
    );
  } else if (variant === "mountain" && base) {
    scene = (
      <>
        <Sky id={id} p={base} sunX={250} sunY={230} sunR={46} />
        <polygon points="0,520 160,300 260,400 420,200 600,420 700,330 880,150 1060,380 1200,300 1200,800 0,800" fill={base.layers[0]} />
        <polygon points="420,200 380,262 420,250 450,285 480,240" fill="#F5F3EA" opacity="0.9" />
        <polygon points="880,150 835,230 875,215 905,255 935,205" fill="#F5F3EA" opacity="0.9" />
        <polygon points="0,600 220,430 380,540 560,400 760,560 960,430 1200,580 1200,800 0,800" fill={base.layers[1]} />
        <rect x="0" y="520" width="1200" height="90" fill="#F3F0E2" opacity="0.22" />
        <path d={hillPath(11, 650, 38)} fill={base.layers[2]} />
        <Pines seed={11} base={650} amp={38} count={22} size={60} fill={base.layers[3]} />
        <path d={hillPath(12, 730, 24)} fill={base.layers[3]} />
      </>
    );
  } else if (variant === "river" && base) {
    scene = (
      <>
        <Sky id={id} p={base} sunX={820} sunY={280} sunR={54} />
        <path d={hillPath(13, 430, 44)} fill={base.layers[0]} />
        <path d={hillPath(14, 500, 40)} fill={base.layers[1]} />
        <path d="M560 480 C 520 540, 760 600, 620 680 S 380 760, 460 810 L 900 810 C 860 760, 880 700, 760 650 S 700 560, 640 480 Z" fill="#9CBFC0" />
        <path d="M590 490 C 560 545, 760 605, 650 680 S 450 765, 520 810" stroke="#E3F0EE" strokeWidth="5" fill="none" opacity="0.65" />
        <path d={hillPath(15, 620, 40)} fill={base.layers[2]} opacity="0.0" />
        <Pines seed={15} base={600} amp={40} count={18} size={62} fill={base.layers[2]} />
        <Pines seed={16} base={700} amp={30} count={10} size={96} fill={base.layers[3]} />
      </>
    );
  } else if (variant === "resort" && base) {
    scene = (
      <>
        <Sky id={id} p={base} sunX={940} sunY={310} sunR={58} />
        <path d={hillPath(17, 440, 40)} fill={base.layers[0]} />
        <path d={hillPath(18, 500, 30)} fill={base.layers[1]} />
        <rect x="0" y="540" width="1200" height="260" fill="#8CA9A5" />
        <rect x="0" y="540" width="1200" height="260" fill="#244B39" opacity="0.3" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={940 - (60 - i * 10)} y={565 + i * 24} width={(60 - i * 10) * 2} height="5" fill="#FBE3A1" opacity={0.5 - i * 0.08} />
        ))}
        <rect x="70" y="600" width="1060" height="12" fill="#13241c" />
        <Villa x={120} y={470} w={170} h={92} warm={!worn} />
        <Villa x={390} y={480} w={150} h={82} warm={!worn} />
        <Villa x={640} y={470} w={170} h={92} warm={!worn} />
        <Villa x={910} y={480} w={150} h={82} warm={!worn} />
        <Pines seed={19} base={640} amp={24} count={10} size={74} fill={base.layers[2]} />
      </>
    );
  } else if (variant === "treehouse" && base) {
    scene = (
      <>
        <Sky id={id} p={base} sunX={200} sunY={220} sunR={50} />
        <path d={hillPath(20, 520, 36)} fill={base.layers[0]} />
        <rect x="520" y="200" width="90" height="620" fill="#4A3A2C" />
        <rect x="548" y="200" width="14" height="620" fill="#5E4A39" />
        <rect x="360" y="440" width="420" height="16" fill="#3C2F23" />
        <rect x="410" y="330" width="240" height="112" fill="#7B5B42" />
        <polygon points="390,332 530,250 670,332" fill="#3C2F23" />
        <rect x="450" y="360" width="60" height="62" fill="#F6C97A" opacity={worn ? 0.35 : 0.95} />
        <rect x="560" y="360" width="60" height="62" fill="#F6C97A" opacity={worn ? 0.35 : 0.95} />
        <path d="M400 456 L 340 560 M 740 456 L 800 560" stroke="#3C2F23" strokeWidth="6" />
        {[ [250, 250, 150], [420, 150, 170], [700, 170, 160], [880, 280, 150], [1010, 200, 130], [140, 360, 110] ].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill={base.layers[1 + (i % 3)]} opacity="0.95" />
        ))}
        <path d={hillPath(21, 700, 30)} fill={base.layers[3]} />
        <Pines seed={22} base={700} amp={30} count={9} size={90} fill="#10291f" />
      </>
    );
  } else if (variant === "dusk" && base) {
    scene = (
      <>
        <Sky id={id} p={base} sunX={300} sunY={520} sunR={70} />
        <path d={hillPath(23, 560, 36)} fill={base.layers[0]} />
        <path d={hillPath(24, 620, 30)} fill={base.layers[1]} />
        <path d={hillPath(25, 700, 26)} fill={base.layers[2]} />
        <Pines seed={25} base={700} amp={26} count={18} size={70} fill="#13201a" />
      </>
    );
  } else if (variant === "blueprint") {
    scene = (
      <>
        <rect width="1200" height="800" fill="#1B211E" />
        <defs>
          <pattern id="bp-grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M60 0H0V60" fill="none" stroke="#C6F432" strokeOpacity="0.1" strokeWidth="1" />
          </pattern>
          <linearGradient id="bp-glow" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#C6F432" stopOpacity="0.0" />
            <stop offset="1" stopColor="#C6F432" stopOpacity="0.22" />
          </linearGradient>
        </defs>
        <rect width="1200" height="800" fill="url(#bp-grid)" />
        <rect width="1200" height="800" fill="url(#bp-glow)" />
        <g fill="none" stroke="#C6F432" strokeWidth="2">
          <rect x="140" y="360" width="200" height="340" />
          <rect x="340" y="260" width="180" height="440" />
          <rect x="520" y="420" width="240" height="280" />
          <rect x="760" y="200" width="160" height="500" />
          <rect x="920" y="340" width="190" height="360" />
          <path d="M60 700H1140" />
          {Array.from({ length: 7 }).map((_, i) => (
            <path key={i} d={`M${760} ${240 + i * 60}H${920}`} strokeOpacity="0.45" />
          ))}
          {Array.from({ length: 5 }).map((_, i) => (
            <path key={i} d={`M${340} ${300 + i * 80}H${520}`} strokeOpacity="0.45" />
          ))}
          <path d="M140 360L340 260L520 420L760 200L920 340L1110 340" strokeOpacity="0.8" strokeDasharray="8 8" />
        </g>
        <circle cx="940" cy="170" r="46" fill="#C6F432" opacity="0.9" />
      </>
    );
  }

  return (
    <svg
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
      className={`h-full w-full ${className}`}
      role="img"
      aria-label={label || `Illustrative ${variant} landscape artwork`}
    >
      {scene}
      {worn && (
        <>
          <rect width="1200" height="800" fill="#6b6b63" opacity="0.38" style={{ mixBlendMode: "saturation" }} />
          <rect width="1200" height="800" fill="#2b2a24" opacity="0.18" />
        </>
      )}
    </svg>
  );
}

/** A framed illustration with a clear "Concept / Illustrative" label. */
export function ConceptFrame({
  variant,
  label = "Concept · Illustrative",
  className = "",
  alt,
  seed,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
}: {
  variant: SceneVariant;
  label?: string;
  className?: string;
  alt?: string;
  seed?: string | number;
  sizes?: string;
}) {
  return (
    <figure className={`relative overflow-hidden bg-card ${className}`}>
      <Landscape variant={variant} label={alt} seed={seed} sizes={sizes} />
      <figcaption className="absolute bottom-3 left-3 bg-charcoal/80 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-offwhite">
        {label}
      </figcaption>
    </figure>
  );
}
