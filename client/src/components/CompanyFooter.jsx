import "./CompanyFooter.css";

export default function CompanyFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bga-footer-simple">
      <p>© {currentYear} Baktikita Global Abadi. Hak Cipta Dilindungi.</p>
    </footer>
  );
}