"use client";
import { useState, useRef, useEffect, type ReactNode } from "react";
import {
  motion,
  AnimatePresence,
  MotionConfig,
  useReducedMotion,
} from "framer-motion";
import Image from "next/image";
import {
  Menu,
  X,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Plus,
  Search,
  Expand,
} from "lucide-react";
import {
  company as c,
  nav,
  services,
  products,
  steps,
  industries,
  projects,
  faq,
  timing,
  wa,
  photo,
} from "../lib/content";
import { UnicornScene } from "../components/UnicornScene";
import { WhatsAppIcon } from "../components/WhatsApp";
export function Photo({ id, alt = "" }: { id: string; alt?: string }) {
  return <Image src={photo(id)} alt={alt} fill sizes="100vw" />;
}
export function Effects() {
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: no-preference)");
    let disposed = false,
      cleanup: undefined | (() => void);
    function start() {
      cleanup?.();
      if (media.matches)
        import("./motion").then(({ setup }) => {
          if (!disposed && media.matches) cleanup = setup();
        });
    }
    start();
    media.addEventListener("change", start);
    return () => {
      disposed = true;
      cleanup?.();
      media.removeEventListener("change", start);
    };
  }, []);
  return null;
}
export function Header() {
  const [open, setOpen] = useState(false),
    [active, set] = useState("Home"),
    [solid, compact] = useState(false);
  useEffect(() => {
    const sections = nav.map((n) => document.getElementById(n.toLowerCase())!);
    function scroll() {
      compact(scrollY > 48);
      set(
        nav[
          sections.reduce(
            (i, s, j) =>
              s.getBoundingClientRect().top <= innerHeight * 0.34 ? j : i,
            0,
          )
        ],
      );
    }
    scroll();
    addEventListener("scroll", scroll, { passive: true });
    return () => removeEventListener("scroll", scroll);
  }, []);
  return (
    <header
      className={solid || open ? "solid" : ""}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <a className="logo" href="#home" onClick={() => setOpen(false)}>
        <Image
          src="/brand.webp"
          width={145}
          height={53}
          alt={c.name}
          priority
        />
      </a>
      <nav className={open ? "open" : ""}>
        {nav.map((n) => (
          <a
            href={"#" + n.toLowerCase()}
            key={n}
            aria-current={active === n ? "location" : undefined}
            onClick={() => setOpen(false)}
          >
            {n}
            {active === n && <motion.i layoutId="underline" />}
          </a>
        ))}
      </nav>
      <a className="btn" href="#contact" onClick={() => setOpen(false)}>
        Get a Quote <ArrowUpRight />
      </a>
      <button
        className="toggle"
        aria-label="Navigation menu"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
function Heading({ label, children }: { label: string; children: ReactNode }) {
  return (
    <>
      <p className="tag">{label}</p>
      <h2>{children}</h2>
    </>
  );
}
function Chat({ name }: { name: string }) {
  return (
    <a
      className="btn"
      href={wa("Hello, I’d like to enquire about " + name + ".")}
    >
      <WhatsAppIcon />
      Enquire on WhatsApp
    </a>
  );
}
export function Services() {
  const [index, set] = useState(0),
    [progress, slide] = useState(52);
  const [name, , , before, after] = services[index];
  const panel = (
    <div className="sceneFrame" key={name} data-mode={index}>
      <Photo id={before} />
      <div
        className="after"
        style={
          index === 7 ? { clipPath: "inset(0 0 0 " + progress + "%)" } : {}
        }
      >
        <Photo id={after} alt={name} />
      </div>
      <UnicornScene slot="services-hero" />
      {index === 7 && (
        <>
          <input
            aria-label="Compare service stages"
            type="range"
            value={progress}
            onChange={(e) => slide(+e.target.value)}
          />
          <small>Inspection / Testing · Illustration</small>
        </>
      )}
      <strong>0{index + 1} / 08</strong>
    </div>
  );
  useEffect(() => {
    function sync() {
      const m = location.hash.match(/^#service-([0-7])$/);
      if (m) set(+m[1]);
    }
    sync();
    addEventListener("hashchange", sync);
    return () => removeEventListener("hashchange", sync);
  }, []);
  return (
    <section className="pad dark" id="services">
      <Heading label="Services">
        Intelligent Solutions.
        <br />
        Complete Protection.
      </Heading>
      <div className="serviceLayout">
        <div>
          {services.map(([title, text, benefit], i) => (
            <div key={title} id={"service-" + i} className="row">
              <button aria-expanded={index === i} onClick={() => set(i)}>
                <small>0{i + 1}</small>
                {title}
                <Plus />
              </button>
              <AnimatePresence initial={false}>
                {index === i && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: "auto" }}
                    exit={{ height: 0 }}
                  >
                    {panel}
                    <p>
                      {text} {benefit}
                    </p>
                    <Chat name={name} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
        {panel}
      </div>
    </section>
  );
}
function Filters({
  items,
  value,
  set,
}: {
  items: string[];
  value: string;
  set: (s: string) => void;
}) {
  return (
    <div className="filters">
      {["All", ...new Set(items)].map((s) => (
        <button key={s} aria-pressed={s === value} onClick={() => set(s)}>
          {s}
        </button>
      ))}
    </div>
  );
}
function Modal({
  children,
  close,
  title,
}: {
  children: ReactNode;
  close: () => void;
  title: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!;
    d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog
      aria-label={title}
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div>
        <button className="close" aria-label="Close" onClick={close}>
          <X />
        </button>
        {children}
      </div>
    </dialog>
  );
}
export function Products() {
  const [cat, set] = useState("All"),
    [q, search] = useState(""),
    [item, select] = useState<string[]>(),
    [view, change] = useState(0);
  const list = products.filter(
    ([n, k]) =>
      (cat === "All" || cat === k) &&
      (n + " " + k).toLowerCase().includes(q.trim().toLowerCase()),
  );
  return (
    <MotionConfig reducedMotion="user">
      <section id="products" className="pad">
        <Heading label="Product catalogue">
          Precision Engineered.
          <br />
          Designed to Protect.
        </Heading>
        <div className="toolbar">
          <Filters items={products.map((p) => p[1])} value={cat} set={set} />
          <label className="search">
            <Search size={18} />
            <input
              type="search"
              placeholder="Search products"
              aria-label="Search products"
              value={q}
              onChange={(e) => search(e.target.value)}
            />
          </label>
        </div>
        <p className="note">
          Illustrative images. Ask for the model, specifications and
          availability before ordering.
        </p>
        <div className="catalog">
          {list.map((p) => (
            <button
              key={p[0]}
              onClick={() => {
                change(0);
                select(p);
              }}
            >
              <motion.div layoutId={p[2]}>
                <Photo id={p[2]} />
              </motion.div>
              <span>
                {p[0]}
                <ArrowUpRight />
              </span>
            </button>
          ))}
        </div>
        {!list.length && (
          <button
            onClick={() => {
              set("All");
              search("");
            }}
          >
            No matches. Clear filters ↗
          </button>
        )}
        {item && (
          <Modal close={() => select(undefined)} title={item[0]}>
            <div className="detail">
              <motion.div className="detailPhoto" layoutId={item[2]}>
                <Photo
                  id={item[view ? 4 : 2]}
                  alt={view ? "Example environment" : item[0]}
                />
              </motion.div>
              <div>
                <p className="tag">{item[1]}</p>
                <h3>{item[0]}</h3>
                <p>{item[3]}</p>
                <div className="filters">
                  {["Product", "In use"].map((n, i) => (
                    <button
                      key={n}
                      onClick={() => change(i)}
                      aria-pressed={view === i}
                    >
                      {n}
                    </button>
                  ))}
                </div>
                <p className="note">
                  Illustration only. Confirm exact model specifications with our
                  team.
                </p>
                <Chat name={item[0]} />
                <a
                  href={wa(
                    "Please send a quotation and specifications for " +
                      item[0] +
                      ".",
                  )}
                >
                  Request quotation <ArrowUpRight />
                </a>
              </div>
            </div>
          </Modal>
        )}
      </section>
    </MotionConfig>
  );
}
export function Comparison() {
  const [v, set] = useState(50);
  return (
    <section className="pad dark compare">
      <Heading label="Day & night">Protection Never Sleeps.</Heading>
      <div className="comparePhoto">
        <Photo id="day" />
        <div style={{ clipPath: "inset(0 0 0 " + v + "%)" }}>
          {["sunset", "dusk", "night"].map((id) => (
            <div key={id} className={id}>
              <Photo id={id} />
            </div>
          ))}
        </div>
        <span style={{ left: v + "%" }}>
          <b>↔</b>
        </span>
        <input
          aria-label="Day and night comparison"
          type="range"
          value={v}
          onChange={(e) => set(+e.target.value)}
        />
      </div>
      <div className="toolbar">
        <small>Daylight</small>
        <small>Illustrative surveillance view</small>
        <small>Night</small>
      </div>
    </section>
  );
}
function useSwipe(count: number) {
  const [idx, set] = useState(0),
    start = useRef(0);
  function move(dir: number) {
    set((i) => (i + dir + count) % count);
  }
  return {
    idx,
    set,
    events: {
      onTouchStart: (e: React.TouchEvent) => {
        start.current = e.touches[0].clientX;
      },
      onTouchEnd: (e: React.TouchEvent) => {
        const d = start.current - e.changedTouches[0].clientX;
        if (Math.abs(d) > 45) move(Math.sign(d));
      },
    },
    arrows: (
      <div className="arrows">
        <button aria-label="Previous" onClick={() => move(-1)}>
          <ArrowLeft />
        </button>
        <button aria-label="Next" onClick={() => move(1)}>
          <ArrowRight />
        </button>
      </div>
    ),
  };
}
export function Industries() {
  const { idx, set, events, arrows } = useSwipe(industries.length);
  const [name, id] = industries[idx];
  return (
    <section className="industries pad" {...events}>
      <AnimatePresence initial={false}>
        <motion.div
          className="back"
          key={id}
          initial={{ opacity: 0, scale: 1.045 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: timing.blend }}
        >
          <Photo id={id} />
        </motion.div>
      </AnimatePresence>
      <UnicornScene slot="industries" />
      <Heading label="Industries">Security for Every Environment.</Heading>
      <div className="toolbar">
        <h3 key={name}>
          0{idx + 1} / {name}
        </h3>
        {arrows}
      </div>
      <div className="tracks">
        {industries.map(([n], i) => (
          <button
            key={n}
            aria-label={n}
            aria-pressed={idx === i}
            onClick={() => set(i)}
          />
        ))}
      </div>
    </section>
  );
}
export function Process() {
  const [index, set] = useState(0),
    reduced = useReducedMotion();
  useEffect(() => {
    let off: undefined | (() => void),
      gone = false;
    import("./motion").then(({ stages }) => {
      if (!gone) off = stages(set);
    });
    return () => {
      gone = true;
      off?.();
    };
  }, []);
  return (
    <section className="pad process">
      <Heading label="Installation process">
        From Consultation to Complete Protection.
      </Heading>
      <div className="split">
        <div className="stage">
          <AnimatePresence initial={false}>
            <motion.div
              key={index}
              initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
              animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.36 }}
            >
              <Photo id={steps[index][2]} alt={steps[index][0]} />
            </motion.div>
          </AnimatePresence>
          <strong>0{index + 1} / 04</strong>
        </div>
        <div>
          {steps.map(([title, desc], i) => (
            <article key={title} className={index === i ? "current" : ""}>
              <small>0{i + 1}</small>
              <h3>{title}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Projects() {
  const [cat, set] = useState("All"),
    [open, show] = useState(false);
  const list = projects.filter((p) => cat === "All" || p[1] === cat);
  const swipe = useSwipe(list.length),
    item = list[swipe.idx] || list[0];
  return (
    <section id="projects" className="pad dark">
      <Heading label="Recent projects">
        Real Projects.
        <br />
        Real Protection.
      </Heading>
      <Filters
        items={projects.map((p) => p[1])}
        value={cat}
        set={(s) => {
          set(s);
          swipe.set(0);
        }}
      />
      <div className="rail">
        {list.map(([name, type, img, desc], i) => (
          <button
            key={name}
            onClick={() => {
              swipe.set(i);
              show(true);
            }}
          >
            <div>
              <Photo id={img} alt={name} />
            </div>
            <span>
              <small>{type}</small>
              <b>{name}</b>
              {desc}
              <Expand />
            </span>
          </button>
        ))}
      </div>
      {open && (
        <Modal title={item[0]} close={() => show(false)}>
          <div className="lightbox" {...swipe.events}>
            <Photo id={item[2]} alt={item[0]} />
            {list.length > 1 && swipe.arrows}
          </div>
        </Modal>
      )}
    </section>
  );
}
export function Faq() {
  const [active, set] = useState(-1);
  return (
    <section className="pad split faq">
      <div>
        <Heading label="FAQ">Common questions.</Heading>
      </div>
      <div>
        {faq.map(([q, a], i) => (
          <div className="row" key={q}>
            <button
              aria-expanded={i === active}
              aria-controls={"answer" + i}
              onClick={() => set(i === active ? -1 : i)}
            >
              {q}
              <Plus />
            </button>
            <motion.div
              id={"answer" + i}
              initial={false}
              animate={{
                height: i === active ? "auto" : 0,
                opacity: i === active ? 1 : 0,
              }}
              aria-hidden={i !== active}
              transition={{ duration: timing.accordion }}
            >
              <p>{a}</p>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}
export function Enquiry() {
  const [link, set] = useState("");
  return (
    <form
      onInput={() => set("")}
      onSubmit={(e) => {
        e.preventDefault();
        const fields = new FormData(e.currentTarget);
        const text = Array.from(
          fields,
          ([k, v]) => k + ": " + String(v).trim(),
        ).join("\n");
        const url = wa(
          "Hello Info Security Solutions, I’d like a consultation.\n\n" + text,
        );
        const popup = window.open("about:blank", "_blank");
        if (popup) {
          popup.opener = null;
          popup.location.href = url;
        }
        set(url);
      }}
    >
      <label>
        Full Name
        <input
          required
          name="Full Name"
          autoComplete="name"
          pattern=".*\S.*"
          maxLength={90}
        />
      </label>
      <label>
        Phone Number
        <input
          required
          name="Phone Number"
          type="tel"
          autoComplete="tel"
          pattern="[+]?(?:[ ()\-]*[0-9]){7,15}"
          title="Enter 7 to 15 digits"
        />
      </label>
      <label>
        Location
        <input required name="Location" pattern=".*\S.*" maxLength={120} />
      </label>
      {[
        ["Required Service", ...services.map((s) => s[0]), "Help me choose"],
        ["Property Type", ...industries.map((p) => p[0]), "Other"],
      ].map(([n, ...opts]) => (
        <label key={n}>
          {n}
          <select name={n} defaultValue="" required>
            <option disabled value="">
              Select
            </option>
            {opts.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </label>
      ))}
      <label>
        Message
        <textarea
          name="Message"
          rows={3}
          maxLength={750}
          required
          onChange={(e) =>
            e.target.setCustomValidity(
              e.target.value.trim() ? "" : "Enter a message",
            )
          }
        />
      </label>
      <button className="btn">
        <WhatsAppIcon />
        Send Enquiry via WhatsApp
      </button>
      {link && (
        <a href={link} role="status">
          Review and send in WhatsApp ↗
        </a>
      )}
    </form>
  );
}
