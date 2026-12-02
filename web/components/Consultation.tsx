import SectionLink from "./SectionLink";

export default function Consultation() {
  return (
    <>
      <section className="section offer" id="consultation">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Start your WaterSource journey</p>
            <h2>Claim your guided wellness consultation.</h2>
            <p className="lead" style={{ marginTop: "22px" }}>
              Experience the science, the story and the system before choosing
              the right WaterSource solution for your home, family or company.
            </p>
            <div className="hero-actions">
              <a className="btn orange" href="tel:+6596831343">
                Speak to a WaterSource specialist
              </a>
              <SectionLink className="btn light" href="#showrooms">
                Find a showroom
              </SectionLink>
            </div>
          </div>
          <div className="offer-stack">
            <div className="offer-item">
              30-minute WaterSource wellness consultation
            </div>
            <div className="offer-item">Current water routine review</div>
            <div className="offer-item">
              8 functional properties explanation
            </div>
            <div className="offer-item">Hydrogen / ORP / pH demonstration</div>
            <div className="offer-item">
              AI and Quantum wellness technology experience
            </div>
            <div className="offer-item">
              Personalised home / office recommendation
            </div>
            <div className="offer-item">
              Installation and maintenance guidance
            </div>
            <div className="offer-item">No-obligation consultation pathway</div>
          </div>
        </div>
      </section>
    </>
  );
}
