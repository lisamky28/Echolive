import { createContext, useContext, useEffect, useState } from "react";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { db } from "../firebase";

const FeedContext = createContext();

export const FeedProvider = ({ children }) => {
  const [tracks, setTracks] = useState([]);
  const [posts, setPosts] = useState([]);
  const [podcasts, setPodcasts] = useState([]);
  const [shows, setShows] = useState([]);

  useEffect(() => {
    const unsubTracks = onSnapshot(
      query(collection(db, "tracks"), orderBy("createdAt", "desc")),
      snap => setTracks(snap.docs.map(d => ({ id: d.id, ...d.data() })))
    );

    const unsubPosts = onSnapshot(
      query(collection(db, "posts"), orderBy("createdAt", "desc")),
      snap => setPosts(snap.docs.map(d => ({ id: d.id, ...d.data() })))
    );

    const unsubPodcasts = onSnapshot(
      query(collection(db, "podcasts"), orderBy("createdAt", "desc")),
      snap => setPodcasts(snap.docs.map(d => ({ id: d.id, ...d.data() })))
    );

    const unsubShows = onSnapshot(
      query(collection(db, "shows"), orderBy("createdAt", "desc")),
      snap => setShows(snap.docs.map(d => ({ id: d.id, ...d.data() })))
    );

    return () => {
      unsubTracks();
      unsubPosts();
      unsubPodcasts();
      unsubShows();
    };
  }, []);

  return (
    <FeedContext.Provider value={{ tracks, posts, podcasts, shows }}>
      {children}
    </FeedContext.Provider>
  );
};

export const useFeed = () => useContext(FeedContext);
