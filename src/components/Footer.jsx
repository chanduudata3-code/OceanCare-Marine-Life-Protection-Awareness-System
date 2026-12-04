import { ArrowUpRight, Anchor } from 'lucide-react';
import { Link } from 'react-router-dom';

const references = [
  { name: 'NOAA Ocean Service', href: 'https://oceanservice.noaa.gov/' },
  { name: 'UNEP — Oceans and seas', href: 'https://www.unep.org/topics/ocean-seas' },
  { name: 'UNESCO Ocean Literacy', href: 'https://oceanliteracy.unesco.org/' },
  { name: 'IUCN Red List', href: 'https://www.iucnredlist.org/' },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-about">
          <Link className="brand footer-brand" to="/">
            <span className="brand-mark"><Anchor size={20} /></span>
            <span>ocean<span className="brand-light">care</span></span>
          </Link>
          <p>Curiosity is a current. Let it carry us toward a healthier ocean.</p>
        </div>
        <div>
          <h3>Explore</h3>
          <div className="footer-links">
            <Link to="/marine-life">Marine life</Link>
            <Link to="/ocean-science">Ocean science</Link>
            <Link to="/threats">Environmental threats</Link>
            <Link to="/take-action">Take action</Link>
            <Link to="/quiz">Knowledge quiz</Link>
          </div>
        </div>
        <div className="footer-sources">
          <h3>Keep learning</h3>
          <p>Our learning pages draw on trusted marine science.</p>
          {references.map((ref) => (
            <a key={ref.name} href={ref.href} target="_blank" rel="noreferrer">
              {ref.name} <ArrowUpRight size={13} />
            </a>
          ))}
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} OceanCare. For the love of the blue planet.</span>
        <span>Learn deeply. Live lightly.</span>
      </div>
    </footer>
  );
}
