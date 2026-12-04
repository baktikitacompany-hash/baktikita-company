import "./DivisionCard.css";

export default function DivisionCard({ division }) {
  return (
    <div className={`bga-card ${division.id}`}>
      <div className="bga-card-icon">{division.icon}</div>
      <div className="bga-card-content">
        <h3>{division.title}</h3>
        <p>{division.desc}</p>
      </div>
      <a href={division.link} className="bga-card-action">
        {division.action}<span>⏳</span>
      </a>
    </div>
  );
}