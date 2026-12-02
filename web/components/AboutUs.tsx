import Image from "next/image";

const philosophy = [
  {
    label: "Our Belief",
    icon: "belief",
    copy: "Health is wealth.",
  },
  {
    label: "Our Vision",
    icon: "vision",
    copy: "Making alkaline water, a source of health and wealth in our philosophy, accessible to everyone.",
  },
  {
    label: "Our Mission",
    icon: "mission",
    copy: "Sharing the SOURCE every day with people.",
  },
];

const awards = [
  ["super-health-brand", "Asia Pacific Super Health Brand"],
  ["asia-pacific-excellence-brand", "Asia Pacific Top Excellence Brand"],
  ["successful-entrepreneur", "Successful Entrepreneur 2011"],
  ["singapore-1000", "Singapore 1000 / Singapore SME 1000"],
  ["singapore-brands", "Singapore Brands 2015"],
  ["ce", "CE"],
  ["innobiz", "InnoBiz"],
  ["good-design", "Good Design"],
  ["rohs", "RoHS"],
  ["kfda", "KFDA"],
  ["keti", "KETI"],
  ["kipo", "KIPO"],
  ["koita", "KOITA"],
  ["myipo", "MyIPO"],
  ["nsf", "NSF"],
  ["tuv-rheinland", "TÜV Rheinland Product Safety"],
  ["cb", "CB"],
  ["total-microorganism", "Total Microorganism"],
  ["ul", "UL"],
  ["tuv-sud", "TÜV SÜD"],
];

export default function AboutUs() {
  return (
    <section
      className="about-us"
      id="about-us"
      aria-labelledby="about-us-title"
    >
      <div className="about-frame">
        <div className="about-intro-grid">
          <div>
            <p className="eyebrow" id="about-us-title">
              About WaterSource
            </p>
            <h2>
              Health is wealth. <span>It begins with water.</span>
            </h2>
            <div className="about-company-copy">
              <p className="lead">
                At Evergreen Health, we believe that better everyday living
                begins with the water we drink.
              </p>
              <p className="lead">
                Founded in 2009 by Mrs Wee, Evergreen Health is a subsidiary of
                the Evergreen Group, a Singapore SME she co-founded in 1973.
                Today, our team of passionate and professional product
                specialists is dedicated to making alkaline water accessible to
                everyone.
              </p>
            </div>
          </div>
          <div className="about-milestones">
            <Image
              className="about-milestones-photo"
              src="/assets/about/company-awards-photo.webp"
              alt="WaterSource and Evergreen Group awards and certificates on display"
              width={1440}
              height={796}
              sizes="(max-width: 520px) 85vw, (max-width: 760px) 450px, (max-width: 1250px) 42vw, 480px"
            />
            <dl className="about-milestones-dates">
              <div>
                <dt>1973</dt>
                <dd className="small">Group established</dd>
              </div>
              <div>
                <dt>2009</dt>
                <dd className="small">Evergreen Health founded</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="about-mission">
          <div className="about-mission-avatar">
            <Image
              src="/assets/about/watersource-mission-logo.webp"
              alt=""
              width={300}
              height={132}
              unoptimized
            />
          </div>
          <div>
            <h3 className="eyebrow">Our mission</h3>
            <blockquote className="lead">
              “Our mission is to bring <span>healthier drinking water</span>{" "}
              into your home. We use water treatment technology to recreate
              naturally occurring water properties, inspired by the water found
              in longevity villages.”
            </blockquote>
            <p>
              <strong>WaterSource</strong>
              <span className="small">Evergreen Health</span>
            </p>
          </div>
        </div>

        <div className="about-philosophy">
          <div className="about-philosophy-heading">
            <p className="eyebrow">Our brand philosophy</p>
            <h3>The purpose behind every drop.</h3>
            <p className="lead">One belief. One vision. One mission.</p>
          </div>
          <ul className="about-philosophy-grid" role="list">
            {philosophy.map(({ label, icon, copy }) => (
              <li key={icon}>
                <Image
                  className="about-philosophy-icon"
                  src={`/assets/about/philosophy-${icon}.webp`}
                  alt=""
                  width={60}
                  height={78}
                  unoptimized
                />
                <h4>{label}</h4>
                <p className="lead">{copy}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="wrap about-awards">
        <h3 className="center">Our Awards and Accreditations</h3>
        <p className="lead center about-awards-intro">
          A trusted wellness brand recognized for excellence, innovation and
          product safety worldwide.
        </p>
        <ul className="about-awards-grid" role="list">
          {awards.map(([image, label]) => (
            <li key={image}>
              <div className="about-award-logo">
                <Image
                  src={`/assets/about/${image}.webp`}
                  alt={label}
                  fill
                  unoptimized
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
