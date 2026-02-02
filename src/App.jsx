import { useState } from "react";
import Sidebar from "./components/Sidebar";
import MiniPlayer from "./components/MiniPlayer";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Explore from "./PlayerProvider/ListenerHome";
import Podcasts from "./pages/Podcasts";
import Live from "./pages/Live";
import Liked from "./PlayerProvider/Liked";
import SelectRole from "./pages/SelectRole";
import ArtistStudio from "./FeedProvider/ArtistStudio";

import "./App.css";

export default function App() {
  const [screen, setScreen] = useState("login");
  const [role, setRole] = useState(null);
  const [userName, setUserName] = useState("");

  /* ================= LOGIN ================= */
  if (screen === "login") {
    return (
      <Login
        onLogin={(name) => {
          setUserName(name);
          setScreen("selectRole");
        }}
        onRegister={() => setScreen("register")}
      />
    );
  }

  /* ================= REGISTER ================= */
  if (screen === "register") {
    return <Register onBack={() => setScreen("login")} />;
  }

  /* ================= ROLE SELECTION ================= */
  if (screen === "selectRole") {
    return (
      <SelectRole
        onSelect={(selectedRole) => {
          setRole(selectedRole);
          setScreen(selectedRole === "artist" ? "artist" : "explore");
        }}
      />
    );
  }

  /* ================= MAIN APP ================= */
  return (
    <div className="app">
      <div className="app-shell">
        <Sidebar
          role={role}
          userName={userName}
          screen={screen}
          setScreen={setScreen}
          onLogout={() => {
            setScreen("login");
            setRole(null);
            setUserName("");
          }}
        />

        <main className="main">
          {screen === "explore" && <Explore userName={userName} />}
          {screen === "liked" && <Liked />}
          {screen === "podcasts" && <Podcasts />}
          {screen === "live" && <Live />}
          {screen === "artist" && <ArtistStudio />}
        </main>
      </div>

      {/* ✅ GLOBAL MINI PLAYER */}
      <MiniPlayer />
    </div>
  );
}
