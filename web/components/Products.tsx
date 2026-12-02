import Image from "next/image";
import H001DemoVideo from "./H001DemoVideo";

export default function Products() {
  return (
    <section
      className="section h001-product"
      id="products"
      aria-labelledby="h001-title"
    >
      <div className="wrap">
        <div className="h001-showcase">
          <div className="h001-heading">
            <p className="eyebrow">H001 flagship system</p>
            <h2 id="h001-title">
              H001 High-Concentration Hydrogen with Essential Minerals Healthy
              Water Machine
            </h2>
            <p className="lead">
              Designed for those who prioritize true health and quality living.
            </p>
            <div className="h001-actions">
              <p className="h001-price">
                <span>Hydrogen</span>
                <del>$3,388.00</del>
                <strong>$2,888.00</strong>
              </p>
              <div className="h001-links">
                <a className="btn" href="#consultation">
                  Book H001 Consultation
                </a>
                <a className="h001-demo-link" href="#h001-demo">
                  Watch the demo <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
          </div>

          <figure className="h001-portrait">
            <Image
              src="/assets/PHOTO-2026-05-31-09-49-36.jpg"
              alt="Founder Mrs Wee presenting the WaterSource H001 water machine"
              width={928}
              height={1600}
              sizes="(max-width: 760px) 94vw, 420px"
            />
            <figcaption>Featured H001</figcaption>
          </figure>
        </div>

        <div className="h001-details">
          <div className="h001-copy">
            <p className="eyebrow">Our unique core benefits</p>
            <h3>
              Fresh hydrogen-rich water, produced on demand for every sip.
            </h3>
            <p>
              The only system that selectively neutralizes harmful free
              radicals, converting toxins into water for natural elimination,
              protecting health, maintaining an elegant figure, promoting
              radiant skin, slowing aging, and supporting longevity.
            </p>
            <ul className="h001-benefits" role="list">
              <li>Repairing damaged cells</li>
              <li>Reducing cell degeneration</li>
              <li>Boosting cell renewal</li>
              <li>Balancing organ functions</li>
              <li>Activating self-healing abilities</li>
              <li>Easing inflammation and discomfort</li>
            </ul>
          </div>

          <div className="h001-temperatures">
            <h3>6 temperatures designed for every moment</h3>
            <ul>
              <li>
                <b>Morning:</b> Warm hydrogen water to start your day energized.
              </li>
              <li>
                <b>Post-workout:</b> Accelerate recovery with high-concentration
                hydrogen water.
              </li>
              <li>
                <b>Afternoon:</b> Ideal temperature for premium tea or
                barista-grade coffee.
              </li>
              <li>Enhance metabolism to help maintain energy all day long.</li>
              <li>
                Protecting the whole family and ensuring a healthy, happy life.
              </li>
            </ul>
          </div>
        </div>

        <div className="h001-close">
          <p>
            Always fresh, always potent: hydrogen produced on demand for maximum
            effectiveness with every sip.
          </p>
          <p>
            <b>Elevate your lifestyle.</b> Choose H001, more than a purified
            water machine, your gateway to better health and a higher quality of
            life. Wellness redefined for the exceptional you.
          </p>
        </div>
      </div>

      <div className="h001-demo-band" id="h001-demo">
        <div className="wrap h001-demo">
          <div className="h001-demo-copy">
            <h3>Hydrogen concentration test</h3>
            <p>
              The video shows freshly dispensed H001 water tested with a
              drop-count kit. The kit in the demo counts 100 parts per billion
              (ppb) of dissolved hydrogen per drop.
            </p>
            <dl className="h001-readings">
              <div>
                <dt>30 drops</dt>
                <dd>
                  3,000 <span>ppb</span>
                </dd>
              </div>
              <div>
                <dt>36 drops</dt>
                <dd>
                  3,600 <span>ppb</span>
                </dd>
              </div>
            </dl>
          </div>

          <H001DemoVideo />
        </div>
      </div>
    </section>
  );
}
