import { Radio } from "lucide-react";

export default function Live() {
  return (
    <div className="screen">
      <h1>Live Shows</h1>
      <p className="subtitle">Upcoming live performances & streams</p>

      <div className="empty-state">
        <Radio size={40} />
        <p>No live shows scheduled</p>
      </div>
    </div>
  );
}
