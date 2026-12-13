import { useEffect, useMemo, useState } from "react";
import DeskScene from "./components/DeskScene.jsx";
import DetailPage from "./components/DetailPage.jsx";
import MediaStats from "./components/MediaStats.jsx";
import MediaPage from "./components/MediaPage.jsx";
import ThemeToggle from "./components/ThemeToggle.jsx";
import { contactLinks } from "./data/contact.js";
import { educationTabs } from "./data/education.js";
import { experienceEntries } from "./data/experience.js";
import { favoritePhotos, lifeEntries } from "./data/life.js";
import { offClockEntries } from "./data/offClock.js";
import { projectEntries } from "./data/projects.js";
import { sections } from "./data/sections.js";
import { getRoute, getRoutePath, getSectionPath } from "./utils/routing.js";

const THEME_STORAGE_KEY = "personal-site-theme";

function getStoredTheme() {
  return localStorage.getItem(THEME_STORAGE_KEY) === "dark" ? "dark" : "light";
}

function App() {
  const [route, setRoute] = useState(getRoute);
  const routeId = route.routeId;
  const [theme, setTheme] = useState(getStoredTheme);
  useEffect(() => {
    const handlePopState = () => setRoute(getRoute());

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  const currentSection = useMemo(
    () => sections.find((section) => section.id === routeId),
    [routeId],
  );
  const selectedLifeEntry = useMemo(() => {
    if (routeId !== "life" || route.segments[1] !== "blog") {
      return null;
    }

    return lifeEntries.find((entry) => entry.slug === route.segments[2] && entry.content) ?? null;
  }, [route.segments, routeId]);
  const selectedProjectEntry = useMemo(() => {
    if (routeId !== "projects" || route.segments[1] !== "blog") {
      return null;
    }

    return projectEntries.find((entry) => entry.slug === route.segments[2]) ?? null;
  }, [route.segments, routeId]);
  const goToSection = (id) => {
    window.history.pushState(null, "", getRoutePath([getSectionPath(id)]));
    setRoute(getRoute());
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const goHome = () => {
    window.history.pushState(null, "", import.meta.env.BASE_URL);
    setRoute(getRoute());
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const goToLifeEntry = (entry) => {
    window.history.pushState(
      null,
      "",
      getRoutePath([getSectionPath("life"), "blog", entry.slug]),
    );
    setRoute(getRoute());
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const goToProjectBlog = (entry) => {
    window.history.pushState(
      null,
      "",
      getRoutePath([getSectionPath("projects"), "blog", entry.slug]),
    );
    setRoute(getRoute());
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "light" ? "dark" : "light"));
  };

  if (routeId === "media") {
    return <main className="page-shell" data-theme={theme}><ThemeToggle theme={theme} onToggle={toggleTheme} />{route.segments[1] === "stats" ? <MediaStats /> : <MediaPage onBack={goHome} />}</main>;
  }

  if (currentSection) {
    return (
      <main
        className="page-shell"
        data-theme={theme}
      >
        <DetailPage
          themeControl={<ThemeToggle theme={theme} onToggle={toggleTheme} />}
          section={currentSection}
          experienceEntries={experienceEntries}
          educationTabs={educationTabs}
          favoritePhotos={favoritePhotos}
          lifeEntry={selectedLifeEntry}
          lifeEntries={lifeEntries}
          projectEntry={selectedProjectEntry}
          projectEntries={projectEntries}
          offClockEntries={offClockEntries}
          contactLinks={contactLinks}
          onBack={
            selectedLifeEntry
              ? () => goToSection("life")
              : selectedProjectEntry
                ? () => goToSection("projects")
                : goHome
          }
          backLabel={
            selectedLifeEntry
              ? "Back to side quests"
              : selectedProjectEntry
                ? "Back to projects"
                : "Back to desk"
          }
          onLifeEntryClick={goToLifeEntry}
          onProjectBlogClick={goToProjectBlog}
        />
      </main>
    );
  }

  return <DeskScene theme={theme} toggleTheme={toggleTheme} onSelect={goToSection} />;
}

export default App;
