export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-left">
        <div>
          <div className="hero-tag">Remote Staffing — Reinvented</div>
          <h1>
            The World&apos;s
            <br />
            <em>Finest</em>
            <br />
            <span className="outline">Remote</span>
            <br />
            Talent.
          </h1>
          <p className="hero-desc">
            We handpick the top 3% of digital marketers, developers, and specialists — and embed them in your business within 72 hours.
          </p>
          <div className="hero-cta-group">
            <a href="#pricing" className="btn-hero-primary">
              Start Hiring <span className="arr">→</span>
            </a>
            <a href="#process" className="btn-hero-sec">
              How it works
            </a>
          </div>
        </div>
        <div className="hero-bottom">
          <div className="hb-stat">
            <div className="hb-val">
              500<sup>+</sup>
            </div>
            <div className="hb-lbl">Clients</div>
          </div>
          <div className="hb-stat">
            <div className="hb-val">
              96<sup>%</sup>
            </div>
            <div className="hb-lbl">Retention</div>
          </div>
          <div className="hb-stat">
            <div className="hb-val">
              72<sup>hr</sup>
            </div>
            <div className="hb-lbl">To Hire</div>
          </div>
          <div className="hb-stat">
            <div className="hb-val">
              3<sup>%</sup>
            </div>
            <div className="hb-lbl">Accepted</div>
          </div>
        </div>
      </div>

      <div className="hero-right">
        <div className="hero-img-area">
          <div className="hero-visual">
            <div className="hv-ring hv-r1" />
            <div className="hv-ring hv-r2" />
            <div className="hv-ring hv-r3" />
            <div className="hv-center">
              <div className="big">VC</div>
              <div className="small">.digital</div>
            </div>
            <div className="chip chip-1">
              <div className="chip-val">$84K</div>
              <div className="chip-lbl">Year 1 Saved</div>
              <div className="chip-delta">↑ vs local hire</div>
            </div>
            <div className="chip chip-2">
              <div className="chip-val">4.2×</div>
              <div className="chip-lbl">ROAS Achieved</div>
              <div className="chip-delta">↑ from 1.8×</div>
            </div>
            <div className="chip chip-3">
              <div className="chip-val">72hr</div>
              <div className="chip-lbl">Onboarded</div>
              <div className="chip-delta">✓ Day 1 ready</div>
            </div>
          </div>
        </div>
        <div className="hero-right-bottom">
          <span className="hrb-label">VirtualCoworker.digital</span>
          <div className="hrb-scroll">
            <span>↓</span> Scroll to explore
          </div>
        </div>
      </div>
    </section>
  );
}
