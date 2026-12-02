import SectionLink from "./SectionLink";

export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="wrap footer-grid">
          <div>
            <b>WaterSource Singapore</b>
            <p>
              Evergreen Health is a subsidiary of the Evergreen Group,
              established since 1973. WaterSource was founded in 2009 by Mrs
              Wee.
            </p>
          </div>
          <div>
            <b>
              <SectionLink className="showroom-footer-link" href="/#showrooms">
                Showrooms
              </SectionLink>
            </b>
            <p>8 New Industrial Road #01-02/03, LHK3, Singapore 536200</p>
          </div>
          <div>
            <b>Contact</b>
            <p>
              Hotline: +65 9683 1343
              <br />
              Email: info@watersource.com.sg
            </p>
          </div>
          <div>
            <b>Hours</b>
            <p>Mon–Fri, 9am–6pm</p>
          </div>
        </div>
        <div className="wrap disclaimer">
          Disclaimer: Individual results and experiences may vary. The
          information on this page is provided for educational purposes only and
          is not intended to diagnose, treat, cure, or replace professional
          medical advice.
        </div>
      </footer>
    </>
  );
}
