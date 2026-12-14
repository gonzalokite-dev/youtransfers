/* eslint-disable @next/next/no-img-element -- SVG brand asset: no optimisation needed, explicit size prevents CLS */
type Variant = "principal" | "positivo";

/** Official wordmark (vector paths extracted from the brandbook). Without tagline for narrow spaces. */
export function Logo({ variant = "principal", className = "", height = 28 }: { variant?: Variant; className?: string; height?: number }) {
  const width = Math.round((height * 570) / 94);
  return (
    <img
      src={`/images/brand/logo-${variant}-sin-lema.svg`}
      alt="youtransfers"
      width={width}
      height={height}
      className={className}
      decoding="async"
    />
  );
}

export function Ring({ className = "", color = "cobalto", size = 20 }: { className?: string; color?: "cobalto" | "sol"; size?: number }) {
  return <img src={`/images/brand/anillo-${color}.svg`} alt="" aria-hidden="true" width={size} height={size} className={className} />;
}
