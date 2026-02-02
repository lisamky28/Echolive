import "./SelectRole.css";

export default function SelectRole({ onSelect }) {
  return (
    <div className="select-role">
      <h1>Choose your role</h1>
      <p>How do you want to use ECHOLIVE?</p>

      <div className="role-cards">
        <div className="role-card" onClick={() => onSelect("listener")}>
          🎧
          <h2>Listener</h2>
          <span>Stream music, podcasts & live shows</span>
        </div>

        <div className="role-card" onClick={() => onSelect("artist")}>
          🎤
          <h2>Artist</h2>
          <span>Upload music & host live shows</span>
        </div>
      </div>
    </div>
  );
}
