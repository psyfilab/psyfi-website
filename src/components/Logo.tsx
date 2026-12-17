type LogoProps = {
  className?: string;
  /** On dark backgrounds the logo is turned fully white (the coral accents become white too). */
  onDark?: boolean;
  /** Ignore the site theme (used on blog slides, which have their own fixed design). */
  fixed?: boolean;
};

/**
 * PsyFi logo, loaded from /public/psyfi-logo.svg.
 * In dark mode the plum letters turn white and the coral "y" and dot stay coral
 * (the #psyfi-on-dark filter is defined once by <LogoFilters /> in the root layout).
 */
export function Logo({
  className = "",
  onDark = false,
  fixed = false,
}: LogoProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/psyfi-logo.svg"
      alt="PsyFi"
      draggable={false}
      className={`select-none ${onDark ? "brightness-0 invert" : ""} ${fixed || onDark ? "" : "dark:[filter:url(#psyfi-on-dark)]"
        } ${className}`}
    />
  );
}

/** Hidden SVG that holds the colour filter used by <Logo /> and the dark blog slides. Render once. */
export function LogoFilters() {
  return (
    <svg
      width="0"
      height="0"
      className="absolute"
      aria-hidden
      focusable="false"
    >
      <defs>
        <filter id="psyfi-on-dark" colorInterpolationFilters="sRGB">
          <feComponentTransfer in="SourceGraphic" result="dark">
            <feFuncR type="table" tableValues="1 1 0 0" />
          </feComponentTransfer>
          <feColorMatrix
            in="dark"
            type="matrix"
            values="1 0 0 0 0  1 0 0 0 0  1 0 0 0 0  0 0 0 0 1"
            result="mask"
          />
          <feComposite
            in="SourceGraphic"
            in2="mask"
            operator="arithmetic"
            k1="-1"
            k2="1"
            k3="1"
            k4="0"
            result="mixed"
          />
          <feComposite in="mixed" in2="SourceAlpha" operator="in" />
        </filter>
      </defs>
    </svg>
  );
}