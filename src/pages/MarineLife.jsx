import { ArrowUpRight, Leaf, MapPin, Sparkles } from 'lucide-react';
import PageIntro from '../components/PageIntro.jsx';
import { marineSpecies } from '../data/marineData.js';

const references = [
  { label: 'NOAA Fisheries — Protected species', href: 'https://www.fisheries.noaa.gov/species-directory' },
  { label: 'IUCN Red List of Threatened Species', href: 'https://www.iucnredlist.org/' },
  { label: 'NOAA Coral Reef Conservation Program', href: 'https://coralreef.noaa.gov/' },
];

export default function MarineLife() {
  return (
    <>
      <PageIntro eyebrow="Life beneath the surface" title={<>A world full of<br /><em>extraordinary life.</em></>} description="Meet a few of the animals and ecosystems that make the ocean endlessly fascinating—and understand what they need to thrive." image="https://images.unsplash.com/photo-1546026423-cc4642628d2b?auto=format&fit=crop&w=2000&q=85" imageAlt="Sunlight on a coral reef" />
      <section className="content-wrap species-directory">
        <div className="directory-intro">
          <span className="eyebrow">Seven stories from the sea</span>
          <p>These are only a small glimpse of marine biodiversity. Tap into each story to learn where it lives, what it contributes, and what puts it at risk.</p>
        </div>
        <div className="marine-list">
          {marineSpecies.map((species, index) => (
            <article className={`marine-card${index % 2 ? ' marine-card-reverse' : ''}`} id={species.id} key={species.id}>
              <div className="marine-image">
                <img src={`https://images.unsplash.com/${species.image}?auto=format&fit=crop&w=1000&q=85`} alt={species.alt} loading="lazy" />
                <span className="marine-image-index">0{index + 1} / 07</span>
              </div>
              <div className="marine-details">
                <span className="species-scientific">{species.scientific}</span>
                <h2>{species.name}</h2>
                <p className="marine-description">{species.description}</p>
                <div className="marine-detail-row"><MapPin size={17} /><div><strong>Where they live</strong><p>{species.habitat}</p></div></div>
                <div className="marine-detail-row"><Leaf size={17} /><div><strong>Why they matter</strong><p>{species.importance}</p></div></div>
                <div className="marine-detail-row"><Sparkles size={17} /><div><strong>A remarkable fact</strong><p>{species.fact}</p></div></div>
                <div className="conservation-note"><strong>Conservation watch</strong><p>{species.concern}</p></div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="references-strip content-wrap">
        <h2>Keep exploring with trusted sources</h2>
        {references.map((ref) => <a key={ref.label} href={ref.href} target="_blank" rel="noreferrer">{ref.label} <ArrowUpRight size={14} /></a>)}
      </section>
    </>
  );
}
