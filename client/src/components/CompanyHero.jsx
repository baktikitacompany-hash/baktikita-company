import data from "../data/company-data.json";
import "./CompanyHero.css";

export default function CompanyHero() {
  return (
    <section 
      className="bga-hero" 
      style={{
        backgroundImage: `linear-gradient(135deg, rgba(15, 46, 34, 0.85) 0%, rgba(38, 115, 77, 0.85) 100%), url(${data.hero.image})`,
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}
    >
      <div className="bga-hero-content">
        <div className="bga-philosophy-badge">
          <span className="bga-diamond"></span>
          <span className="bga-philosophy-text">{data.hero.badge}</span>
          <span className="bga-diamond"></span>
        </div>
        <h1>{data.hero.title}</h1>
        <p className="bga-slogan">{data.hero.slogan}</p>
      </div>
    </section>
  );
}