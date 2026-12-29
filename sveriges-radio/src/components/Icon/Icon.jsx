const PATHS = {
  play: "M7 4v16l13-8z",
  pause: "M6 4h4v16H6zM14 4h4v16h-4z",
  previous: "M6 5h2.5v14H6zM19 5v14L9 12z",
  next: "M15.5 5H18v14h-2.5zM5 5v14l10-7z",
  volume: "M3 9v6h4l6 5V4L7 9zM15.5 8a5 5 0 0 1 0 8v-2.4a3 3 0 0 0 0-3.2z",
  star: "M12 2.5l2.9 6.2 6.7.8-5 4.6 1.4 6.7-6-3.4-6 3.4 1.4-6.7-5-4.6 6.7-.8z",
};

// Decorative only: the button around it carries the label.
export default function Icon({ name }) {
  return (
    <svg className={`icon icon-${name}`} viewBox="0 0 24 24" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}
