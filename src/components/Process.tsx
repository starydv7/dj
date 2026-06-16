const steps = [
  {
    num: "1",
    title: "Submit Your Brief",
    desc: "A 5-minute form covering the role, skills required, timezone, tool stack, and culture fit. That's all we need to start working.",
  },
  {
    num: "2",
    title: "We Match From Top 3%",
    desc: "Our talent team handpicks 1–3 candidates from our pre-vetted roster. You receive a shortlist — never a stack of unscreened CVs.",
  },
  {
    num: "3",
    title: "Interview & Choose",
    desc: "Meet your matched professional on video. Ask anything. If you don't feel it's right, we present another candidate at no charge.",
  },
  {
    num: "4",
    title: "Onboard in 72 Hours",
    desc: "Once you confirm, your new team member is onboarded within 3 business days. Your success manager supports the first 60 days.",
  },
  {
    num: "5",
    title: "Scale With Confidence",
    desc: "Add more professionals as you grow. Pause or adjust any time with 30 days notice. No lock-in, no penalty.",
  },
];

export default function Process() {
  return (
    <section className="process" id="process">
      <div className="proc-left reveal">
        <div className="tag">The Process</div>
        <h2>
          From Brief to
          <br />
          <em>Hired</em>
          <br />
          in 72 Hours.
        </h2>
        <p>
          No job boards. No cold applicants. No wasted interviews. Just one high-quality match — delivered fast, backed by our guarantee.
        </p>
        <div className="proc-guarantee">
          <div className="pg-title">✦ The 30-Day Guarantee</div>
          <div className="pg-desc">
            If you&apos;re not completely satisfied within 30 days, we replace your professional at zero cost. No forms, no friction — just results or we fix it.
          </div>
        </div>
      </div>
      <div className="proc-right reveal">
        {steps.map((step) => (
          <div className="proc-step" key={step.num}>
            <div className="ps-num">{step.num}</div>
            <div className="ps-body">
              <h4>{step.title}</h4>
              <p>{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
