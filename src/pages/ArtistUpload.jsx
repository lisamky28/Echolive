import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";
import { uploadToCloudinary } from "../utils/uploadCloudinary";

export default function ArtistUpload() {
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [file, setFile] = useState(null);
  const [url, setUrl] = useState("");

  const uploadTrack = async () => {
    let finalUrl = url;
    if (file) finalUrl = await uploadToCloudinary(file, "tracks");
    if (!title || !finalUrl) return alert("Missing data");

    await addDoc(collection(db, "tracks"), {
      title,
      url: finalUrl,
      createdAt: serverTimestamp(),
    });
  };

  const uploadPost = async () => {
    if (!text) return;
    await addDoc(collection(db, "posts"), {
      text,
      createdAt: serverTimestamp(),
    });
  };

  return (
    <div>
      <h1>Artist Upload</h1>

      <h3>Upload Track / Podcast</h3>
      <input placeholder="Title" onChange={e => setTitle(e.target.value)} />
      <input placeholder="Paste URL (optional)" onChange={e => setUrl(e.target.value)} />
      <input type="file" accept="audio/*,video/*" onChange={e => setFile(e.target.files[0])} />
      <button onClick={uploadTrack}>Upload Media</button>

      <h3>Create Post</h3>
      <textarea onChange={e => setText(e.target.value)} />
      <button onClick={uploadPost}>Post</button>
    </div>
  );
}
