export default function ThemeToggle({ theme, onToggle }) {
  const light = theme === "light";
  const label = light ? "Switch to dark mode" : "Switch to light mode";
  return (
    <button className="theme-toggle" type="button" aria-label={label}
      title={label} data-light={light} onClick={onToggle}>
      <svg viewBox="0 0 40 18" shapeRendering="crispEdges" aria-hidden="true">
        <g className="stars" fill="#fff5cb">
          <path d="M6 3h1v1h1v1H7v1H6V5H5V4h1zM14 7h1v1h-1zM19 3h1v1h-1zM10 9h1v1h-1z"/>
        </g>
        <g className="clouds" fill="#fff4da">
          <path d="M23 7h2V5h2V4h4v1h2v2h3v1H23zM17 10h2V9h4v1h2v1h-8z"/>
        </g>
        <g className="orb">
          {light ? <circle cx="9" cy="8" r="5.5" fill="#fff8ad"/> :
            <path fill="#fff7ce" d="M10 2a6 6 0 1 0 5 8A6 6 0 0 1 10 2"/>}
        </g>
        <path fill="currentColor" d="M0 11h4v1h4v2h4v1h3v-2h3v-2h4v-1h3v2h3v1h4v-2h4V9h4v9H0z"/>
        <path fill="#201d41" d="M0 13h6v1h4v1h8v1h8v-2h5v-1h5v-2h4v7H0z"/>
      </svg>
    </button>
  );
}
