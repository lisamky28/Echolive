import { Heart, ListMusic, Clock } from "lucide-react";

export default function Library() {
  return (
    <div className="screen">
      <h1>Your Library</h1>

      <div className="grid">
        <div className="card library-card">
          <Heart size={28} />
          <h3>Liked Songs</h3>
          <p>Your favorite tracks</p>
        </div>

        <div className="card library-card">
          <ListMusic size={28} />
          <h3>Playlists</h3>
          <p>Custom collections</p>
        </div>

        <div className="card library-card">
          <Clock size={28} />
          <h3>Recently Played</h3>
          <p>Your listening history</p>
        </div>
      </div>
    </div>
  );
}
