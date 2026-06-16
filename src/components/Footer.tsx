import Link from "next/link";

const serviceLinks = [
  "Digital Marketing",
  "Web Development",
  "Design & Creative",
  "Executive Assistants",
  "Customer Support",
  "Finance & Books",
];

const companyLinks = [
  "About Us",
  "How It Works",
  "Case Studies",
  "Our Talent",
  "Blog",
  "Careers",
];

const contactLinks = [
  "hello@virtualcoworker.digital",
  "Book a Call",
  "LinkedIn",
  "Privacy Policy",
  "Terms of Service",
];

export default function Footer() {
  return (
    <footer>
      <div className="ft-top">
        <div className="ft-brand">
          <Link href="#" className="logo">
            <div className="logo-mark ft-logo-mark">VC</div>
            <div className="logo-name">
              Virtual<span>Coworker</span>
            </div>
          </Link>
          <p className="ft-desc">
            Pre-vetted remote professionals for digital marketing, web development, and professional services. Your team, anywhere in the world.
          </p>
        </div>
        <div className="ft-col">
          <h5>Services</h5>
          <ul>
            {serviceLinks.map((link) => (
              <li key={link}>
                <Link href="#">{link}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="ft-col">
          <h5>Company</h5>
          <ul>
            {companyLinks.map((link) => (
              <li key={link}>
                <Link href="#">{link}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="ft-col">
          <h5>Get in Touch</h5>
          <ul>
            {contactLinks.map((link) => (
              <li key={link}>
                <Link href="#">{link}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="ft-bot">
        <p>© 2025 VirtualCoworker.digital — All rights reserved.</p>
        <div className="ft-motto">The world&apos;s finest remote talent.</div>
      </div>
    </footer>
  );
}
