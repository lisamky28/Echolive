import { Home, Radio, Podcast, LogOut, Heart } from "lucide-react";
import "./Sidebar.css";

export default function Sidebar({ screen, setScreen, role, onLogout }) {
  return (
    <aside className="sidebar">
      <div className="logo">Echolive</div>

      <nav className="nav">
        <button
          onClick={() => setScreen("explore")}
          className={screen === "explore" ? "active" : ""}
        >
          <Home /> Home
        </button>

        <button
          onClick={() => setScreen("liked")}
          className={screen === "liked" ? "active" : ""}
        >
          <Heart /> Liked
        </button>

        <button
          onClick={() => setScreen("podcasts")}
          className={screen === "podcasts" ? "active" : ""}
        >
          <Podcast /> Podcasts
        </button>

        <button
          onClick={() => setScreen("live")}
          className={screen === "live" ? "active" : ""}
        >
          <Radio /> Live
        </button>

        {role === "artist" && (
          <button
            onClick={() => setScreen("artist")}
            className={screen === "artist" ? "active" : ""}
          >
            <Home /> Artist Studio
          </button>
        )}
      </nav>

      <button className="logout-btn" onClick={onLogout}>
        <LogOut /> Logout
      </button>
    </aside>
  );
}
