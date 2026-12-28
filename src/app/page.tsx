import {
  ArrowDown,
  ArrowUpRight,
  ArrowUp,
  Phone,
  MapPin,
  Mail,
  ShieldCheck,
  Cctv,
  Headset,
} from "lucide-react";
import Image from "next/image";
import {
  company as c,
  nav,
  services,
  advantages,
  social,
} from "../lib/content";
import { UnicornScene } from "../components/UnicornScene";
import { WhatsAppIcon } from "../components/WhatsApp";
import {
  Header,
  Effects,
  Services,
  Products,
  Comparison,
  Industries,
  Process,
  Projects,
  Faq,
  Enquiry,
  Photo,
} from "./site";
export default function Home() {
  return (
    <>
      <Effects />
      <Header />
      <main>
        <section
          id="home"
          className="hero"
        >
          <div className="hero-house" aria-hidden="true">
            <Image src="/hero-house.webp" alt="" fill priority sizes="100vw" />
          </div>
          <div className="hero-camera-entry" aria-hidden="true">
            <div className="camera-mount">
              <Image src="/hero-camera.png" alt="" fill priority sizes="(max-width: 760px) 75vw, 48vw" />
            </div>
            <div className="hero-camera">
              <Image src="/hero-camera.png" alt="" fill priority sizes="(max-width: 760px) 75vw, 48vw" />
              <span className="lens-glint" />
              <span className="lens-vision"><Image src="/hero-house.webp" alt="" fill sizes="160px" /></span>
            </div>
          </div>
          <div className="intro">
            <p className="tag">CCTV &amp; electronic security</p>
            <h1>
              <span>
                <b>See Everything.</b>
              </span>
              <span>
                <b>Protect What</b>
              </span>
              <span>
                <b>
                  Matters<span className="text-accent">.</span>
                </b>
              </span>
            </h1>
            <p>
              Advanced surveillance and intelligent security solutions designed
              to protect homes, businesses and the spaces that matter most.
            </p>
            <div className="actions">
              <a className="btn" href="#contact">
                Get a Free Consultation <ArrowUpRight />
              </a>
              <a href="#services">
                Explore Our Solutions <ArrowDown />
              </a>
            </div>
          </div>
          <div className="baseline">
            <a href="#about">
              <ArrowDown size={16} /> Scroll to explore
            </a>
            <span>01 &nbsp; ━━━ &nbsp; 06</span>
          </div>
        </section>
        <section id="about" className="pad about-section">
          <div className="about-split">
            <div className="about-lead">
              <p className="tag about-tag">About us</p>
              <h2>Built on Trust.<br />Driven by<br />Technology.</h2>
            </div>
            <div className="about-copy">
              <p>At INFO Security Solutions, we design, install and maintain CCTV security systems that protect homes, businesses and commercial spaces across Kerala.</p>
              <p>Our mission is to make security straightforward and reliable. We plan around the way you live and work, recommend the right technology, install it professionally and keep it running with dependable support.</p>
              <p>Our vision is a safer, smarter Kerala where every space can adapt to its security needs.</p>
              <div className="about-pillars">
                <div className="about-pillar"><ShieldCheck aria-hidden="true" /><span>Reliable<br />Security Systems</span></div>
                <div className="about-pillar"><Cctv aria-hidden="true" /><span>Professional<br />Installation</span></div>
                <div className="about-pillar"><Headset aria-hidden="true" /><span>Ongoing<br />Support</span></div>
              </div>
            </div>
          </div>
          <div className="about-gallery">
            <div className="about-card"><Image src="/about-install.jpg" alt="INFO Security Solutions technician installing a CCTV camera at a Kerala home" fill sizes="(max-width: 760px) 100vw, 50vw" /></div>
            <div className="about-card"><Image src="/about-commercial.jpg" alt="Two bullet CCTV cameras mounted on a modern commercial glass building" fill sizes="(max-width: 760px) 100vw, 50vw" /></div>
          </div>
        </section>
        <Services />
        <Products />
        <Comparison />
        <Industries />
        <section className="pad trust">
          <p className="tag">Why choose us</p>
          <div className="split">
            <div>
              <h2>The Best Security from Market Leaders.</h2>
              <p>Don’t be fooled by misleading offers!</p>
              <div className="portrait">
                <Photo id="inspect" alt="Site inspection illustration" />
              </div>
            </div>
            <ol>
              {advantages.map((a, i) => (
                <li key={a}>
                  <span>0{i + 1}</span>
                  {a}
                </li>
              ))}
            </ol>
          </div>
        </section>
        <Process />
        <Projects />
        <section className="pad social">
          <p className="tag">Field notes</p>
          <div className="toolbar">
            <h2>On site with us.</h2>
            <a href={c.instagram}>
              Follow Us on Instagram <ArrowUpRight />
            </a>
          </div>
          <div className="socialGrid">
            {social.map(([img, title]) => (
              <a
                href={c.instagram}
                key={img}
                aria-label={title + " on Instagram"}
              >
                <Photo id={img} alt={title} />
                <ArrowUpRight />
              </a>
            ))}
          </div>
        </section>
        <Faq />
        <section className="pad glass">
          <UnicornScene slot="home-cta" />
          <p className="tag">Consultation</p>
          <h2>Your Security Starts Here.</h2>
          <div className="actions">
            <a className="btn" href="#contact">
              Get a Free Consultation <ArrowUpRight />
            </a>
            <a href={c.chat}>
              <WhatsAppIcon />
              Chat on WhatsApp
            </a>
            <a href={c.phone}>
              <Phone />
              Call Our Team
            </a>
          </div>
        </section>
        <section id="contact" className="pad">
          <p className="tag">Contact</p>
          <div className="split">
            <div>
              <h2>Let’s talk about your space.</h2>
              <address>
                <a href={c.chat}>
                  <WhatsAppIcon />
                  {c.whatsapp}
                </a>
                <a href={"tel:" + c.sales.replaceAll(" ", "")}>
                  <Phone />
                  {c.sales}
                </a>
                <a href={c.phone}>
                  <Phone />
                  {c.office}
                </a>
                <a href={"mailto:" + c.email}>
                  <Mail />
                  {c.email}
                </a>
                <a href={c.map}>
                  <MapPin />
                  {c.address}
                </a>
                <p>{c.hours}</p>
                <a href={c.instagram}>
                  Instagram <ArrowUpRight />
                </a>
                <a href={c.map}>
                  Get Directions <ArrowUpRight />
                </a>
              </address>
            </div>
            <Enquiry />
          </div>
          <iframe
            title="Office location on Google Maps"
            loading="lazy"
            src={
              "https://maps.google.com/maps?output=embed&q=" +
              encodeURIComponent(c.address)
            }
          />
        </section>
      </main>
      <footer className="pad">
        <div>
          <a href="#home" className="logo">
            <Image src="/brand.webp" width="150" height="55" alt={c.name} />
          </a>
          <p>
            Surveillance, access and connected security for homes and
            businesses.
          </p>
        </div>
        <div>
          {nav.map((n) => (
            <a key={n} href={"#" + n.toLowerCase()}>
              {n}
            </a>
          ))}
        </div>
        <div>
          {services.map(([n], i) => (
            <a key={n} href={"#service-" + i}>
              {n}
            </a>
          ))}
        </div>
        <div>
          <a href={"tel:" + c.whatsapp.replaceAll(" ", "")}>{c.whatsapp}</a>
          <a href={"tel:" + c.sales.replaceAll(" ", "")}>{c.sales}</a>
          <a href={c.phone}>{c.office}</a>
          <a href={"mailto:" + c.email}>{c.email}</a>
          <a href={c.instagram}>Instagram</a>
          <a href={c.map}>Google Maps</a>
        </div>
        <div className="toolbar">
          <small>
            © {new Date().getFullYear()} {c.name}
          </small>
          <a href="#home">
            Back to Top <ArrowUp />
          </a>
        </div>
      </footer>
      <a className="floating" href={c.chat} aria-label="Chat on WhatsApp">
        <WhatsAppIcon size={26} />
      </a>
      <div className="mobileBar">
        <a href={c.phone}>
          <Phone />
          Call
        </a>
        <a href="#contact">
          Get a Quote <ArrowUpRight />
        </a>
      </div>
    </>
  );
}
