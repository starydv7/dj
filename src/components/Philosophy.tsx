export default function Philosophy() {
  return (
    <section className="philosophy reveal" id="about">
      <div className="ph-left">
        <div className="ph-number" aria-hidden="true">
          01
        </div>
        <div className="ph-tag">Our Philosophy</div>
        <h2>
          We don&apos;t do
          <br />
          <em>average.</em>
          <br />
          Neither should you.
        </h2>
        <p>
          Every hire on our platform has passed a 5-stage vetting process that eliminates 97% of applicants. We only work with professionals who are genuinely exceptional — not just available.
        </p>
        <p>
          That&apos;s why our clients don&apos;t just survive remote hiring — they use it as their single biggest competitive advantage over businesses still paying local agency rates.
        </p>
        <a href="#process" className="ph-link">
          See our vetting process <span className="arr">→</span>
        </a>
      </div>
      <div className="ph-right">
        <div className="ph-pillar reveal reveal-delay-1">
          <div className="pill-num">01 — Quality</div>
          <h4>Top 3% Accepted</h4>
          <p>
            Five rigorous stages: skills test, live task, video interview, trial project, background check. If they&apos;re not exceptional, they don&apos;t pass.
          </p>
        </div>
        <div className="ph-pillar reveal reveal-delay-2">
          <div className="pill-num">02 — Trust</div>
          <h4>30-Day Guarantee</h4>
          <p>
            Not satisfied within 30 days? We replace your hire at zero cost, zero friction. Our confidence in our talent backs every placement.
          </p>
        </div>
        <div className="ph-pillar reveal reveal-delay-3">
          <div className="pill-num">03 — Partnership</div>
          <h4>Dedicated Success Manager</h4>
          <p>
            Every client gets a named human manager — not a ticketing system. Weekly check-ins for 60 days until the relationship is rock solid.
          </p>
        </div>
      </div>
    </section>
  );
}
