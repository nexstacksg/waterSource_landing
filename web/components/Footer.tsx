import { mainShowroom } from "@/lib/showroom";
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
            <p>
              {mainShowroom.address}, {mainShowroom.postal}
            </p>
          </div>
          <div>
            <b>Contact</b>
            <p>
              Hotline:{" "}
              <a href={mainShowroom.phoneHref}>{mainShowroom.hotline}</a>
              <br />
              Email:{" "}
              <a href={`mailto:${mainShowroom.email}`}>{mainShowroom.email}</a>
            </p>
          </div>
          <div>
            <b>Hours</b>
            <p>{mainShowroom.hours}</p>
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
