import { Play, Pause, SkipBack, SkipForward, Heart } from "lucide-react";
import { usePlayer } from "../context/PlayerContext";
import { useState } from "react";
import "./MiniPlayer.css";

export default function MiniPlayer() {
  const {
    currentTrack,
    isPlaying,
    togglePlay,
    next,
    prev,
    likeTrack,
  } = usePlayer();
  

  const [toast, setToast] = useState(false);

  if (!currentTrack) return null;

  const handleLike = () => {
    likeTrack(currentTrack);
    setToast(true);
    setTimeout(() => setToast(false), 2000);
  };

  return (
    <>
      <div className="mini-player">
        <img src={currentTrack.artworkUrl100} alt="" />

        <div className="track-info">
          <h4>{currentTrack.trackName}</h4>
          <p>{currentTrack.artistName}</p>
        </div>

        <div className="controls">
          <button onClick={prev}><SkipBack /></button>
          <button onClick={togglePlay}>
            {isPlaying ? <Pause /> : <Play />}
          </button>
          <button onClick={next}><SkipForward /></button>
        </div>

        <button className="like-btn" onClick={handleLike}>
          <Heart />
        </button>
      </div>

      {toast && <div className="toast">❤️ Added to Liked Playlist</div>}
    </>
  );
}
