import Link from "next/link";

export default function Nav() {
  return (
    <nav id="nav">
      <Link href="#" className="logo">
        <div className="logo-mark">VC</div>
        <div className="logo-name">
          Virtual<span>Coworker</span>
        </div>
      </Link>
      <ul className="nav-center">
        <li>
          <a href="#services">Services</a>
        </li>
        <li>
          <a href="#team">Our Talent</a>
        </li>
        <li>
          <a href="#process">Process</a>
        </li>
        <li>
          <a href="#pricing">Pricing</a>
        </li>
        <li>
          <a href="#proof">Clients</a>
        </li>
      </ul>
      <div className="nav-right">
        <Link href="#" className="btn-nav-ghost">
          Sign In
        </Link>
        <a href="#contact" className="btn-nav-fill">
          Hire Now
        </a>
      </div>
    </nav>
  );
}
