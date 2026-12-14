import { getRoutePath } from "../utils/routing.js";
import { useEffect, useMemo, useRef, useState } from "react";
import mediaEntries from "../data/media.json";
import "./media.css";
import "./journal.css";

const categories = ["All", "Movies", "Anime", "TV Shows", "Dramas"];
const genres = [...new Set(mediaEntries.flatMap((entry) => entry.genres ?? []))].sort();
const dramaTypes = ["All dramas", "K-drama", "C-drama", "J-drama", "Taiwanese"];
const matchesDramaType = (entry, type) => type === "All dramas" || (type === "Unassigned" ? !entry.dramaTypes?.length : entry.dramaTypes?.includes(type));
const dateLabel = (value) => new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(new Date(`${value}T12:00:00`));


const monthLabel = (month) => new Intl.DateTimeFormat("en-US", {
  month: "long", year: "numeric",
}).format(new Date(month + "-01T12:00:00"));

function groupEntries(entries, alphabetical) {
  const groups = new Map();
  for (const entry of entries) {
    const key = alphabetical ? entry.title[0].toUpperCase().replace(/[0-9]/, "0–9") : entry.date.slice(0, 7);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(entry);
  }
  return [...groups];
}

const months = groupEntries(mediaEntries, false).sort(([a], [b]) => a.localeCompare(b)).slice(-12);
const busiest = Math.max(...months.map(([, entries]) => entries.length));

function JournalEntries({ entries, alphabetical }) {
  return groupEntries(entries, alphabetical).map(([key, titles]) => (
    <section className="log-group" key={key}>
      <h2>{alphabetical ? key : monthLabel(key)} <small>{titles.length}</small></h2>
      {titles.map(entry => (
        <article className="log-entry" key={entry.id} data-category={entry.category}>
          <time dateTime={entry.date}>{dateLabel(entry.date)}</time>
          <h3>{entry.title}</h3>
          <span className="format">{entry.dramaTypes?.join(" / ") || entry.category}</span>
          <span className="log-genres">{entry.genres?.join(" · ")}</span>
        </article>
      ))}
    </section>
  ));
}

export default function MediaPage({ onBack }) {
  const [category, setCategory] = useState("All");
  const [dramaType, setDramaType] = useState("All dramas");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("recent");
  const [selectedGenres, setSelectedGenres] = useState([]);
  const genrePickerRef = useRef(null);

  useEffect(() => {
    function closeOnOutsideClick(event) {
      const picker = genrePickerRef.current;
      if (picker?.open && !picker.contains(event.target)) picker.open = false;
    }

    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, []);

  const toggleGenre = (tag) => setSelectedGenres((current) =>
    current.includes(tag) ? current.filter((item) => item !== tag) : [...current, tag],
  );
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("All years");
  const years = [...new Set(mediaEntries.map((entry) => entry.date.slice(0, 4)))].sort().reverse();
  const visible = useMemo(() => mediaEntries.filter((entry) =>
    (category === "All" || entry.category === category) &&
    (category !== "Dramas" || matchesDramaType(entry, dramaType)) &&
    (!selectedGenres.length || selectedGenres.some((tag) => entry.genres?.includes(tag))) &&
    (!month || entry.date.startsWith(month)) &&
    (year === "All years" || entry.date.startsWith(year)) &&
    entry.title.toLowerCase().includes(query.trim().toLowerCase()),
  ).sort((a, b) => sort === "title" ? a.title.localeCompare(b.title) : sort === "oldest" ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date)), [category, dramaType, selectedGenres, query, sort, year, month]);
  const reset = () => { setMonth(""); setCategory("All"); setDramaType("All dramas"); setQuery(""); setSelectedGenres([]); setYear("All years"); setSort("recent"); };

  return <section className="media-page journal" aria-labelledby="media-title">
    <header className="media-nav"><button onClick={onBack} type="button">← Back to desk</button><a href={getRoutePath(["media", "stats"])}>Media stats →</a></header>
    <div className="journal-heading">
      <div>
        <p>Saksham Dhuria / {mediaEntries.length} titles</p>
        <h1 id="media-title">Watch <em>journal</em></h1>
      </div>
      <div className="log-history" role="group" aria-label="Filter by month">
        <small>Logged by month</small>
        {months.map(([key, titles]) => {
          const label = monthLabel(key) + " · " + titles.length + (titles.length === 1 ? " title" : " titles");
          return (
            <button key={key} aria-pressed={month === key} aria-label={label}
              onClick={() => { setYear("All years"); setMonth(month === key ? "" : key); }}>
              <span>{label}</span>
              <i style={{height: (titles.length / busiest * 52) + "px"}} />
              {monthLabel(key)[0]}
            </button>
          );
        })}
      </div>
    </div>
    <div className="media-library">
      <div className="media-filters" aria-label="Filter by media category">{categories.map((item) => <button key={item} type="button" aria-pressed={category === item} className={category === item ? "is-selected" : ""} onClick={() => { setCategory(item); setDramaType("All dramas"); }}>{item}<span>{item === "All" ? mediaEntries.length : mediaEntries.filter((entry) => entry.category === item).length}</span></button>)}</div>
      {category === "Dramas" && <div className="media-filters media-drama-filters" aria-label="Filter dramas by country">{dramaTypes.map((type) => <button key={type} data-drama-type={type} type="button" aria-pressed={dramaType === type} className={dramaType === type ? "is-selected" : ""} onClick={() => setDramaType(type)}>{type}<span>{mediaEntries.filter((entry) => entry.category === "Dramas" && matchesDramaType(entry, type)).length}</span></button>)}</div>}
      <div className="media-tools"><label className="media-search"><span aria-hidden="true">⌕</span><span className="media-sr">Search titles</span><input type="search" placeholder="Find a title…" value={query} onChange={(event) => setQuery(event.target.value)} /></label><label><span className="media-sr">Filter by log year</span><select value={year} onChange={(event) => { setMonth(""); setYear(event.target.value); }}><option>All years</option>{years.map((item) => <option key={item}>{item}</option>)}</select></label><details className="media-genre-picker" ref={genrePickerRef}>
        <summary>{selectedGenres.length ? `Genres (${selectedGenres.length})` : "All genres"}</summary>
        <fieldset>
          <legend className="media-sr">Filter by genre</legend>
          <button type="button" disabled={!selectedGenres.length} onClick={() => setSelectedGenres([])}>Clear genres</button>
          {genres.map((tag) => <label key={tag}>
            <input type="checkbox" checked={selectedGenres.includes(tag)} onChange={() => toggleGenre(tag)} />
            {tag} ({mediaEntries.filter((entry) => entry.genres?.includes(tag)).length})
          </label>)}
        </fieldset>
      </details><label><span className="media-sr">Sort collection</span><select value={sort} onChange={(event) => setSort(event.target.value)}><option value="recent">Recently logged</option><option value="oldest">Oldest logged</option><option value="title">Title A–Z</option></select></label></div>
      <div className="journal-summary">
        <p role="status">{visible.length} {visible.length === 1 ? "title" : "titles"}{month && " · " + monthLabel(month)}</p>
        {(month || query || category !== "All" || year !== "All years" || selectedGenres.length > 0) &&
          <button type="button" onClick={reset}>Clear filters ×</button>}
      </div>
      <JournalEntries entries={visible} alphabetical={sort === "title"} />
      {visible.length === 0 && <div className="media-empty"><h3>No titles found.</h3><p>Try another title or clear your filters.</p><button type="button" onClick={reset}>Reset filters</button></div>}
      <footer className="media-footer"><p>Updated November 26, 2026<br />Dates show when I logged each entry. A log entry doesn’t imply a completed series.</p></footer>
    </div>
  </section>;
}
