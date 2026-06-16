"use client";

import { useState } from "react";
import Link from "next/link";

const plans = [
  {
    name: "Starter",
    monthly: 999,
    annual: 799,
    period: "/ month · 40 hours included",
    features: [
      { text: "1 dedicated professional", included: true },
      { text: "40 hours per month", included: true },
      { text: "Timezone-aligned", included: true },
      { text: "Monthly report", included: true },
      { text: "30-day replacement guarantee", included: true },
      { text: "Dedicated success manager", included: false },
      { text: "Priority 48hr matching", included: false },
    ],
    btnClass: "pc-btn-dark",
    btnText: "Get Started",
  },
  {
    name: "Growth",
    monthly: 2200,
    annual: 1760,
    period: "/ month · 80–120 hours",
    best: true,
    badge: "Most Popular",
    features: [
      { text: "1 senior professional", included: true },
      { text: "80–120 hours per month", included: true },
      { text: "Timezone-aligned", included: true },
      { text: "Weekly report", included: true },
      { text: "30-day replacement guarantee", included: true },
      { text: "Dedicated success manager", included: true },
      { text: "Priority 48hr matching", included: true },
    ],
    btnClass: "pc-btn-gold",
    btnText: "Start Hiring Now",
  },
  {
    name: "Scale",
    monthly: 3800,
    annual: 3040,
    period: "/ month · 160 hours full-time",
    features: [
      { text: "1 full-time professional", included: true },
      { text: "160 hours per month", included: true },
      { text: "Timezone-aligned", included: true },
      { text: "Real-time dashboard", included: true },
      { text: "30-day replacement guarantee", included: true },
      { text: "Dedicated success manager", included: true },
      { text: "Express 24hr matching", included: true },
    ],
    btnClass: "pc-btn-dark",
    btnText: "Get Started",
  },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(false);

  const toggleBill = () => setAnnual((prev) => !prev);

  return (
    <section className="pricing" id="pricing">
      <div className="pricing-header reveal">
        <h2>
          Simple.
          <br />
          <em>Transparent.</em>
          <br />
          No Surprises.
        </h2>
        <div className="pricing-header-right">
          <p>
            Every plan includes vetting, onboarding support, a dedicated success manager, and our 30-day replacement guarantee. No hidden fees, ever.
          </p>
          <div className="toggle-group">
            <span className={`tg-lbl${!annual ? " active" : ""}`} id="lm">
              Monthly
            </span>
            <div
              className={`tg-sw${annual ? " on" : ""}`}
              id="tog"
              onClick={toggleBill}
              onKeyDown={(e) => e.key === "Enter" && toggleBill()}
              role="button"
              tabIndex={0}
              aria-label="Toggle annual billing"
            >
              <div className="tg-th" />
            </div>
            <span className={`tg-lbl${annual ? " active" : ""}`} id="la">
              Annual
            </span>
            <span className="save-tag">SAVE 20%</span>
          </div>
        </div>
      </div>
      <div className="price-grid reveal">
        {plans.map((plan) => (
          <div className={`price-card${plan.best ? " best" : ""}`} key={plan.name}>
            <div className="pc-top">
              <div className="pc-plan">{plan.name}</div>
              {plan.badge && <div className="pc-badge">{plan.badge}</div>}
            </div>
            <div className="pc-amount">
              <sup>$</sup>
              <span>{(annual ? plan.annual : plan.monthly).toLocaleString()}</span>
            </div>
            <div className="pc-period">{plan.period}</div>
            <div className="pc-hr" />
            <ul className="pc-feats">
              {plan.features.map((feat) => (
                <li key={feat.text} className={feat.included ? undefined : "x"}>
                  {feat.text}
                </li>
              ))}
            </ul>
            <Link href="#" className={`pc-btn ${plan.btnClass}`}>
              {plan.btnText}
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
