export default function Testimonials() {
  return (
    <section className="testimonials" id="proof">
      <div className="test-header reveal">
        <h2>
          What Our
          <br />
          <em>Clients Say.</em>
        </h2>
        <p>Real businesses. Real results. No cherry-picked metrics — these are the actual outcomes our clients report.</p>
      </div>
      <div className="test-grid reveal">
        <div className="test-card">
          <div className="test-result">
            <div className="rv">4.2×</div>
            <div className="rl">ROAS Achieved</div>
          </div>
          <span className="test-quote-mark">&ldquo;</span>
          <div className="test-body">
            We hired a performance marketer through VirtualCoworker and our paid ads ROAS went from 1.8× to 4.2× in 90 days. We were spending $40K per month and getting average results. Now we return $218K. This service paid for itself in week three.
          </div>
          <div className="test-author">
            <div className="test-av">👩‍💼</div>
            <div>
              <div className="test-name">Priya Mehta</div>
              <div className="test-role">Founder, LuxeKart — London, UK</div>
            </div>
          </div>
        </div>
        <div className="test-stack">
          <div className="test-card">
            <span className="test-quote-mark test-quote-sm">&ldquo;</span>
            <div className="test-body test-body-sm">
              The vetting is genuinely different. They sent us a React developer who was contributing meaningful code on day one. App load time dropped 40% in 6 weeks.
            </div>
            <div className="test-author">
              <div className="test-av">🧑‍💼</div>
              <div>
                <div className="test-name">James Whitfield</div>
                <div className="test-role">CEO, Stackly — Austin, TX</div>
              </div>
            </div>
          </div>
          <div className="test-card">
            <span className="test-quote-mark test-quote-sm">&ldquo;</span>
            <div className="test-body test-body-sm">
              After two bad Upwork experiences I was sceptical. My EA now handles 80% of my inbox and I&apos;ve reclaimed 20 hours a week. The success manager made all the difference.
            </div>
            <div className="test-author">
              <div className="test-av">🧑‍🎨</div>
              <div>
                <div className="test-name">Daniel Osei</div>
                <div className="test-role">MD, Osei Creative — Toronto, CA</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
