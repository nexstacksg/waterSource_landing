export default function TruthOffer() {
  return (
    <section
      className="section truth-offer-section"
      id="health-check-offer"
      aria-labelledby="health-check-offer-title"
    >
      <div className="wrap truth-offer-wrap">
        <div className="truth-copy">
          <h2 id="health-check-offer-title">
            Here’s The Truth Most People Don’t Realize
          </h2>
          <p>Traditional health checks look for existing disease</p>
          <p>
            But these 8 systems reveal early imbalance BEFORE disease begins
          </p>

          <div className="truth-takeaways">
            <h3>That Means...</h3>
            <ul className="truth-points" role="list">
              <li>
                <span aria-hidden="true">✓</span>
                You can detect risks early
              </li>
              <li>
                <span aria-hidden="true">✓</span>
                You can take action before it gets worse
              </li>
              <li>
                <span aria-hidden="true">✓</span>
                You can regain control of your health
              </li>
            </ul>
          </div>
        </div>

        <div className="limited-offer-card">
          <p className="eyebrow">LIMITED OFFER</p>
          <h3>AI Preventive Health Check</h3>
          <ul className="offer-points" role="list">
            <li>
              <strong>293</strong> Health Indicators
            </li>
            <li>Takes just minutes</li>
            <li className="offer-reassurance">
              <span aria-hidden="true">✓</span>
              No pain. No needles. No radiation.
            </li>
          </ul>
          <a className="btn orange" href="#consultation">
            Start Your AI Health Check <span aria-hidden="true">→</span>
          </a>
          <p className="note">Take action while it’s still reversible</p>
        </div>
      </div>
    </section>
  );
}
