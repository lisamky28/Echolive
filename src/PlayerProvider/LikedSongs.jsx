import { Play } from "lucide-react";
import { usePlayer } from "../context/PlayerContext";
import "./LikedSongs.css";

export default function LikedSongs() {
  const { liked = [], playTrack } = usePlayer();

  if (liked.length === 0) {
    return (
      <div className="liked-page empty">
        <h2>Liked Songs</h2>
        <p>No liked songs yet 💔</p>
      </div>
    );
  }

  return (
    <div className="liked-page">
      <h2>Liked Songs</h2>

      <div className="liked-list">
        {liked.map((track) => (
          <div key={track.trackId} className="liked-item">
            <img src={track.artworkUrl100} alt="" />

            <div className="info">
              <h4>{track.trackName}</h4>
              <p>{track.artistName}</p>
            </div>

            <button onClick={() => playTrack(track, liked)}>
              <Play size={18} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
