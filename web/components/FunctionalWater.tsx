export default function FunctionalWater() {
  return (
    <section
      className="section functional-water-section"
      id="functional-water"
      aria-labelledby="functional-water-title"
    >
      <div className="wrap functional-water-shell">
        <div className="functional-water-head">
          <h2 id="functional-water-title">
            What is WaterSource Functional Water?
          </h2>
          <p className="lead">
            "Not just filtration. Not just hydration. This is water designed to
            work with your body."
          </p>
        </div>
        <div className="functional-water-grid">
          <article className="functional-panel">
            <div className="functional-panel-heading">
              <span className="functional-icon left" aria-hidden="true" />
              <h3>Ultimate Purity Standard</h3>
            </div>
            <p>
              Traditional filters leave traces. WaterSource ensures the absolute
              removal of harmful elements that compromise your biology.
            </p>
            <ul className="functional-points" role="list">
              <li>100% Chlorine &amp; VOC Removal</li>
              <li>Heavy Metal Extraction</li>
              <li>Nanoscopic Microplastics</li>
              <li>Synthetic Contaminants</li>
            </ul>
          </article>
          <article className="functional-panel">
            <div className="functional-panel-heading">
              <span className="functional-icon middle" aria-hidden="true" />
              <h3>Molecular Hydrogen (H2)</h3>
            </div>
            <p>
              WaterSource contains abundant dissolved hydrogen, the smallest
              molecule in the universe, which acts as a powerful, selective
              antioxidant.
            </p>
            <ul className="functional-points" role="list">
              <li>Neutralizes oxidative stress at the cellular level.</li>
              <li>Enhances overall circulation and micro-flow.</li>
              <li>Supports mitochondrial ATP and energy production.</li>
              <li>Repairs damaged cells.</li>
              <li>Maintains balance in the inner environment.</li>
            </ul>
          </article>
          <article className="functional-panel functional-minerals">
            <div className="functional-panel-heading">
              <span className="functional-icon right" aria-hidden="true" />
              <h3>Essential Minerals &amp; Trace Elements</h3>
            </div>
            <div className="functional-minerals-content">
              <div className="functional-minerals-copy">
                <p>Not all water is created equal.</p>
                <p>
                  Over-purified water may remove not only impurities, but also
                  beneficial minerals your body needs daily.
                </p>
                <p>WaterSource helps reintroduce essential minerals such as:</p>
                <ul className="functional-minerals-list" role="list">
                  <li>Calcium</li>
                  <li>Magnesium</li>
                  <li>Potassium</li>
                </ul>
              </div>
              <div className="functional-minerals-support">
                <p>
                  <strong>To support:</strong>
                </p>
                <ul className="functional-support-list" role="list">
                  <li>
                    <span aria-hidden="true">⚡</span> Electrolyte balance
                  </li>
                  <li>
                    <span aria-hidden="true">🧠</span> Nerve &amp; brain
                    function
                  </li>
                  <li>
                    <span aria-hidden="true">💪</span> Muscle performance
                  </li>
                  <li>
                    <span aria-hidden="true">🔥</span> Daily metabolism &amp;
                    cellular energy
                  </li>
                </ul>
              </div>
            </div>
            <div className="functional-minerals-summary">
              <p>Because true hydration is not just about “clean water” —</p>
              <p>
                It’s about giving your body the essential elements it needs to
                function at its best.
              </p>
            </div>
          </article>
        </div>
        <p className="functional-note">
          This avoids the problem of “over-purified” water that lacks
          nutritional value
        </p>
      </div>
    </section>
  );
}
