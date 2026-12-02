import Image from "next/image";

const outlets = [
  {
    name: "Great World",
    address: "1 Kim Seng Promenade, #02-135",
    postal: "Singapore 237994",
    phone: "+65 6235 8801",
    hours: ["Daily, 10:30 am–8:30 pm, including public holidays"],
    mrt: "Great World (TE15), exit 6. Tiong Bahru (EW17) is an alternative.",
    buses: "5, 16, 75, 175, 195, 970",
    filters: false,
  },
  {
    name: "Suntec City",
    address: "3 Temasek Boulevard, Tower 3, #02-704",
    postal: "Singapore 038983",
    phone: "+65 6338 9765",
    hours: [
      "Mon, Tue, Thu and Fri, 10:30 am–9 pm",
      "Wed, weekends and public holidays, 11 am–9 pm",
    ],
    mrt: "Esplanade (CC3), Promenade (CC4/DT15) or City Hall (NS25/EW13)",
    buses: "10, 14, 16, 36, 70, 70M, 196, 196A",
    filters: false,
  },
  {
    name: "Bukit Merah",
    address: "123 Bukit Merah Lane 1, #01-76",
    postal: "Singapore 150123",
    phone: "+65 6473 0379",
    hours: [
      "Mon, Tue, Thu and Fri, 9:30 am–7 pm",
      "Wed, 10:30 am–7 pm",
      "Weekends and public holidays, 11 am–6 pm",
    ],
    mrt: "Commonwealth (EW20) with a bus connection to Alexandra Road",
    buses: "14, 33, 51, 61, 93, 100, 120, 195, 197",
    filters: true,
  },
  {
    name: "Parkway Parade",
    address: "80 Marine Parade Road, #03-25",
    postal: "Singapore 449269",
    phone: "+65 6345 8173",
    hours: ["Daily, 10:30 am–9 pm, including public holidays"],
    mrt: "Marine Parade (TE26), exit 1",
    buses: "43, 135, 197, 966",
    filters: true,
  },
];

const showroomAddress = "8 New Industrial Road, LHK 3, #01-02/03";
const showroomPostal = "Singapore 536200";

function directionsTo(address: string, postal: string) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${address}, ${postal}`)}`;
}

export default function Showrooms() {
  return (
    <section
      className="showrooms"
      id="showrooms"
      aria-labelledby="showrooms-title"
    >
      <div className="wrap">
        <h2 id="showrooms-title">Visit WaterSource</h2>
        <p className="showrooms-intro">
          See our water systems in person at the main showroom or find an
          Evergreen retail outlet near you.
        </p>

        <article className="showroom-feature">
          <div className="showroom-feature-photo">
            <Image
              src="/assets/showrooms/main-showroom.webp"
              alt="WaterSource systems on display in the main showroom"
              fill
              unoptimized
            />
          </div>
          <div className="showroom-feature-content">
            <h3>Main Showroom</h3>
            <address>
              {showroomAddress}
              <br />
              {showroomPostal}
            </address>
            <dl className="showroom-details">
              <div>
                <dt>Hours</dt>
                <dd>
                  Mon–Fri, 9 am–6 pm
                  <br />
                  Alternate Saturdays, 9 am–1 pm. Call to confirm.
                </dd>
              </div>
              <div>
                <dt>MRT</dt>
                <dd>Tai Seng (CC11) or Bartley (CC12)</dd>
              </div>
              <div>
                <dt>Buses</dt>
                <dd>22, 24, 43, 58, 62, 70, 70M, 76, 80</dd>
              </div>
            </dl>
            <div className="showroom-actions">
              <a
                className="btn light"
                href={directionsTo(showroomAddress, showroomPostal)}
                aria-label="Get directions to the WaterSource Main Showroom"
              >
                Get directions
              </a>
              <a className="showroom-phone" href="tel:+6564562355">
                +65 6456 2355
              </a>
            </div>
            <p className="showroom-appointments">
              For an after-hours appointment, call{" "}
              <a href="tel:+6593256199">+65 9325 6199</a>.
            </p>
          </div>
        </article>

        <div className="showroom-retail-heading">
          <h3>Evergreen retail outlets</h3>
          <Image
            src="/assets/showrooms/evergreen.webp"
            alt=""
            width={376}
            height={83}
            unoptimized
          />
        </div>
        <ul className="showroom-outlets" role="list">
          {outlets.map((outlet) => (
            <li key={outlet.name}>
              <h4>{outlet.name}</h4>
              <address>
                {outlet.address}
                <br />
                {outlet.postal}
              </address>
              {outlet.filters && (
                <p className="showroom-filters">
                  Replacement filters available
                </p>
              )}
              <div className="showroom-outlet-links">
                <a href={`tel:${outlet.phone.replaceAll(" ", "")}`}>
                  {outlet.phone}
                </a>
                <a
                  href={directionsTo(outlet.address, outlet.postal)}
                  aria-label={`Get directions to Evergreen at ${outlet.name}`}
                >
                  Get directions
                </a>
              </div>
              <details>
                <summary>Hours and transit</summary>
                <dl className="showroom-details">
                  <div>
                    <dt>Hours</dt>
                    <dd>
                      {outlet.hours.map((hours) => (
                        <span key={hours}>{hours}</span>
                      ))}
                    </dd>
                  </div>
                  <div>
                    <dt>MRT</dt>
                    <dd>{outlet.mrt}</dd>
                  </div>
                  <div>
                    <dt>Buses</dt>
                    <dd>{outlet.buses}</dd>
                  </div>
                </dl>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
