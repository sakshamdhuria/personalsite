import coast from "../assets/life/norcal-2025/coast.webp";
import redwoods from "../assets/life/norcal-2025/redwoods.webp";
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

function DeskMotion() {
  return (
    <div className="desk-motion" aria-hidden="true">
      <svg className="steam" viewBox="0 0 86 158" preserveAspectRatio="none">
        <path pathLength="100" d="M48 157 C53 135 16 130 45 105 S19 70 44 48 S40 22 27 5" />
        <path pathLength="100" d="M38 157 C39 140 6 123 31 105 S1 77 21 57 S31 27 13 12" />
      </svg>
      <div className="editor-line"><i /></div>
      <div className="bridge-lane">
        <i /><i /><i />
      </div>
      {Array.from({ length: 12 }, (_, index) => (
        <i className="sun-dust" key={index} style={{
          left: (3 + (index * 17) % 31) + "%",
          top: (30 + (index * 23) % 55) + "%",
          animationDuration: (10 + index % 6) + "s",
          animationDelay: -index * 3.7 + "s",
        }} />
      ))}
    </div>
  );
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
        <svg className="engraving" aria-hidden="true" viewBox="0 0 86 44">
          <path d="M36 7 Q24 0 10 9 Q-3 19 23 21 Q43 24 25 35 Q14 42 4 35 M48 6 L46 38 M44 7 Q80 0 80 20 Q80 37 43 38" />
        </svg>
        <Reflections />
        <DeskMotion />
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
                {name === "camera" && <i className="lens" aria-hidden="true" />}
                {name === "badge" && <NameBadge />}
                {name === "cabinet" && <img className={opening ? "open" : ""} src={door} alt="" />}
                {name === "photos" && <>
                  <img src={coast} alt="" />
                  <img src={redwoods} alt="" />
                </>}
                <span>{label}</span>
              </Element>
            );
          })}
        </nav>
      </div>
    </main>
  );
}
