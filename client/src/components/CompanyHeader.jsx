import './CompanyHeader.css';

export default function CompanyHeader() {
    return (
        <header className="bga-header">
            <button className="bga-brand">
                <div className="bga-logo">
                <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="100" height="100" rx="24" fill="#174B33" />
                    <path d="M50 20C50 20 70 30 70 50C70 70 50 80 50 80C50 80 30 70 30 50C30 30 50 20 50 20Z" fill="#328258" />
                    <path d="M30 65L50 55L70 65L50 75L30 65Z" fill="#FFFFFF" />
                    <circle cx="50" cy="45" r="10" fill="#F59E0B" />
                </svg>
                </div>
                <div className="bga-brand-text">
                <strong>PlatformLokal<span>.com</span></strong>
                <small>By Baktikita Global Abadi</small>
                </div>
            </button>
        </header>
    )
}