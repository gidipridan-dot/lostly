import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Copy, Download, ExternalLink, Grid2X2, Maximize, Minimize, Printer, X } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { ScaledShowcase, ShowcaseSlide } from '@/components/showcase-slide';
import { showcaseIndex, showcaseSections } from '@/lib/showcase';
import { showcasePng, showcaseZip } from '@/lib/showcase-downloads';
import { SurfaceSwitch } from '@/components/surface-switch';

export default function Showcase() {
  const [params, setParams] = useSearchParams();
  const index = showcaseIndex(params.get('section'));
  const section = showcaseSections[index];
  const [presenting, setPresenting] = useState(false);
  const [overview, setOverview] = useState(false);
  const png = showcasePng(section.id);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const printMode = params.has('print');
  const go = useCallback((next: number) => {
    const destination = showcaseSections[Math.max(0, Math.min(next, showcaseSections.length - 1))];
    setParams({ section: destination.id }, { replace: true });
    setOverview(false);
  }, [setParams]);

  useEffect(() => {
    const previous = document.title;
    document.title = `${index + 1}/${showcaseSections.length} — ${section.label} | Lostly`;
    return () => { document.title = previous; };
  }, [index, section.label]);
  useEffect(() => {
    const onFullscreen = () => { if (!document.fullscreenElement) setPresenting(false); };
    document.addEventListener('fullscreenchange', onFullscreen);
    return () => document.removeEventListener('fullscreenchange', onFullscreen);
  }, []);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.target as HTMLElement)?.closest('input, textarea, select, [contenteditable=true]')) return;
      if (event.key === 'ArrowRight' || event.key === ' ') { event.preventDefault(); go(index + 1); }
      if (event.key === 'ArrowLeft') { event.preventDefault(); go(index - 1); }
      if (event.key === 'Escape') { setPresenting(false); setOverview(false); }
      if (event.key.toLowerCase() === 'g') setOverview(current => !current);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go, index]);
  useEffect(() => {
    if (!printMode) return;
    let active = true;
    Promise.all([document.fonts.ready, ...Array.from(document.images).map(image => image.decode().catch(() => undefined))]).then(() => { if (active) window.print(); });
    return () => { active = false; };
  }, [printMode]);

  const present = async () => {
    if (presenting) {
      if (document.fullscreenElement) await document.exitFullscreen();
      setPresenting(false); return;
    }
    setOverview(false); setPresenting(true);
    try { await document.documentElement.requestFullscreen(); } catch { /* Full-window fallback on unsupported mobile browsers. */ }
  };
  const copyLink = async () => {
    try { await navigator.clipboard.writeText(window.location.href); toast.success('Section link copied'); }
    catch { toast.error('Copy the page address from your browser to share this section.'); }
  };

  if (printMode) return <div className="festival-theme showcase-print">{showcaseSections.map((item, i) => <ShowcaseSlide key={item.id} section={item} index={i} total={showcaseSections.length} />)}</div>;

  return <div className={`festival-theme showcase-app ${presenting ? 'is-presenting' : ''}`}>
    <header className="showcase-toolbar">
      <div className="flex min-w-0 items-center gap-3 sm:gap-6">
        <Link to="/" className="showcase-brand">Lostly <span>Product showcase</span></Link>
        <SurfaceSwitch />
      </div>
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="icon" title="Section overview" aria-label="Section overview" aria-pressed={overview} onClick={() => setOverview(!overview)}><Grid2X2 /></Button>
        <Button variant="ghost" size="icon" title="Copy section link" aria-label="Copy section link" onClick={copyLink}><Copy /></Button>
        {showcaseZip && <Button asChild variant="outline" size="sm" title="Download all nine 1920×1080 visuals as a ZIP"><a href={showcaseZip.url} download={showcaseZip.original_filename}><Download /><span>Download All</span></a></Button>}
        <Button variant="ghost" size="icon" title="Export PDF — choose Save as PDF in the print dialog" aria-label="Export PDF" onClick={() => window.open('/showcase?print', '_blank', 'noopener,noreferrer')}><Printer /></Button>
        <Button variant="outline" onClick={present}><Maximize /> <span className="hidden sm:inline">Present</span></Button>
      </div>
    </header>
    <div className="surface-bar"><SurfaceSwitch /></div>
    <div className="showcase-workspace">
      <aside className="showcase-sidebar" aria-label="Product sections">
        <p className="festival-meta text-xs text-muted-foreground px-4 pb-4">The product, in the field</p>
        {showcaseSections.map((item, i) => <Button key={item.id} variant="ghost" className="showcase-section-button" aria-current={index === i ? 'step' : undefined} onClick={() => go(i)}><span className="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, '0')}</span><span>{item.label}</span></Button>)}
        <p className="showcase-sidebar-note">B2B white-label infrastructure.<br />An attendee-facing experience.<br /><br />Illustrative demo, not a live service.</p>
      </aside>
      <main className="showcase-stage" onTouchStart={event => { const t = event.touches[0]; touch.current = { x: t.clientX, y: t.clientY }; }} onTouchEnd={event => { const start = touch.current; touch.current = null; if (!start) return; const t = event.changedTouches[0]; const dx = t.clientX - start.x; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(t.clientY - start.y)) go(index + (dx < 0 ? 1 : -1)); }}>
        {overview ? <div className="showcase-grid">{showcaseSections.map((item, i) => {
          const download = showcasePng(item.id);
          return <div key={item.id} className="flex flex-col gap-3"><Button variant="ghost" className="showcase-thumbnail" onClick={() => go(i)}><div className="showcase-thumbnail-preview"><ScaledShowcase section={item} index={i} total={showcaseSections.length} /></div><span>{String(i + 1).padStart(2, '0')} / {item.label}</span></Button>{download && <Button asChild variant="outline" size="sm" className="self-center"><a href={download.url} download={download.original_filename} aria-label={`Download PNG — ${item.label}`}><Download />Download PNG</a></Button>}</div>;
        })}</div> : <ScaledShowcase section={section} index={index} total={showcaseSections.length} />}
      </main>
    </div>
    <footer className="showcase-controls">
      <div className="flex items-center gap-2"><Button variant="ghost" size="icon" disabled={index === 0} aria-label="Previous section" title="Previous section" onClick={() => go(index - 1)}><ArrowLeft /></Button><span className="font-mono text-xs">{index + 1} / {showcaseSections.length}</span><Button variant="ghost" size="icon" disabled={index === showcaseSections.length - 1} aria-label="Next section" title="Next section" onClick={() => go(index + 1)}><ArrowRight /></Button></div>
      <span className="showcase-current-label">{section.label}</span>
      <div className="flex items-center gap-2">{png && <Button asChild variant="outline" size="sm" title="Download this section as a 1920×1080 PNG"><a href={png.url} download={png.original_filename}><Download />Download PNG</a></Button>}{section.journey && <Button asChild variant="ghost" size="icon" title="Open demo"><Link to={section.journey} target="_blank" rel="noopener noreferrer" aria-label="Open demo"><ExternalLink /></Link></Button>}</div>
    </footer>
    {presenting && <div className="showcase-present-controls"><Button variant="secondary" size="icon" aria-label="Previous section" disabled={index === 0} onClick={() => go(index - 1)}><ArrowLeft /></Button><span>{index + 1} / {showcaseSections.length}</span><Button variant="secondary" size="icon" aria-label="Next section" disabled={index === showcaseSections.length - 1} onClick={() => go(index + 1)}><ArrowRight /></Button><Button variant="secondary" size="icon" aria-label="Exit presentation" title="Exit presentation" onClick={present}><Minimize /></Button></div>}
    {overview && <Button variant="secondary" size="icon" className="showcase-close-grid" title="Close overview" aria-label="Close overview" onClick={() => setOverview(false)}><X /></Button>}
  </div>;
}