import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contactDestination } from "@/lib/site";
import { ReturnLogo } from "@/components/return-logo";

const Index = () => {
  return (
    <div className="brand-home min-h-screen bg-background text-foreground">
      <a href="#main" className="brand-skip">Skip to content</a>
      <header className="brand-header brand-container">
        <a href="/" aria-label="Lostly home" className="brand-wordmark"><ReturnLogo className="brand-symbol" /><span>Lostly</span></a>
        <Button asChild variant="link" className="brand-contact">
          <a href={contactDestination}>Get in touch <ArrowUpRight aria-hidden="true" /></a>
        </Button>
      </header>
      <main id="main" tabIndex={-1}>
        <section className="brand-hero brand-container" aria-labelledby="brand-headline">
          <h1 id="brand-headline" className="brand-headline brand-arrive">
            <span>Lost doesn't</span><span>mean gone.</span>
          </h1>
          <p className="brand-support brand-arrive">A better way to reconnect people<br className="brand-desktop-break" /> with the things they lose.</p>
          <Button asChild variant="link" className="brand-contact brand-hero-contact brand-arrive">
            <a href={contactDestination}>Get in touch <ArrowUpRight aria-hidden="true" /></a>
          </Button>
        </section>
        <section className="brand-statement brand-container" aria-labelledby="brand-belief">
          <h2 id="brand-belief">We believe losing something shouldn't mean losing it forever.</h2>
          <p>Lostly is building a simpler, smarter and more human way to bring lost things back to where they belong.</p>
        </section>
      </main>
      <footer className="brand-footer brand-container">
        <div><p className="brand-footer-wordmark"><ReturnLogo className="brand-symbol" /><span>Lostly.</span></p><p className="brand-tagline">Made for a world in motion.</p></div>
        <div className="brand-footer-meta">
          <p>© {new Date().getFullYear()} Lostly.</p>
          <Button asChild variant="link" className="brand-contact"><a href={contactDestination}>Contact <ArrowUpRight aria-hidden="true" /></a></Button>
        </div>
      </footer>
    </div>
  );
};

export default Index;
