import { useEffect, useState } from "react";
import { Play, Pause, Search } from "lucide-react";
import { usePlayer } from "../context/PlayerContext";
import "./ListenerHome.css";

export default function ListenerHome({ userName = "Listener" }) {
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(false);

  const DEFAULT_QUERY = "music";
  const [query, setQuery] = useState(DEFAULT_QUERY);

  // ✅ Global player
 const { playTrack, currentTrack, isPlaying, likeTrack } = usePlayer();
 console.log("SONGS:", songs);


  /* ================= FETCH SONGS ================= */
 const fetchSongs = async (searchTerm) => {
  setLoading(true);
  try {
    const res = await fetch(
      `https://itunes.apple.com/search?term=${searchTerm}&media=music&limit=30`
    );
    const data = await res.json();

    // 🔴 FORCE FILTER ONLY PLAYABLE SONGS
    const playableSongs = (data.results || []).filter(
      (song) => song.previewUrl && song.previewUrl.length > 0
    );

    console.log("PLAYABLE SONGS:", playableSongs);

    setSongs(playableSongs);
  } catch (err) {
    console.error(err);
  }
  setLoading(false);
};


  useEffect(() => {
    fetchSongs(DEFAULT_QUERY);
  }, []);

  /* ================= UI ================= */
  return (
    <div className="listener-home">

      {/* ===== HERO ===== */}
      <section className="hero">
        <div className="hero-left">
          <h1>
            Welcome back, <span>{userName}</span>
          </h1>
          <p>Your personal music universe on <b>ECHOLIVE</b></p>

          <form
            className="hero-search"
            onSubmit={(e) => {
              e.preventDefault();
              fetchSongs(query);
            }}
          >
            <Search size={18} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search songs, artists, moods..."
            />
          </form>
        </div>

        <div className="hero-right">
          <div className="stat-card">
            <h3>Music</h3>
            <span>Stream anytime</span>
          </div>
          <div className="stat-card">
            <h3>Podcasts</h3>
            <span>Daily talks</span>
          </div>
          <div className="stat-card">
            <h3>Live</h3>
            <span>Upcoming shows</span>
          </div>
        </div>
      </section>

      {/* ===== GENRES ===== */}
      <section className="genres">
        <h2>Browse by genre</h2>
        <div className="genre-row">
          {["Bollywood", "Pop", "Lo-fi", "Romantic", "Workout"].map((g) => (
            <button key={g} onClick={() => fetchSongs(g)}>
              {g}
            </button>
          ))}
        </div>
      </section>

      {/* ===== SONGS ===== */}
      <section className="songs-section">
       <h2>Recommended for you</h2>

{loading ? (
  <div className="loading">Loading music 🎶</div>
) : (
  <div className="music-grid">
    {songs.map((track, index) => {
      const active = currentTrack?.trackId === track.trackId;
      console.log(track.trackName, track.previewUrl);


      return (
        <div key={track.trackId} className="music-card">
          <img src={track.artworkUrl100} alt={track.trackName} />

          <div className="music-info">
            <h3>{track.trackName}</h3>
            <p>{track.artistName}</p>
          </div>
{track.previewUrl ? (
  <button
    className={`play-btn ${active ? "active" : ""}`}
    onClick={() => playTrack(songs, index)}
  >
    {active && isPlaying ? (
      <Pause size={18} />
    ) : (
      <Play size={18} />
    )}
  </button>
) : (
  <span className="no-audio">No preview</span>
)}


          {/* ❤️ LIKE BUTTON */}
          <button
            className="like-btn"
            onClick={() => likeTrack(track)}
          >
            
          </button>
        </div>
      );
    })}
  </div>
)}
 </section>
    </div>
  );
}
