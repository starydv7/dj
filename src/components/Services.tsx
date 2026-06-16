import Link from "next/link";

const services = [
  {
    n: "01 — Flagship",
    featured: true,
    ico: "📣",
    title: "Digital Marketing",
    desc: "Performance-driven marketers who own your paid channels, content calendar, email flows, and growth metrics. They don't report numbers — they move them.",
    skills: ["Meta Ads", "Google Ads", "SEO", "Email", "Analytics", "Content"],
  },
  {
    n: "02",
    ico: "⚙️",
    title: "Web Development",
    desc: "Senior developers for frontend, backend, and everything in between. Fluent in modern stacks and your tools.",
    skills: ["React", "Next.js", "Shopify", "Webflow"],
  },
  {
    n: "03",
    ico: "🎨",
    title: "Design & Brand",
    desc: "UI/UX designers and brand creatives who craft experiences that convert and identities that last.",
    skills: ["Figma", "Brand", "UI/UX", "Motion"],
  },
  {
    n: "04",
    ico: "🤝",
    title: "Executive Assistants",
    desc: "Sharp EAs who handle your inbox, calendar, research, and operations so you stay in your zone of genius.",
    skills: ["Ops", "CRM", "Research", "Scheduling"],
  },
  {
    n: "05",
    ico: "💬",
    title: "Customer Support",
    desc: "Empathetic specialists who handle tickets, live chat, and customer success across every channel.",
    skills: ["Zendesk", "Intercom", "Live Chat"],
  },
  {
    n: "06",
    ico: "📊",
    title: "Finance & Books",
    desc: "Certified finance professionals who keep your books clean, reports accurate, and taxes stress-free.",
    skills: ["QuickBooks", "Xero", "Payroll"],
  },
];

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="svc-header reveal">
        <h2>
          What We
          <br />
          <em>Deliver.</em>
        </h2>
        <div className="svc-header-right">
          <p>
            From full-stack engineers to performance marketers — every specialist is pre-vetted and ready to contribute from day one.
          </p>
          <Link href="#">View all services →</Link>
        </div>
      </div>
      <div className="svc-grid reveal">
        {services.map((svc) => (
          <div key={svc.n} className={`svc-card${svc.featured ? " featured" : ""}`}>
            <div className="svc-n">{svc.n}</div>
            <div className="svc-arrow">↗</div>
            <div className="svc-ico">{svc.ico}</div>
            <h3>{svc.title}</h3>
            <p>{svc.desc}</p>
            <div className="svc-skills">
              {svc.skills.map((skill) => (
                <span className="sk" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
