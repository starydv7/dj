const items = [
  "Digital Marketing",
  "Web Development",
  "SEO & Growth",
  "Executive Assistants",
  "UI/UX Design",
  "Performance Ads",
  "Customer Success",
  "Finance & Bookkeeping",
  "Shopify Experts",
  "React Developers",
];

export default function Marquee() {
  const doubled = [...items, ...items];

  return (
    <div className="marquee">
      <div className="mq-track">
        {doubled.map((label, i) => (
          <div className="mq-item" key={`${label}-${i}`}>
            <span>{label}</span>
            <div className="sep">✦</div>
          </div>
        ))}
      </div>
    </div>
  );
}
