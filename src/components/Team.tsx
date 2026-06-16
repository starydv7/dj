"use client";

import { useRef } from "react";

const team = [
  {
    av: "👩‍💻",
    rate: 28,
    name: "Sofia Reyes",
    role: "Performance Marketer",
    bio: "6 years scaling e-commerce brands. Reduced CAC 62% for a Shopify store from $120 to $45 in 3 months.",
    skills: ["Meta Ads", "GA4", "Klaviyo"],
  },
  {
    av: "👨‍🎨",
    rate: 32,
    name: "Marco Villanueva",
    role: "Full-Stack Developer",
    bio: "8 years building SaaS products. Led engineering for a startup that raised $4M Series A.",
    skills: ["React", "Node", "AWS"],
  },
  {
    av: "👩‍🎨",
    rate: 26,
    name: "Ana Petrova",
    role: "UI/UX Designer",
    bio: "Previously at Booking.com design team. Redesigned checkout flows that lifted conversions by 34%.",
    skills: ["Figma", "Framer", "Motion"],
  },
  {
    av: "🧑‍💼",
    rate: 22,
    name: "James Okafor",
    role: "Executive Assistant",
    bio: "Supports 3 C-suite executives simultaneously. Manages $2M travel budgets and complex multi-timezone operations.",
    skills: ["Notion", "Salesforce", "Ops"],
  },
  {
    av: "👩‍💼",
    rate: 24,
    name: "Layla Al-Hassan",
    role: "SEO Strategist",
    bio: "Grew a B2B SaaS from 2K to 180K monthly organic visitors in 14 months. Specialises in technical SEO.",
    skills: ["Ahrefs", "Screaming Frog", "Content"],
  },
  {
    av: "🧑‍💻",
    rate: 29,
    name: "Carlos Mendes",
    role: "Webflow Developer",
    bio: "500+ Webflow sites built. Certified Webflow partner with deep CMS and animation expertise.",
    skills: ["Webflow", "GSAP", "Figma"],
  },
  {
    av: "👩‍🏫",
    rate: 20,
    name: "Priya Sharma",
    role: "Customer Success Lead",
    bio: "Achieved 98% CSAT across 2,000+ monthly tickets at a SaaS company with 12K users.",
    skills: ["Zendesk", "Intercom", "Hubspot"],
  },
];

export default function Team() {
  const trackRef = useRef<HTMLDivElement>(null);
  const isDown = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const onMouseDown = (e: React.MouseEvent) => {
    const track = trackRef.current;
    if (!track) return;
    isDown.current = true;
    startX.current = e.pageX - track.offsetLeft;
    scrollLeft.current = track.scrollLeft;
    track.style.userSelect = "none";
  };

  const onMouseUp = () => {
    const track = trackRef.current;
    if (!track) return;
    isDown.current = false;
    track.style.userSelect = "";
  };

  const onMouseMove = (e: React.MouseEvent) => {
    const track = trackRef.current;
    if (!track || !isDown.current) return;
    e.preventDefault();
    const x = e.pageX - track.offsetLeft;
    track.scrollLeft = scrollLeft.current - (x - startX.current) * 1.5;
  };

  return (
    <section className="team-section" id="team">
      <div className="team-header reveal">
        <h2>
          Meet Some of
          <br />
          <em>Our Talent.</em>
        </h2>
        <p>Every professional you see here has cleared our full 5-stage vetting. Scroll to explore — drag left.</p>
      </div>
      <div
        className="team-track-wrap"
        id="teamTrack"
        ref={trackRef}
        onMouseDown={onMouseDown}
        onMouseLeave={onMouseUp}
        onMouseUp={onMouseUp}
        onMouseMove={onMouseMove}
      >
        <div className="team-track">
          {team.map((member) => (
            <div className="team-card" key={member.name}>
              <div className="tc-av">{member.av}</div>
              <div className="tc-rate">
                ${member.rate}
                <sup>/hr</sup>
              </div>
              <div className="tc-name">{member.name}</div>
              <div className="tc-role">{member.role}</div>
              <div className="tc-bio">{member.bio}</div>
              <div className="tc-skills">
                {member.skills.map((skill) => (
                  <span className="tsk" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
              <div className="tc-badge" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
