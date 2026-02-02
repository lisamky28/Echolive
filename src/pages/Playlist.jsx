import { Plus, Music } from "lucide-react";
import { useEffect, useState } from "react";

export default function PlayList() {
  const [playlists, setPlaylists] = useState([]);
  const [name, setName] = useState("");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("playlists")) || [];
    setPlaylists(saved);
  }, []);

  const createPlaylist = () => {
    if (!name.trim()) return;

    const updated = [...playlists, { id: Date.now(), name, tracks: [] }];
    setPlaylists(updated);
    localStorage.setItem("playlists", JSON.stringify(updated));
    setName("");
  };

  return (
    <div className="screen">
      <h1>Playlists</h1>

      <div className="playlist-create">
        <input
          placeholder="New playlist name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button onClick={createPlaylist}>
          <Plus /> Create
        </button>
      </div>

      {playlists.length === 0 ? (
        <p className="empty-text">No playlists created yet</p>
      ) : (
        <div className="grid">
          {playlists.map((pl) => (
            <div className="card playlist-card" key={pl.id}>
              <Music size={28} />
              <h3>{pl.name}</h3>
              <p>{pl.tracks.length} songs</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
