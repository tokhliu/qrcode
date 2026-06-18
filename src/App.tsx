import { ContentForm } from './components/ContentForm';
import { ContentTypeTabs } from './components/ContentTypeTabs';
import { PreviewPanel } from './components/PreviewPanel';
import { StylePanel } from './components/StylePanel';

export default function App() {
  return (
    <div className="relative flex min-h-full flex-col">
      <div className="grain" aria-hidden="true" />

      {/* Masthead */}
      <header className="relative z-[1] mx-auto w-full max-w-[1080px] px-[var(--pad)] pb-5 pt-[clamp(2.2rem,6vw,4rem)]">
        <div className="flex flex-wrap items-baseline gap-2.5">
          <span className="glow text-[clamp(1.8rem,5vw,2.6rem)] leading-none text-amber" aria-hidden>
            ▦
          </span>
          <h1 className="font-mono text-[clamp(2rem,7vw,3.4rem)] font-bold tracking-[0.18em] text-ink">
            QR&middot;GEN
          </h1>
          <span className="pb-1.5 font-mono text-[0.72rem] uppercase tracking-[0.34em] text-ink-faint">
            qr&nbsp;code&nbsp;studio
          </span>
        </div>
        <p className="mt-2.5 max-w-[52ch] text-[0.92rem] text-ink-dim">
          Generate styled QR codes for URLs, WiFi, contacts &amp; more. 100% in-browser. Zero
          network.
        </p>
      </header>

      {/* Layout */}
      <main className="relative z-[1] mx-auto grid w-full max-w-[1080px] gap-[1.1rem] px-[var(--pad)] pb-8 lg:grid-cols-[1fr_400px]">
        <div className="grid content-start gap-[1.1rem]">
          <section className="panel" style={{ animationDelay: '0.06s' }}>
            <div className="panel-tag">
              <span className="tag-num" aria-hidden>
                01
              </span>
              <h2>Content</h2>
            </div>
            <ContentTypeTabs />
            <div className="mt-5">
              <ContentForm />
            </div>
          </section>

          <section className="panel" style={{ animationDelay: '0.12s' }}>
            <div className="panel-tag">
              <span className="tag-num" aria-hidden>
                02
              </span>
              <h2>Design</h2>
            </div>
            <StylePanel />
          </section>
        </div>

        {/* Right: sticky preview + download */}
        <div className="lg:sticky lg:top-[1.1rem] lg:self-start">
          <section className="panel" style={{ animationDelay: '0.18s' }}>
            <div className="panel-tag">
              <span className="tag-dot" aria-hidden />
              <h2>Preview &amp; Export</h2>
            </div>
            <PreviewPanel />
          </section>
        </div>
      </main>

      {/* Colophon */}
      <footer className="relative z-[1] mx-auto flex w-full max-w-[1080px] flex-wrap items-center gap-2.5 px-[var(--pad)] pb-12 pt-6 font-mono text-[0.7rem] tracking-[0.06em] text-ink-faint">
        <span>QR STUDIO</span>
        <span className="text-line">/</span>
        <span>generated locally in your browser</span>
        <span className="text-line">/</span>
        <span>no upload &middot; no tracking</span>
      </footer>
    </div>
  );
}
