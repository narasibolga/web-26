export function GalleryEmptyIllustration() {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-24"
      aria-hidden="true"
    >
      <rect
        x="14"
        y="18"
        width="92"
        height="84"
        rx="8"
        pathLength={1}
        className="svg-draw"
      />
      <circle
        cx="86"
        cy="42"
        r="7"
        className="compass-float fill-primary"
        style={{ transformOrigin: "86px 42px" }}
      />
      <path
        d="M14 80 L40 54 L58 70 L78 48 L106 76"
        pathLength={1}
        className="svg-draw fill-primary/20 [animation-delay:300ms]"
      />
    </svg>
  );
}
