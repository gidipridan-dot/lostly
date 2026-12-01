import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contactDestination } from "@/lib/site";
import { LostlyLockup } from "@/components/lostly-lockup";

const hints = [
  ["01", "Report", "A few clues, a dropped pin. Anyone can tell us what went missing — or what they found."],
  ["02", "Reconnect", "Quiet matching and a playful ownership check, with a person always in the loop."],
  ["03", "Return", "From the crew's table back to its owner, under the venue's own name."],
];

const Index = () => (
  <div className="brand-home festival-theme min-h-screen bg-background text-foreground">
    <a href="#main" className="brand-skip">Skip to content</a>
    <header className="brand-header brand-container">
      <a href="/" aria-label="Lostly home" className="brand-wordmark"><LostlyLockup className="brand-lockup" /></a>
      <Button asChild variant="link" className="brand-contact">
        <a href={contactDestination}>Get in touch <ArrowUpRight aria-hidden="true" /></a>
      </Button>
    </header>
    <main id="main" tabIndex={-1}>
      <section className="brand-hero brand-container" aria-labelledby="brand-headline">
        <p className="festival-meta brand-eyebrow brand-arrive">Lost &amp; found, reimagined for venues</p>
        <h1 id="brand-headline" className="festival-heading brand-headline brand-arrive">
          <span>Less lost.</span><span>More found.</span>
        </h1>
        <p className="brand-support brand-arrive">Your community. Your brand.<br className="brand-desktop-break" /> Our infrastructure.</p>
      </section>

      <section className="brand-statement brand-container" aria-labelledby="brand-what">
        <h2 id="brand-what" className="festival-meta brand-label">What we're building</h2>
        <ol className="brand-hints">
          {hints.map(([n, title, text]) => (
            <li key={n}><span className="festival-meta">{n}</span><h3 className="festival-heading">{title}</h3><p>{text}</p></li>
          ))}
        </ol>
      </section>

      <section className="brand-statement brand-container" aria-labelledby="brand-who">
        <h2 id="brand-who" className="festival-meta brand-label">Who we are</h2>
        <p className="brand-prose">A small team that believes losing something shouldn't mean losing it forever. We build the quiet layer behind festivals, venues and large events — so their crews can bring things home.</p>
      </section>

      <section className="brand-statement brand-container" aria-labelledby="brand-vision">
        <h2 id="brand-vision" className="festival-meta brand-label">Vision</h2>
        <p className="festival-heading brand-vision">The experience is local.<br />The infrastructure is universal.</p>
      </section>
    </main>
    <footer className="brand-footer brand-container">
      <div><p className="brand-footer-wordmark"><LostlyLockup className="brand-footer-lockup" /></p><p className="brand-tagline">Made for a world in motion.</p></div>
      <div className="brand-footer-meta">
        <p>© {new Date().getFullYear()} Lostly.</p>
        <Button asChild variant="link" className="brand-contact"><a href={contactDestination}>Contact <ArrowUpRight aria-hidden="true" /></a></Button>
      </div>
    </footer>
  </div>
);

export default Index;
