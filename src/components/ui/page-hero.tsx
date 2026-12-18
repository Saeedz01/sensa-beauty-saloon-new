import Image from "next/image";

/*
 * Half-screen page hero shared by Services and Contact: photo with a
 * black and deep-red overlay, centred heading, and a rounded zigzag (scalloped)
 * bottom edge that curls into the cream section below.
 */

const SCALLOPS = 16;
const WIDTH = 1440;
const STEP = WIDTH / SCALLOPS;

function scallopPath() {
  let d = `M0 44 L0 22`;
  for (let i = 0; i < SCALLOPS; i++) {
    d += ` a ${STEP / 2} 22 0 0 1 ${STEP} 0`;
  }
  return `${d} L${WIDTH} 44 Z`;
}

function scallopLine() {
  let d = `M0 22`;
  for (let i = 0; i < SCALLOPS; i++) {
    d += ` a ${STEP / 2} 22 0 0 1 ${STEP} 0`;
  }
  return d;
}

export default function PageHero({
  eyebrow,
  title,
  line,
  image,
  imageAlt,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  line: string;
  image: string;
  imageAlt: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative flex min-h-[50svh] items-center overflow-hidden bg-ink">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-brand-dark/70 to-ink/90" />
      <div className="site-container relative z-10 py-20 text-center lg:py-24">
        <p className="type-eyebrow text-gold-light">{eyebrow}</p>
        <h1 className="type-h1 mx-auto mt-4 max-w-3xl text-cream">{title}</h1>
        <p className="type-lead mx-auto mt-5 max-w-2xl text-cream/85">{line}</p>
        {children && (
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            {children}
          </div>
        )}
      </div>
      {/* Rounded zigzag curl into the next section */}
      <svg
        className="absolute inset-x-0 bottom-0 z-10 block h-8 w-full sm:h-11"
        viewBox={`0 0 ${WIDTH} 44`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d={scallopPath()} fill="var(--color-cream)" />
        <path
          d={scallopLine()}
          fill="none"
          stroke="var(--color-gold)"
          strokeWidth="1.5"
          opacity="0.55"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </section>
  );
}
