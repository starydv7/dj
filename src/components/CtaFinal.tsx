import Link from "next/link";

export default function CtaFinal() {
  return (
    <section className="cta-final" id="contact">
      <div className="cta-left reveal">
        <h2>
          Ready to Hire
          <br />
          <em>Differently?</em>
        </h2>
        <p>Your first matched candidate in 72 hours. Free to match — no commitment until you&apos;re ready to proceed.</p>
      </div>
      <div className="cta-right reveal reveal-delay-2">
        <Link href="#" className="btn-hero-primary" style={{ fontSize: 14, padding: "18px 36px" }}>
          Start Hiring — Free to Match <span className="arr">→</span>
        </Link>
        <Link href="#" className="btn-hero-sec cta-btn-sec">
          Book a 15-min discovery call
        </Link>
        <div className="cta-form-note">No credit card · No commitment · Results in 72 hours</div>
      </div>
    </section>
  );
}
