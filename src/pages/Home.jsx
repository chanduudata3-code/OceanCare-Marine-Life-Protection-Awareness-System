import { ArrowDown, ArrowRight, ArrowUpRight, Fish, Heart, Waves } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading.jsx';
import { marineSpecies } from '../data/marineData.js';
import { useAuth } from '../context/AuthContext.jsx';

const topics = [
  { number: '01', title: 'Meet the life beneath the waves', text: 'From ancient sea turtles to tiny reef builders, every species has a story.', href: '/marine-life', link: 'Explore marine life', icon: Fish },
  { number: '02', title: 'See the ocean as a living system', text: 'Follow the connections between sunlight, food webs, currents, and climate.', href: '/ocean-science', link: 'Discover ocean science', icon: Waves },
  { number: '03', title: 'Turn care into everyday action', text: 'Small choices and stronger communities can help protect the blue we share.', href: '/take-action', link: 'Find your next step', icon: Heart },
];

export default function Home() {
  const featured = marineSpecies.filter((item) => ['sea-turtles', 'whales', 'coral-reefs'].includes(item.id));
  const { user } = useAuth();

  return (
    <>
      <section className="home-hero">
        <div className="hero-overlay" />
        <div className="hero-content">
          <span className="hero-kicker"><span className="live-dot" /> {user ? `Hello, ${user} — welcome back` : 'A little more ocean in your everyday'}</span>
          <h1>Our blue planet<br />is <em>worth protecting.</em></h1>
          <p>Get to know the ocean that sustains us. Discover its extraordinary life, understand the challenges it faces, and find a way to make a difference.</p>
          <div className="hero-actions">
            <Link className="button button-light" to="/marine-life">Explore the ocean <ArrowRight size={17} /></Link>
            <Link className="text-link light-link" to="/take-action">Ways to take action <ArrowUpRight size={16} /></Link>
          </div>
        </div>
        <a className="hero-scroll" href="#welcome"><span><ArrowDown size={16} /></span> Scroll to explore</a>
        <div className="hero-caption">A living world, connected to us all.</div>
      </section>

      <section className="welcome-section content-wrap" id="welcome">
        <div className="welcome-mark"><span>OCEAN<br />CARE</span></div>
        <div className="welcome-copy">
          <span className="eyebrow">A healthier ocean starts with understanding</span>
          <h2>More than a view.<br /><span>A world of life.</span></h2>
          <p>The ocean is home to an astonishing variety of life and helps shape the conditions we depend on. OceanCare makes marine science approachable, so anyone can get curious, learn something new, and feel part of its protection.</p>
          <Link className="text-link" to="/ocean-science">Why the ocean matters <ArrowRight size={16} /></Link>
        </div>
        <div className="welcome-aside">
          <div className="fact-number">70<span>%</span></div>
          <p>About 70% of Earth’s surface is covered by the ocean.</p>
          <span className="fact-source">NOAA Ocean Service</span>
        </div>
      </section>

      <section className="explore-section">
        <div className="content-wrap">
          <SectionHeading eyebrow="An ocean of discovery" title="Start anywhere. Stay curious." description="A few paths into the stories, science, and solutions that shape our relationship with the sea." />
          <div className="topic-grid">
            {topics.map(({ number, title, text, href, link, icon: Icon }) => (
              <article className="topic-card" key={number}>
                <div className="topic-card-top"><span>{number}</span><Icon size={21} strokeWidth={1.7} /></div>
                <h3>{title}</h3>
                <p>{text}</p>
                <Link to={href} className="text-link">{link} <ArrowRight size={16} /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="species-section content-wrap">
        <div className="species-heading">
          <SectionHeading eyebrow="Meet our neighbors" title="A few remarkable lives." description="Every marine species is part of a bigger story. Here are a few to meet first." />
          <Link className="text-link" to="/marine-life">Meet them all <ArrowRight size={16} /></Link>
        </div>
        <div className="featured-grid">
          {featured.map((species) => (
            <Link to="/marine-life" className="featured-card" key={species.id}>
              <img src={`https://images.unsplash.com/${species.image}?auto=format&fit=crop&w=750&q=80`} alt={species.alt} loading="lazy" />
              <span className="featured-overlay" />
              <span className="featured-label"><small>{species.scientific}</small><strong>{species.name}</strong></span>
              <span className="featured-arrow"><ArrowUpRight size={17} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-cta">
        <div className="home-cta-inner">
          <div><span className="eyebrow">A few questions. A fresh perspective.</span><h2>How well do you know<br />the ocean?</h2></div>
          <Link className="button button-light" to="/quiz">Take the 10-question quiz <ArrowRight size={17} /></Link>
        </div>
      </section>
    </>
  );
}
