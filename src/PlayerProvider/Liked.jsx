import { usePlayer } from "../context/PlayerContext";

export default function Liked() {
  const { liked, playTrack } = usePlayer();

  return (
    <div className="listener-home">
      <h2>❤️ Liked Songs</h2>

      {liked.length === 0 && <p>No liked songs yet</p>}

      {liked.map((track, i) => (
        <div key={i} className="music-card">
          <img src={track.image || track.artwork} alt={track.title} />
          <div className="music-info">
            <h3>{track.title}</h3>
            <p>{track.artist}</p>
          </div>

          <button onClick={() => playTrack(track)}>
            ▶
          </button>
        </div>
      ))}
    </div>
  );
}
