import NameBadge from "./NameBadge";
import { useEffect, useRef, useState } from "react";
import ThemeToggle from "./ThemeToggle";
import room from "../assets/ui/room.webp";
import litCabinet from "../assets/ui/lit-cabinet.webp";
import door from "../assets/ui/door.webp";
import night from "../assets/ui/night.webp";
import { sections } from "../data/sections";
import { getRoutePath, getSectionPath } from "../utils/routing";
import "./desk.css";

// Bounds in the original 1586 × 992 illustration.
const objects = [
  ["projects", "laptop", 542, 575, 409, 320],
  ["experience", "badge", 450, 215, 104, 340],
  ["education", "cap", 275, 405, 171, 123],
  ["life", "camera", 300, 685, 222, 154],
  ["contact", "phone", 210, 533, 210, 120],
  ["off-clock", "cabinet", 27, 35, 525, 179],
  ["life", "photos", 289, 224, 155, 135],
  ["education", "books", 0, 680, 262, 157],
  ["projects", "console", 35, 414, 237, 99],
  ["off-clock", "headphones", 1127, 747, 245, 128],
  ["theme", "lamp", 1270, 427, 193, 169],
  ["motion", "coffee", 978, 717, 137, 122],
];

function Reflections() {
  return Array.from({ length: 26 }, (_, i) => (
    <i key={i} className="glint" style={{
      left: (74 + (i * 3.7) % 8) + "%",
      top: (40.6 + (i * 1.9) % 7) + "%",
      animationDelay: -i * .37 + "s",
    }} />
  ));
}

export default function DeskScene({ theme, toggleTheme, onSelect }) {
  const [paused, setPaused] = useState(() => localStorage.getItem("desk-paused") === "true");
  const [opening, setOpening] = useState(false);
  const timer = useRef();
  const dark = theme === "dark";
  useEffect(() => () => clearTimeout(timer.current), []);

  function activate(event, id, name) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (opening) return;
    if (id === "theme") return toggleTheme();
    if (id === "motion") {
      localStorage.setItem("desk-paused", String(!paused));
      setPaused(!paused);
      return;
    }
    if (name === "cabinet" && !paused && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOpening(true);
      timer.current = setTimeout(() => onSelect(id), 950);
    } else {
      onSelect(id);
    }
  }

  return (
    <main className="studio" aria-label="Saksham Dhuria’s desk" data-paused={paused} data-night={dark}>
      <ThemeToggle theme={theme} onToggle={toggleTheme} />
      <div className="room">
        <img className="scenery" src={room} alt="" fetchPriority="high" />
        <img className="night lit-cabinet" src={litCabinet} alt="" />
        <img className="night" src={night} alt="" />
        <Reflections />
        {dark && <i className="bulb" />}
        <i className="meteor" />
        <nav aria-label="Explore the desk">
          {objects.map(([id, name, x, y, width, height], index) => {
            const section = sections.find(item => item.id === id);
            const Element = section ? "a" : "button";
            const label = section?.eyebrow ?? (id === "theme"
              ? dark ? "Switch to sunrise" : "Switch to night"
              : paused ? "Play animations" : "Pause animations");
            return (
              <Element key={name} className={name}
                href={section ? getRoutePath([getSectionPath(id)]) : undefined}
                aria-label={label}
                onClick={event => activate(event, id, name)}
                style={{
                  left: x / 1586 * 100 + "%", top: y / 992 * 100 + "%",
                  width: width / 1586 * 100 + "%", height: height / 992 * 100 + "%",
                  "--delay": index * 1.1 + "s",
                }}>
                {name === "badge" && <NameBadge />}
                {name === "cabinet" && <img className={opening ? "open" : ""} src={door} alt="" />}
                <span>{label}</span>
              </Element>
            );
          })}
        </nav>
      </div>
    </main>
  );
}
