import { ArrowRight, ShieldAlert } from 'lucide-react';
import PageIntro from '../components/PageIntro.jsx';
import SectionHeading from '../components/SectionHeading.jsx';

const threats = [
  {
    number: '01', name: 'Plastic pollution', label: 'A problem from shoreline to sea floor',
    what: 'Plastic items and fragments enter marine environments from land and sea. They can persist for a long time and travel far with currents.',
    cause: 'Mismanaged waste, litter, lost fishing gear, and plastic carried through drains and rivers all contribute.',
    organisms: 'Animals can become entangled in larger debris or mistake pieces for food, risking injury, starvation, or death.',
    ecosystems: 'Debris can damage habitats, transport organisms, and create hazards across coasts and open water.',
    solutions: 'Reduce avoidable single-use items, keep waste secure, improve collection and reuse systems, and support policies that prevent leakage.',
  },
  {
    number: '02', name: 'Microplastics', label: 'Small pieces, widespread presence',
    what: 'Microplastics are plastic particles smaller than 5 mm. Some are manufactured at small sizes; others form as larger plastics fragment.',
    cause: 'Wear and breakdown of plastic products and textiles, tire particles, industrial losses, and fragmented litter release small particles.',
    organisms: 'Small organisms may ingest particles. Research continues on how exposure affects different species and food webs.',
    ecosystems: 'Particles are found in many marine environments, from surface waters and sediments to animals.',
    solutions: 'Prevent plastic leakage, choose durable reusable products, wash synthetic textiles thoughtfully, and improve filtration and waste management.',
  },
  {
    number: '03', name: 'Ocean warming', label: 'A changing climate changes the sea',
    what: 'The ocean has absorbed most of the excess heat trapped by human-caused greenhouse gas emissions, raising ocean temperatures.',
    cause: 'Burning fossil fuels and other activities increase heat-trapping greenhouse gases in the atmosphere.',
    organisms: 'Marine species may shift their ranges, change seasonal timing, or face heat stress when conditions exceed their tolerance.',
    ecosystems: 'Warming can affect currents, oxygen levels, food availability, and the frequency or severity of marine heatwaves.',
    solutions: 'Cut greenhouse gas emissions, protect connected habitats, monitor changes, and plan conservation with shifting species ranges in mind.',
  },
  {
    number: '04', name: 'Coral bleaching', label: 'A visible sign of stress',
    what: 'When corals are stressed, they can lose many of the symbiotic algae that give them color. The pale coral is then more vulnerable.',
    cause: 'Unusually warm water is a major driver; pollution, intense light, and other pressures can also contribute.',
    organisms: 'Bleached corals have less access to energy from their algal partners. If stressful conditions persist, corals may die.',
    ecosystems: 'Severe coral loss can reduce reef habitat and affect the diverse communities that depend on it.',
    solutions: 'Address climate change, reduce local pollution and physical damage, and protect reef resilience through effective management.',
  },
  {
    number: '05', name: 'Ocean acidification', label: 'A shift in seawater chemistry',
    what: 'Ocean acidification is the gradual decrease in seawater pH as the ocean absorbs carbon dioxide from the atmosphere.',
    cause: 'Carbon dioxide dissolves into seawater and reacts to form carbonic acid, changing carbonate chemistry.',
    organisms: 'Lower carbonate availability can make it harder for some corals and shell-forming organisms to build or maintain structures.',
    ecosystems: 'Effects vary by species and region, with potential changes to food webs and habitats as organisms respond differently.',
    solutions: 'Reducing carbon dioxide emissions addresses the root cause. Long-term observations help communities track local change.',
  },
  {
    number: '06', name: 'Overfishing', label: 'When removals outpace recovery',
    what: 'Overfishing happens when fish are caught faster than populations can replenish, especially without effective management.',
    cause: 'Excessive fishing pressure, weak monitoring or management, illegal fishing, and harmful subsidies can contribute.',
    organisms: 'Target species decline, and non-target species may be caught as bycatch in fishing gear.',
    ecosystems: 'Removing too many organisms can alter food webs and affect the balance of marine communities.',
    solutions: 'Follow science-based catch limits, reduce bycatch, strengthen monitoring, and choose seafood from responsibly managed sources.',
  },
  {
    number: '07', name: 'Oil spills', label: 'Pollution with lasting consequences',
    what: 'An oil spill releases crude oil or refined petroleum into the marine environment, sometimes over a wide area.',
    cause: 'Accidents involving tankers, pipelines, platforms, or other industrial and transport activities can release oil.',
    organisms: 'Oil can coat feathers and fur, harm delicate tissues, and expose wildlife to toxic chemicals through contact or ingestion.',
    ecosystems: 'Shorelines, wetlands, and other sensitive habitats can be contaminated; recovery time depends on conditions and spill size.',
    solutions: 'Prevent spills with strong safety measures, prepare effective response plans, and restore habitats carefully after contamination.',
  },
  {
    number: '08', name: 'Habitat destruction', label: 'The loss of places marine life needs',
    what: 'Marine and coastal habitats can be damaged, fragmented, or removed, including wetlands, seagrass meadows, mangroves, and reefs.',
    cause: 'Coastal development, dredging, destructive fishing, pollution, and climate pressures can degrade habitats.',
    organisms: 'Species may lose feeding, breeding, shelter, or nursery areas and become more vulnerable to disturbance.',
    ecosystems: 'Habitat loss weakens biodiversity and can reduce natural coastal protection and ecosystem functions.',
    solutions: 'Protect important areas, restore degraded habitats with local communities, and plan development to avoid sensitive ecosystems.',
  },
];

const detailLabels = [
  ['What is happening?', 'what'],
  ['The scientific cause', 'cause'],
  ['Impact on marine life', 'organisms'],
  ['Impact on ecosystems', 'ecosystems'],
  ['What can help?', 'solutions'],
];

export default function Threats() {
  return (
    <>
      <PageIntro eyebrow="Understand the pressure points" title={<>The ocean is resilient.<br />So are <em>we, together.</em></>} description="Human activities are changing marine environments in many ways. Understanding how those pressures work helps us see where prevention and solutions matter." image="https://images.unsplash.com/photo-1518467166778-b88f373ffec7?auto=format&fit=crop&w=2000&q=85" imageAlt="Ocean waves on a coast" />
      <section className="threats-intro content-wrap">
        <div className="threats-callout-icon"><ShieldAlert size={25} /></div>
        <div><span className="eyebrow">A connected challenge</span><h2>Different pressures can compound.</h2><p>Marine ecosystems may face several pressures at once. The effects differ by place and species, so accurate monitoring, prevention, and local conservation all matter.</p></div>
      </section>
      <section className="threats-library content-wrap">
        <SectionHeading eyebrow="Eight pressures to understand" title="Know the challenge. Find the response." description="Each issue is explained in plain language—from its cause to practical, evidence-based ways forward." />
        <div className="threats-grid">
          {threats.map((threat) => (
            <article className="threat-card" key={threat.number}>
              <div className="threat-card-heading"><span>{threat.number}</span><small>{threat.label}</small></div>
              <h3>{threat.name}</h3>
              <div className="threat-details">
                {detailLabels.map(([label, key]) => (
                  <div key={key}><strong>{label}</strong><p>{threat[key]}</p></div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="threats-sources content-wrap">
        <SectionHeading eyebrow="Grounded in marine science" title="Learn from the people studying it." description="Ocean science evolves. Explore current research and guidance from organizations working on these issues." />
        <div className="source-chips">
          <a href="https://www.unep.org/topics/ocean-seas" target="_blank" rel="noreferrer">UNEP: Oceans and seas <ArrowRight size={14} /></a>
          <a href="https://oceanservice.noaa.gov/" target="_blank" rel="noreferrer">NOAA Ocean Service <ArrowRight size={14} /></a>
          <a href="https://www.iucn.org/our-work/topic/marine-and-polar" target="_blank" rel="noreferrer">IUCN: Marine and polar <ArrowRight size={14} /></a>
        </div>
      </section>
    </>
  );
}
