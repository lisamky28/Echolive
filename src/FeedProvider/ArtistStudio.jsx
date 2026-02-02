import { useState, useEffect } from "react";
import "./ArtistStudio.css";

// Cloudinary
import { uploadToCloudinary } from "../utils/uploadCloudinary";
import { useFeed } from "../context/FeedContext";

// Firestore
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../firebase";

export default function ArtistStudio() {
  const { setPosts, setTracks, setPodcasts, setShows } = useFeed();

  /* ================= STATE ================= */
  const [post, setPost] = useState("");

  const [trackFile, setTrackFile] = useState(null);
  const [podcastFile, setPodcastFile] = useState(null);

  const [trackUploading, setTrackUploading] = useState(false);
  const [podcastUploading, setPodcastUploading] = useState(false);

  const [trackData, setTrackData] = useState({
    title: "",
    genre: "",
    mood: "",
  });

  const [podcastData, setPodcastData] = useState({
    title: "",
    duration: "",
    description: "",
  });

  const [showData, setShowData] = useState({
    title: "",
    date: "",
    time: "",
    link: "",
  });

  /* ================= LIVE FEED SYNC ================= */
  useEffect(() => {
    const unsubTracks = onSnapshot(
      query(collection(db, "tracks"), orderBy("createdAt", "desc")),
      (snap) =>
        setTracks(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
    );

    const unsubPodcasts = onSnapshot(
      query(collection(db, "podcasts"), orderBy("createdAt", "desc")),
      (snap) =>
        setPodcasts(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
    );

    const unsubShows = onSnapshot(
      query(collection(db, "shows"), orderBy("createdAt", "desc")),
      (snap) =>
        setShows(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
    );

    const unsubPosts = onSnapshot(
      query(collection(db, "posts"), orderBy("createdAt", "desc")),
      (snap) =>
        setPosts(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
    );

    return () => {
      unsubTracks();
      unsubPodcasts();
      unsubShows();
      unsubPosts();
    };
  }, [setTracks, setPodcasts, setShows, setPosts]);

  /* ================= ACTIONS ================= */

  // 🎵 Save Track
  const saveTrack = async () => {
    if (!trackData.title || !trackFile) {
      alert("Enter track title and select MP3");
      return;
    }

    if (trackFile.type !== "audio/mpeg") {
      alert("Only MP3 allowed");
      return;
    }

    setTrackUploading(true);
    const url = await uploadToCloudinary(trackFile, "tracks");
    setTrackUploading(false);

    if (!url) return;

    await addDoc(collection(db, "tracks"), {
      ...trackData,
      url,
      createdAt: serverTimestamp(),
    });

    setTrackData({ title: "", genre: "", mood: "" });
    setTrackFile(null);
  };

  // 🎙 Save Podcast
  const savePodcast = async () => {
    if (!podcastData.title || !podcastFile) {
      alert("Enter podcast title and select file");
      return;
    }

    setPodcastUploading(true);
    const url = await uploadToCloudinary(podcastFile, "podcasts");
    setPodcastUploading(false);

    if (!url) return;

    await addDoc(collection(db, "podcasts"), {
      ...podcastData,
      url,
      createdAt: serverTimestamp(),
    });

    setPodcastData({ title: "", duration: "", description: "" });
    setPodcastFile(null);
  };

  // 📅 Schedule Live Show
  const scheduleShow = async () => {
    if (!showData.title) return;

    await addDoc(collection(db, "shows"), {
      ...showData,
      createdAt: serverTimestamp(),
    });

    setShowData({ title: "", date: "", time: "", link: "" });
  };

  // 📝 Artist Post
  const createPost = async () => {
    if (!post.trim()) return;

    await addDoc(collection(db, "posts"), {
      content: post,
      createdAt: serverTimestamp(),
    });

    setPost("");
  };

  /* ================= UI ================= */
  return (
    <div className="artist-studio">
      <header className="artist-header">
        <h1>Artist Studio</h1>
        <p>Manage music, podcasts & live shows</p>
      </header>

      <section className="artist-grid">

        {/* ADD TRACK */}
        <div className="artist-card">
          <h2>Add Track (MP3)</h2>

          <input
            placeholder="Track title"
            value={trackData.title}
            onChange={(e) =>
              setTrackData({ ...trackData, title: e.target.value })
            }
          />

          <input
            placeholder="Genre"
            value={trackData.genre}
            onChange={(e) =>
              setTrackData({ ...trackData, genre: e.target.value })
            }
          />

          <input
            placeholder="Mood"
            value={trackData.mood}
            onChange={(e) =>
              setTrackData({ ...trackData, mood: e.target.value })
            }
          />

          <input
            type="file"
            accept="audio/mpeg"
            onChange={(e) => setTrackFile(e.target.files[0])}
          />

          {trackFile && <audio controls src={URL.createObjectURL(trackFile)} />}

          <button
            className="primary-btn"
            onClick={saveTrack}
            disabled={trackUploading}
          >
            {trackUploading ? "Uploading..." : "Save Track"}
          </button>
        </div>

        {/* ADD PODCAST */}
        <div className="artist-card">
          <h2>Add Podcast</h2>

          <input
            placeholder="Episode title"
            value={podcastData.title}
            onChange={(e) =>
              setPodcastData({ ...podcastData, title: e.target.value })
            }
          />

          <input
            placeholder="Duration"
            value={podcastData.duration}
            onChange={(e) =>
              setPodcastData({ ...podcastData, duration: e.target.value })
            }
          />

          <textarea
            placeholder="Description"
            value={podcastData.description}
            onChange={(e) =>
              setPodcastData({ ...podcastData, description: e.target.value })
            }
          />

          <input
            type="file"
            accept="audio/mpeg,video/mp4"
            onChange={(e) => setPodcastFile(e.target.files[0])}
          />

          <button
            className="primary-btn"
            onClick={savePodcast}
            disabled={podcastUploading}
          >
            {podcastUploading ? "Uploading..." : "Save Podcast"}
          </button>
        </div>

        {/* LIVE SHOW */}
        <div className="artist-card">
          <h2>Schedule Live Show</h2>

          <input
            placeholder="Show title"
            value={showData.title}
            onChange={(e) =>
              setShowData({ ...showData, title: e.target.value })
            }
          />

          <input
            type="date"
            value={showData.date}
            onChange={(e) =>
              setShowData({ ...showData, date: e.target.value })
            }
          />

          <input
            type="time"
            value={showData.time}
            onChange={(e) =>
              setShowData({ ...showData, time: e.target.value })
            }
          />

          <input
            placeholder="Platform / Link"
            value={showData.link}
            onChange={(e) =>
              setShowData({ ...showData, link: e.target.value })
            }
          />

          <button className="primary-btn" onClick={scheduleShow}>
            Schedule
          </button>
        </div>

        {/* POST */}
        <div className="artist-card full">
          <h2>Artist Post</h2>
          <textarea
            placeholder="Share an update with fans..."
            value={post}
            onChange={(e) => setPost(e.target.value)}
          />
          <button className="primary-btn" onClick={createPost}>
            Post
          </button>
        </div>

      </section>
    </div>
  );
}
