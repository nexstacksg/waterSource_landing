export default function EarlyDetection() {
  return (
    <>
      <section className="section early-detection-section">
        <div className="wrap early-detection-wrap">
          <div className="early-detection-copy">
            <p className="eyebrow">Early Detection Science</p>
            <h2>
              What If Your Body Is Already Showing Warning Signs...{" "}
              <span className="blue">But You Don't Know?</span>
            </h2>
            <p>
              Most people wait until something is wrong. But by then... It's
              often too late. Your body doesn't suddenly break down. It gives
              signals&#8212;quietly, gradually, across key systems.
            </p>
            <p className="question">
              The question is: <em>Are you able to detect them early?</em>
            </p>
          </div>
          <div className="early-detection-image">
            <img
              alt="Early detection science visual"
              src="/assets/ai-warning-signs.png"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  );
}
