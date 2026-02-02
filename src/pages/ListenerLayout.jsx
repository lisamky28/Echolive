import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";
import MiniPlayer from "../components/MiniPlayer";

export default function ListenerLayout() {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ marginLeft: "220px", width: "100%" }}>
        <Outlet />
      </div>
      <MiniPlayer />
    </div>
  );
}
