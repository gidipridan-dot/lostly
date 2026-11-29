import { forwardRef, useEffect, useRef, useState, type CSSProperties } from 'react';
import { demoInventory, inventorySummary, type ShowcaseSection } from '@/lib/showcase';

const assets = import.meta.glob<{ url: string }>('/src/assets/showcase/*.asset.json', { eager: true, import: 'default' });
function screenUrl(name: string) { return assets[`/src/assets/showcase/${name}.png.asset.json`]?.url; }

function OrganizerView() {
  const summary = inventorySummary();
  return <div className="showcase-ops">
    <header><strong>MIDBURN / CAMP OPERATIONS</strong><span>Proposed view · Fictional data</span></header>
    <div className="showcase-ops-body">
      <h3>Lost & found overview</h3>
      <div className="showcase-stats">{[
        ['Items registered', summary.total], ['Claims in review', summary.claims], ['Reunited', summary.reunited], ['Recovery rate', `${summary.recoveryRate}%`],
      ].map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>
      <table><thead><tr><th>Reference</th><th>Item</th><th>Found near</th><th>Status</th></tr></thead><tbody>{demoInventory.map(item => <tr key={item.id}><td>{item.id}</td><td>{item.item}</td><td>{item.location}</td><td>{item.state}</td></tr>)}</tbody></table>
      <p>Recovery rate = 3 reunited / 8 registered items. This is a fictional dataset, not actual performance.</p>
    </div>
  </div>;
}

export const ShowcaseSlide = forwardRef<HTMLDivElement, { section: ShowcaseSection; index: number; total: number }>(function ShowcaseSlide({ section, index, total }, ref) {
  const isOpening = section.id === 'white-label';
  const isOrganizer = section.id === 'organizer';
  return <article ref={ref} className={`showcase-slide ${isOpening ? 'showcase-opening' : ''} ${isOrganizer ? 'showcase-organizer' : ''} ${section.id === 'evolution' ? 'showcase-evolution' : ''}`} aria-label={`${index + 1}. ${section.label}`}>
    <header className="showcase-slide-header"><span>LOSTLY / PRODUCT CASE STUDY</span><span>MIDBURN · ILLUSTRATIVE CONCEPT</span></header>
    <div className="showcase-slide-main">
      <div className="showcase-story">
        <p className="showcase-kicker">{String(index + 1).padStart(2, '0')} / {section.label}</p>
        <h1 className="showcase-title">{section.title}</h1>
        <p className="showcase-body-lg">{section.description}</p>
        <ul className="showcase-points">{section.points.map(point => <li key={point}>{point}</li>)}</ul>
        <p className="showcase-status">{section.status}</p>
      </div>
      <div className={`showcase-interfaces ${section.screens.length === 3 ? 'has-three' : ''}`}>
        {isOrganizer ? <OrganizerView /> : isOpening ? <>
          <figure className="showcase-desktop"><img src={screenUrl('desktop')} alt="Actual MidBurn demo on desktop" draggable={false} /><figcaption>Desktop / actual application</figcaption></figure>
          <figure className="showcase-phone opening-phone"><img src={screenUrl('welcome')} alt="Actual MidBurn festival welcome screen" draggable={false} /></figure>
        </> : section.screens.map((name, i) => <figure className="showcase-phone" key={name}><img src={screenUrl(name)} alt={`Actual application: ${name.replace(/-/g, ' ')}`} draggable={false} /><figcaption>{String(i + 1).padStart(2, '0')} / {name.replace(/-/g, ' ')}</figcaption></figure>)}
      </div>
    </div>
    <footer className="showcase-slide-footer"><span>{section.note}</span><span>{String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span></footer>
  </article>;
});

export function ScaledShowcase({ section, index, total, slideRef }: { section: ShowcaseSection; index: number; total: number; slideRef?: React.Ref<HTMLDivElement> }) {
  const container = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  useEffect(() => {
    const node = container.current;
    if (!node) return;
    const resize = () => setScale(Math.min(node.clientWidth / 1920, node.clientHeight / 1080));
    const observer = new ResizeObserver(resize);
    observer.observe(node); resize();
    return () => observer.disconnect();
  }, []);
  return <div ref={container} className="showcase-canvas"><div className="showcase-scaled" style={{ '--showcase-scale': scale } as CSSProperties}><ShowcaseSlide ref={slideRef} section={section} index={index} total={total} /></div></div>;
}