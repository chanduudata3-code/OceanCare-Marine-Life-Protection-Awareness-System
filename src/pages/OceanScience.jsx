import { ArrowDown, ArrowRight, CircleHelp, Sun, Waves } from 'lucide-react';
import PageIntro from '../components/PageIntro.jsx';
import SectionHeading from '../components/SectionHeading.jsx';

const scienceTopics = [
  {
    id: 'food-webs', number: '01', title: 'Food chains & food webs', subtitle: 'Energy travels through living things.',
    description: 'A food chain follows one route for energy. A food web connects many chains, because most organisms eat and are eaten by more than one species.',
    example: 'Sun → phytoplankton → zooplankton → small fish → tuna',
    note: 'Phytoplankton are tiny drifting organisms that make food using sunlight. They are the base of many open-ocean food webs.',
  },
  {
    id: 'ocean-zones', number: '02', title: 'Ocean zones & depth', subtitle: 'Light, pressure, and life change with depth.',
    description: 'Scientists divide the ocean into zones to describe how much light reaches them. The sunlit epipelagic layer supports photosynthesis; deeper layers are darker, colder, and under greater pressure.',
    example: 'Sunlight zone · 0–200 m  →  Twilight zone · 200–1,000 m  →  Midnight zone · 1,000 m and deeper',
    note: 'Depth boundaries are useful approximations, not hard walls. Conditions and organisms vary around the world.',
  },
  {
    id: 'biodiversity', number: '03', title: 'Marine biodiversity', subtitle: 'Many forms of life, connected in one ocean.',
    description: 'Marine biodiversity includes the variety of species, genes, and ecosystems in salt water. From microscopic plankton to deep-sea corals, this variety supports intricate ecological relationships.',
    example: 'Species diversity + habitat diversity + genetic diversity = marine biodiversity',
    note: 'Scientists continue to describe new marine species, and many ocean habitats remain difficult to study.',
  },
  {
    id: 'reefs', number: '04', title: 'Coral reef ecosystems', subtitle: 'Small animals build remarkable habitats.',
    description: 'Reef-building corals are colonies of tiny animals called polyps. Many host microscopic algae that photosynthesize. Over generations, coral skeletons form a complex structure used by many species.',
    example: 'Coral animal ↔ symbiotic algae → energy, shelter, and reef habitat',
    note: 'Heat stress can disrupt the coral–algae partnership, causing bleaching. Bleached coral is stressed, but not necessarily dead.',
  },
  {
    id: 'carbon-cycle', number: '05', title: 'The ocean carbon cycle', subtitle: 'Carbon moves between air, water, and life.',
    description: 'The ocean exchanges carbon dioxide with the atmosphere. Marine organisms take up carbon through photosynthesis or food; some carbon sinks to deeper water and sediments as organic matter or shells.',
    example: 'Atmospheric CO₂ ⇄ seawater → plankton → food web → deep ocean / sediments',
    note: 'The ocean is a major part of Earth’s carbon cycle. More absorbed CO₂ also changes seawater chemistry.',
  },
  {
    id: 'acidification', number: '06', title: 'Ocean acidification', subtitle: 'More dissolved CO₂ changes seawater chemistry.',
    description: 'When carbon dioxide dissolves in seawater, it forms carbonic acid and changes the balance of dissolved chemicals. The average pH falls, and carbonate ions become less available.',
    example: 'More CO₂ in seawater → lower pH → less carbonate available to some shell-builders',
    note: 'Acidification does not mean the whole ocean has become acidic; seawater remains slightly alkaline, but its pH is decreasing.',
  },
  {
    id: 'photosynthesis', number: '07', title: 'Marine photosynthesis', subtitle: 'Sunlight powers life near the surface.',
    description: 'Phytoplankton, seaweeds, and seagrasses use light to turn water and carbon dioxide into sugars, releasing oxygen as a by-product. Photosynthesis is concentrated where enough sunlight penetrates.',
    example: 'Light + water + CO₂ → sugars + oxygen',
    note: 'Most open-ocean photosynthesis is carried out by microscopic phytoplankton.',
  },
  {
    id: 'symbiosis', number: '08', title: 'Symbiotic relationships', subtitle: 'Different species can live closely together.',
    description: 'Symbiosis describes a close, ongoing relationship between different species. In mutualism both benefit; in other types, one benefits while the other is unaffected or harmed.',
    example: 'Clownfish ↔ sea anemone  ·  coral ↔ microscopic algae',
    note: 'The coral–algae relationship is a mutualism: algae gain shelter, while corals receive some products of photosynthesis.',
  },
];

const zones = [
  { name: 'Sunlight zone', depth: '0–200 m', description: 'Bright enough for photosynthesis in much of the open ocean.', className: 'zone-sun' },
  { name: 'Twilight zone', depth: '200–1,000 m', description: 'Dim light fades; animals adapt to cold, darkness, and pressure.', className: 'zone-twilight' },
  { name: 'Midnight zone', depth: '1,000–4,000 m', description: 'No sunlight reaches this deep, but life still finds a way.', className: 'zone-midnight' },
  { name: 'Abyssal zone', depth: '4,000 m and deeper', description: 'A vast, cold seafloor environment under immense pressure.', className: 'zone-abyss' },
];

export default function OceanScience() {
  return (
    <>
      <PageIntro eyebrow="Ocean science, made approachable" title={<>The ocean is a system<br />of <em>beautiful connections.</em></>} description="Explore the simple ideas behind ocean life: how energy moves, where organisms live, and how the sea shapes—and responds to—our changing planet." image="https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=2000&q=85" imageAlt="Waves rolling across the open sea" />
      <section className="science-overview content-wrap">
        <div className="science-overview-copy">
          <span className="eyebrow">A world in layers</span>
          <h2>First, let the light in.</h2>
          <p>Sunlight is one of the great organizers of ocean life. It helps determine where photosynthesis can happen—and, in turn, where much of the food web begins.</p>
        </div>
        <div className="depth-diagram" role="img" aria-label="Illustration of the ocean zones with approximate depths">
          <div className="depth-surface"><Sun size={20} /><span>Sunlit surface</span><Waves size={18} /></div>
          {zones.map((zone) => (
            <div className={`depth-zone ${zone.className}`} key={zone.name}>
              <div><strong>{zone.name}</strong><span>{zone.description}</span></div><b>{zone.depth}</b>
            </div>
          ))}
          <span className="depth-caption">Approximate depth ranges · NOAA Ocean Service</span>
        </div>
      </section>

      <section className="science-flow-section">
        <div className="content-wrap">
          <SectionHeading eyebrow="The energy story" title="A web, not a ladder." description="The sun’s energy flows through many overlapping relationships. This simplified example is one thread in a much bigger web." align="center" />
          <div className="food-flow">
            {[
              { name: 'Sunlight', detail: 'energy source', tone: 'flow-sun' },
              { name: 'Phytoplankton', detail: 'tiny producers', tone: 'flow-green' },
              { name: 'Zooplankton', detail: 'drifting grazers', tone: 'flow-aqua' },
              { name: 'Small fish', detail: 'mid-level consumers', tone: 'flow-blue' },
              { name: 'Larger predators', detail: 'top consumers', tone: 'flow-navy' },
            ].map((item, index, items) => (
              <div className="flow-item-wrap" key={item.name}>
                <div className={`flow-item ${item.tone}`}><strong>{item.name}</strong><span>{item.detail}</span></div>
                {index < items.length - 1 && <ArrowRight className="flow-arrow" size={21} />}
              </div>
            ))}
          </div>
          <p className="flow-note"><CircleHelp size={17} /> Real food webs have many connections. Arrows show the direction energy moves—from food to consumer.</p>
        </div>
      </section>

      <section className="science-library content-wrap">
        <SectionHeading eyebrow="Eight ideas worth knowing" title="Get to know the system." description="Plain-language explainers for the forces and relationships that shape marine ecosystems." />
        <div className="science-grid">
          {scienceTopics.map((topic) => (
            <article className="science-card" id={topic.id} key={topic.id}>
              <div className="science-card-top"><span>{topic.number}</span><span className="science-card-arrow"><ArrowDown size={15} /></span></div>
              <h3>{topic.title}</h3>
              <span className="science-subtitle">{topic.subtitle}</span>
              <p>{topic.description}</p>
              <div className="science-example">{topic.example}</div>
              <p className="science-note">{topic.note}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="references-strip content-wrap">
        <h2>Explore the science further</h2>
        <a href="https://oceanservice.noaa.gov/facts/" target="_blank" rel="noreferrer">NOAA Ocean Facts <ArrowRight size={14} /></a>
        <a href="https://oceanliteracy.unesco.org/" target="_blank" rel="noreferrer">UNESCO Ocean Literacy <ArrowRight size={14} /></a>
        <a href="https://oceanacidification.noaa.gov/" target="_blank" rel="noreferrer">NOAA Ocean Acidification <ArrowRight size={14} /></a>
      </section>
    </>
  );
}
