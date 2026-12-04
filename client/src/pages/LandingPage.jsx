import CompanyHeader from "../components/CompanyHeader";
import CompanyHero from "../components/CompanyHero";
import DivisionCard from "../components/DivisionCard";
import CompanyFooter from "../components/CompanyFooter";
import data from "../data/company-data.json";
import "./LandingPage.css";

export default function LandingPage() {
  return (
    <div className="bga-app-wrapper">
        {/* HEADER */}
        <CompanyHeader />

        {/* HERO SECTION */}
        <CompanyHero />

        {/* VISI / MANIFESTO (Teks statis) */}
        <section className="bga-vision">
            <p>
            {data.company.desc}
            </p>
        </section>

        {/* DIVISI SECTION */}
        <section className="bga-divisions">
            <div className="bga-section-title">
            <h3>PlatformLokal.com</h3>
            <p>Pilih platform yang ingin Anda jelajahi.</p>
            </div>
            <div className="bga-grid">
            {data.divisions.map((div) => (
                <DivisionCard key={div.id} division={div} />
            ))}
            </div>
        </section>
        
        {/* Footer */}
        <CompanyFooter />
    </div>
  );
}