import { createContext, useContext, useRef, useState } from "react";

const PlayerContext = createContext();

export function PlayerProvider({ children }) {
  const audioRef = useRef(new Audio());

  const [queue, setQueue] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [liked, setLiked] = useState([]);

  const currentTrack =
    currentIndex !== null ? queue[currentIndex] : null;

  /* ================= PLAY TRACK ================= */
  const playTrack = (track, list = []) => {
    if (!track) return;

    const src = track.previewUrl || track.url;
    if (!src) {
      alert("Audio not available");
      return;
    }

    // If same track → toggle
    if (
      currentTrack &&
      (currentTrack.trackId === track.trackId ||
        currentTrack.id === track.id)
    ) {
      togglePlay();
      return;
    }

    // Set queue only if provided
    if (list.length) {
      setQueue(list);
      setCurrentIndex(list.findIndex(
        (t) =>
          t.trackId === track.trackId || t.id === track.id
      ));
    } else {
      setQueue([track]);
      setCurrentIndex(0);
    }

    audioRef.current.src = src;
    audioRef.current.play();
    setIsPlaying(true);
  };

  /* ================= PLAY / PAUSE ================= */
  const togglePlay = () => {
    if (!audioRef.current || !currentTrack) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  /* ================= NEXT ================= */
  const next = () => {
    if (currentIndex === null || queue.length === 0) return;

    const nextIndex =
      currentIndex < queue.length - 1 ? currentIndex + 1 : 0;

    const nextTrack = queue[nextIndex];
    const src = nextTrack.previewUrl || nextTrack.url;
    if (!src) return;

    setCurrentIndex(nextIndex);
    audioRef.current.src = src;
    audioRef.current.play();
    setIsPlaying(true);
  };

  /* ================= PREVIOUS ================= */
  const prev = () => {
    if (currentIndex === null || queue.length === 0) return;

    const prevIndex =
      currentIndex > 0 ? currentIndex - 1 : queue.length - 1;

    const prevTrack = queue[prevIndex];
    const src = prevTrack.previewUrl || prevTrack.url;
    if (!src) return;

    setCurrentIndex(prevIndex);
    audioRef.current.src = src;
    audioRef.current.play();
    setIsPlaying(true);
  };

  /* ================= LIKE TRACK ================= */
  const likeTrack = (track) => {
    setLiked((prev) =>
      prev.find(
        (t) =>
          t.trackId === track.trackId || t.id === track.id
      )
        ? prev
        : [...prev, track]
    );
  };

  return (
    <PlayerContext.Provider
      value={{
        currentTrack,
        isPlaying,
        playTrack,
        togglePlay,
        next,
        prev,
        likeTrack,
        liked,
      }}
    >
      {children}
      <audio ref={audioRef} onEnded={next} />
    </PlayerContext.Provider>
  );
}

export const usePlayer = () => useContext(PlayerContext);
