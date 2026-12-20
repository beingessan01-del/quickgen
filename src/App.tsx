import { FormEvent, ReactNode, useMemo, useState } from "react";
import logo from "./assets/qgt/logo.png";
import glasses from "./assets/qgt/glasses.webp";
import drone from "./assets/qgt/drone.webp";
import pulse from "./assets/qgt/pulse.webp";
import productBox from "./assets/qgt/box.webp";
import phoneCase from "./assets/qgt/iphone_case.webp";
import headset from "./assets/qgt/headset.webp";
import featured from "./assets/qgt/home/HEADLAMPS.webp";
import projectOne from "./assets/qgt/home/slider_1.webp";
import projectTwo from "./assets/qgt/home/slider_2.webp";
import projectThree from "./assets/qgt/home/slider_3.webp";
import projectFour from "./assets/qgt/home/slider_4.webp";
import bms from "./assets/qgt/home/bms.webp";
import eme from "./assets/qgt/home/eme.png";
import usairem from "./assets/qgt/team/usairem.png";
import qalab from "./assets/qgt/team/qalab.png";
import contactHero from "./assets/qgt/contact/contact.webp";
import docOne from "./assets/qgt/docs/1.png";
import docTwo from "./assets/qgt/docs/2.png";
import docThree from "./assets/qgt/docs/3.webp";
import docFour from "./assets/qgt/docs/4.png";
import clientOne from "./assets/qgt/clients/1.png";
import clientTwo from "./assets/qgt/clients/2.png";
import clientThree from "./assets/qgt/clients/3.png";
import clientFour from "./assets/qgt/clients/4.png";
import clientFive from "./assets/qgt/clients/5.png";
import clientSix from "./assets/qgt/clients/6.png";
import clientSeven from "./assets/qgt/clients/7.png";
import clientEight from "./assets/qgt/clients/8.png";
import clientNine from "./assets/qgt/clients/9.png";
import clientTen from "./assets/qgt/clients/10.png";

type Page = "home" | "contact";
type ChatScreen = "chat" | "brief";
type DetailKey =
  | "productName"
  | "description"
  | "purpose"
  | "users"
  | "features"
  | "stage"
  | "budget"
  | "timeline";
type Details = Record<DetailKey, string>;
type Message = { id: number; role: "ai" | "user"; text: string };

const services = [
  ["All Services", "#disciplines"],
  ["Hire Hardware Engineers", "#disciplines"],
  ["PCB Design", "#disciplines"],
  ["Embedded Firmware", "#disciplines"],
  ["IoT Product Development", "#disciplines"],
  ["Wearable Devices", "#disciplines"],
  ["Medical Wearables", "#disciplines"],
  ["BMS and Power Electronics", "#disciplines"],
  ["Drones and Robotics", "#disciplines"],
  ["Prototype to Production", "#disciplines"],
  ["AI Hardware Development", "#disciplines"],
  ["Consumer Electronics Design", "#disciplines"],
];

const products = [
  ["QGT Build", "https://qgtbuild.com"],
  ["QuickComm", "https://quickcomm.ae"],
  ["Scentix", "https://scentix.co"],
  ["QuickCart", "#work"],
  ["QTrack", "#work"],
  ["QSense", "#work"],
  ["Quick3DPrint", "https://quick3dp.com"],
];

const heroProducts = [
  { src: glasses, alt: "Smart audio glasses" },
  { src: drone, alt: "Multi-rotor drone" },
  { src: pulse, alt: "EDA wearable wristband" },
  { src: productBox, alt: "Compact IoT wearable" },
  { src: phoneCase, alt: "Smart phone case" },
  { src: headset, alt: "Communications headset" },
];

const clients = [
  clientOne,
  clientTwo,
  clientThree,
  clientFour,
  clientFive,
  clientSix,
  clientSeven,
  clientEight,
  clientNine,
  clientTen,
];

const starters = [
  "Help me develop a product",
  "Find the right engineering services",
  "Explore previous projects",
  "Prepare my project requirements",
];

const samples = [
  "I want to develop a smart ring that tracks sleep and heart rate.",
  "Help users understand their sleep quality and daily recovery.",
  "Health-conscious adults and amateur athletes.",
  "Sleep tracking, heart rate, temperature, BLE and a mobile app.",
  "Idea stage with some early sketches.",
  "$25k–$40k, ideally a prototype in 5 months.",
];

const initialDetails: Details = {
  productName: "RestRing",
  description:
    "A compact smart ring that tracks sleep, heart rate and recovery signals, then turns the data into practical insights in a companion app.",
  purpose: "Help users understand their sleep quality and daily recovery.",
  users: "Health-conscious adults and amateur athletes.",
  features:
    "Sleep tracking, heart-rate sensing, skin temperature, motion sensing, Bluetooth Low Energy and a companion mobile app.",
  stage: "Idea",
  budget: "$25k–$40k",
  timeline: "Working prototype in approximately 5 months",
};

function Icon({
  name,
  size = 18,
  className = "",
}: {
  name:
    | "arrow"
    | "bot"
    | "check"
    | "chevron"
    | "close"
    | "edit"
    | "menu"
    | "minus"
    | "phone"
    | "plus"
    | "send"
    | "upload";
  size?: number;
  className?: string;
}) {
  const paths: Record<string, ReactNode> = {
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    bot: (
      <>
        <rect x="5" y="7" width="14" height="11" rx="3" />
        <path d="M12 3v4M8 12h.01M16 12h.01M8 18v2M16 18v2" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m8 10 4 4 4-4" />,
    close: (
      <>
        <path d="m6 6 12 12" />
        <path d="m18 6-12 12" />
      </>
    ),
    edit: (
      <>
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z" />
      </>
    ),
    menu: (
      <>
        <path d="M4 7h16M4 12h16M4 17h16" />
      </>
    ),
    minus: <path d="M5 12h14" />,
    phone: (
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.4 1.8.6 2.8.7a2 2 0 0 1 1.7 2.1Z" />
    ),
    plus: <path d="M12 5v14M5 12h14" />,
    send: (
      <>
        <path d="m22 2-7 20-4-9-9-4Z" />
        <path d="M22 2 11 13" />
      </>
    ),
    upload: (
      <>
        <path d="M12 16V4m0 0L7 9m5-5 5 5" />
        <path d="M5 15v4h14v-4" />
      </>
    ),
  };
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height={size}
      viewBox="0 0 24 24"
      width={size}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
    >
      {paths[name]}
    </svg>
  );
}

function Dropdown({
  label,
  children,
  wide = false,
}: {
  label: string;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <div className="nav-dropdown group relative">
      <button className="nav-link flex items-center gap-1.5">
        {label} <Icon name="chevron" size={13} />
      </button>
      <div className={`dropdown-panel ${wide ? "dropdown-panel--wide" : ""}`}>{children}</div>
    </div>
  );
}

function Header({ navigate }: { navigate: (page: Page) => void }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <header className="site-header">
      <button aria-label="QuickGenTech home" onClick={() => navigate("home")} className="shrink-0">
        <img src={logo} alt="QGT" className="h-[58px] w-[58px] rounded-full object-contain" />
      </button>
      <nav aria-label="Primary navigation" className="desktop-nav">
        {["About", "Work", "Process", "Careers"].map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} className="nav-link">
            {item}
          </a>
        ))}
        <Dropdown label="Services" wide>
          <div className="grid grid-cols-[1.35fr_.8fr] gap-7">
            <div>
              <p className="dropdown-label">Services</p>
              <div className="grid grid-cols-2 gap-x-6">
                {services.map(([label, href]) => (
                  <a key={label} href={href} className="dropdown-link">
                    {label}
                  </a>
                ))}
              </div>
            </div>
            <div className="border-l border-white/10 pl-6">
              <p className="dropdown-label">Locations &amp; guides</p>
              {["Hardware Development Dubai", "Hardware MVP for Startups", "Guides", "FAQ"].map(
                (item) => (
                  <a key={item} href={item === "FAQ" ? "#faq" : "#about"} className="dropdown-link">
                    {item}
                  </a>
                ),
              )}
            </div>
          </div>
        </Dropdown>
        <Dropdown label="Products">
          <p className="dropdown-label">Products</p>
          {products.map(([label, href]) => (
            <a key={label} href={href} className="dropdown-link">
              {label}
            </a>
          ))}
        </Dropdown>
        <a href="https://qgtbuild.com" className="nav-link">
          QGT Build
        </a>
        <button onClick={() => navigate("contact")} className="header-cta">
          Book Free Call
        </button>
      </nav>
      <button
        className="mobile-menu-button"
        aria-label={mobileOpen ? "Close menu" : "Open menu"}
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        <Icon name={mobileOpen ? "close" : "menu"} size={25} />
      </button>
      {mobileOpen && (
        <div className="mobile-menu">
          {["About", "Work", "Process", "Careers", "Services", "Products", "QGT Build"].map(
            (item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMobileOpen(false)}>
                {item}
              </a>
            ),
          )}
          <button
            onClick={() => {
              navigate("contact");
              setMobileOpen(false);
            }}
          >
            Book Free Call
          </button>
        </div>
      )}
    </header>
  );
}

function Hero({ navigate }: { navigate: (page: Page) => void }) {
  return (
    <section className="hero-section">
      <div className="hero-marquee" aria-hidden="true">
        <div className="hero-marquee-inner">
          {[...heroProducts, ...heroProducts].map((product, index) => (
            <article className="product-card" key={`${product.alt}-${index}`}>
              <img src={product.src} alt="" />
            </article>
          ))}
        </div>
      </div>
      <div className="hero-shade absolute inset-0" />
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-8 text-center">
        <h1 className="hero-title">
          Build for Real<span className="text-[#ef4045]">.</span>
        </h1>
        <button onClick={() => navigate("contact")} className="discovery-button mt-8">
          Book Your Free Discovery Call <Icon name="arrow" size={17} />
        </button>
      </div>
      <p className="absolute bottom-10 left-1/2 z-10 w-full max-w-2xl -translate-x-1/2 px-6 text-center text-lg font-bold text-zinc-200">
        We turn what exists in your mind into what exists in the market.
      </p>
    </section>
  );
}

function SectionHeading({
  eyebrow,
  children,
  light = false,
}: {
  eyebrow?: string;
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <div className="reveal">
      {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
      <h2 className={`section-title ${light ? "text-white" : "text-zinc-950"}`}>{children}</h2>
    </div>
  );
}

function Homepage({ navigate }: { navigate: (page: Page) => void }) {
  const [openFaq, setOpenFaq] = useState(0);
  const faqs = [
    [
      "What does Quickgen do?",
      "Quickgen Technologies is a Dubai-based hardware product development company that builds wearables, IoT devices and AI-powered hardware, from idea to working prototype, with hardware and AI engineered in-house.",
    ],
    [
      "Where is Quickgen based?",
      "Quickgen is headquartered in Dubai Silicon Oasis, with a global engineering team and offices in Islamabad, Austin and Toowoomba.",
    ],
    [
      "Can Quickgen take a product into manufacturing?",
      "Yes. We plan for manufacturing from the start with DFM reviews, supplier sourcing, PCB assembly, injection moulding and final assembly support.",
    ],
    [
      "Who owns the intellectual property?",
      "You do. We transfer 100% of the IP to you on delivery, together with manufacturing-ready documentation.",
    ],
  ];
  return (
    <main className="bg-white">
      <div className="relative bg-[#080808]">
        <Header navigate={navigate} />
        <Hero navigate={navigate} />
      </div>

      <section className="bg-black px-6 py-9 text-center text-lg leading-8 text-zinc-200">
        <p className="mx-auto max-w-4xl">
          Quickgen Technologies is a Dubai-based hardware product development company that builds
          wearables, IoT devices and AI-powered hardware, from idea to working prototype, with
          hardware and AI engineered in-house.
        </p>
      </section>

      <section className="site-section bg-white" id="work">
        <div className="site-container">
          <p className="mb-8 text-center text-xs font-semibold uppercase tracking-[0.3em] text-zinc-400">
            Featured project
          </p>
          <div className="featured-grid reveal">
            <div className="overflow-hidden rounded-[34px] bg-zinc-100">
              <img src={featured} alt="Quickgen hardware project" className="h-full w-full object-cover" />
            </div>
            <div className="flex flex-col justify-center px-4 py-10 lg:px-10">
              <SectionHeading>We transform your big ideas into a reality.</SectionHeading>
              <p className="section-copy mt-7">
                Our team has helped entrepreneurs, startups and established companies develop
                meaningful solutions for 8+ years: 150+ clients and 300+ projects so far. From
                concept to launch, we craft intuitive, scalable, and market-ready products.
              </p>
              <a href="#process" className="text-link mt-8">
                See our process <Icon name="arrow" size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="site-section bg-[#0a0a0a] text-white" id="disciplines">
        <div className="site-container">
          <SectionHeading light eyebrow="One integrated team">
            Every layer, Every discipline.
          </SectionHeading>
          <p className="mt-6 max-w-2xl text-base leading-7 text-zinc-400">
            A product is not just what you see. It is the board inside it, the code running on that
            board, and the system connecting it to the world.
          </p>
          <div className="mt-14 grid gap-px overflow-hidden rounded-[28px] bg-white/10 md:grid-cols-2 lg:grid-cols-4">
            {[
              ["01", "Design", "Industrial design, UX and mechanical enclosures."],
              ["02", "Engineering", "Electronics, PCB design and embedded firmware."],
              ["03", "Software", "Connected apps, cloud systems and AI integration."],
              ["04", "Manufacturing", "DFM, sourcing, prototyping and production."],
            ].map(([number, title, copy]) => (
              <article key={title} className="discipline-card">
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
          <a href="#process" className="text-link mt-9 text-white">
            How We Work <Icon name="arrow" size={16} />
          </a>
        </div>
      </section>

      <section className="site-section bg-[#f5f5f3]" id="testimonials">
        <div className="site-container max-w-5xl text-center">
          <p className="section-eyebrow">Our clients say it better</p>
          <blockquote className="mt-8 text-3xl font-semibold leading-tight tracking-[-0.035em] text-zinc-900 md:text-5xl">
            “Incredible experience. Fast, responsive, and the output was of extreme quality.”
          </blockquote>
          <p className="mt-8 text-sm font-semibold text-zinc-900">Verified product development client</p>
          <p className="mt-1 text-sm text-zinc-500">Hardware and embedded systems</p>
        </div>
      </section>

      <section className="site-section bg-white" id="process">
        <div className="site-container grid gap-12 lg:grid-cols-[1fr_.92fr] lg:items-center">
          <div>
            <SectionHeading eyebrow="The Quickgen Difference">
              The complete team. Without the layers.
            </SectionHeading>
            <p className="section-copy mt-7">
              You work directly with seasoned designers, engineers, and researchers who stay
              involved from kickoff to launch. The result is a focused, professional team:
              responsive, efficient, and strategically aligned.
            </p>
            <a href="#disciplines" className="text-link mt-8">
              Explore Services <Icon name="arrow" size={16} />
            </a>
          </div>
          <div className="grid grid-cols-2 gap-4 reveal">
            <img src={bms} alt="Battery management system" className="h-72 w-full rounded-[28px] bg-zinc-100 object-contain p-5" />
            <img src={eme} alt="Quickgen electronics engineering" className="mt-14 h-72 w-full rounded-[28px] bg-zinc-100 object-cover" />
          </div>
        </div>
      </section>

      <section className="site-section bg-black text-white">
        <div className="site-container">
          <div className="grid gap-5 md:grid-cols-2">
            {[
              ["HEALTH TECH", "Pulse – EDA Sensor", projectOne],
              ["EV & POWER", "OSmart BMS for EV", projectTwo],
              ["WEARABLE", "AI Pendant", projectThree],
              ["ROBOTICS", "Waypoint Guided VTAMP UGV", projectFour],
            ].map(([tag, title, image]) => (
              <a href="#work" key={String(title)} className="portfolio-card">
                <img src={String(image)} alt={String(title)} />
                <div>
                  <p>{tag}</p>
                  <h3>{title}</h3>
                </div>
              </a>
            ))}
          </div>
          <a href="#work" className="text-link mt-9 text-white">
            View All Work <Icon name="arrow" size={16} />
          </a>
        </div>
      </section>

      <section className="bg-[#ef4045] px-6 py-16 text-white">
        <div className="site-container grid grid-cols-2 gap-8 md:grid-cols-4">
          {[["150+", "Clients"], ["300+", "Projects"], ["5", "Continents"], ["35+", "Product launches"]].map(
            ([number, label]) => (
              <div key={label} className="text-center">
                <p className="text-5xl font-black tracking-[-0.06em] md:text-7xl">{number}</p>
                <p className="mt-2 text-sm font-semibold">{label}</p>
              </div>
            ),
          )}
        </div>
      </section>

      <section className="site-section bg-white">
        <div className="site-container">
          <SectionHeading>Numbers talk. We let them.</SectionHeading>
          <p className="section-copy mt-6 max-w-3xl">
            We&apos;re proud to have worked with visionary startups and organizations across a
            range of industries, with work recognized for pushing the boundaries of engineering
            and design excellence.
          </p>
          <div className="mt-14 grid grid-cols-3 items-center gap-8 md:grid-cols-5">
            {clients.map((client, index) => (
              <div key={client} className="flex h-20 items-center justify-center grayscale transition hover:grayscale-0">
                <img src={client} alt={`Quickgen client ${index + 1}`} className="max-h-14 max-w-[130px] object-contain" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section border-y border-zinc-200 bg-[#f7f7f5]" id="about">
        <div className="site-container max-w-4xl">
          <SectionHeading eyebrow="About us">About Quickgen</SectionHeading>
          <p className="mt-7 text-xl leading-9 text-zinc-600">
            Quickgen Technologies is a multinational hardware product development company
            headquartered in Dubai Silicon Oasis. It designs wearables, IoT and tracking devices,
            consumer electronics and health devices, with electronics, firmware, mechanical
            design, companion apps and AI all built by one in-house team.
          </p>
          <a href="#about" className="text-link mt-8">
            More about Quickgen <Icon name="arrow" size={16} />
          </a>
        </div>
      </section>

      <section className="site-section bg-white">
        <div className="site-container">
          <SectionHeading>Our build philosophy.</SectionHeading>
          <p className="section-copy mt-5">From first schematic to global launch.</p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Product Brochure", docOne],
              ["Hardware Brochure", docTwo],
              ["Software Brochure", docThree],
              ["Medical Product Design", docFour],
            ].map(([title, image]) => (
              <article key={String(title)} className="brochure-card">
                <img src={String(image)} alt="" />
                <h3>{title}</h3>
                <span>Download PDF ↗</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section bg-black text-white">
        <div className="site-container">
          <SectionHeading light>Meet the founders.</SectionHeading>
          <p className="mt-5 text-zinc-400">Hands-on from the first idea to the final launch.</p>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {[
              ["Usairem Alamgeer", "Founder & CEO", "The one who keeps us all pointed at the big picture.", usairem],
              ["Qalab Hassnain Agha", "Co-founder & CTO", "Builds the tech that brings every idea to life.", qalab],
            ].map(([name, role, copy, image]) => (
              <article key={String(name)} className="founder-card">
                <img src={String(image)} alt={String(name)} />
                <div>
                  <h3>{name}</h3>
                  <p className="text-[#ef4045]">{role}</p>
                  <p className="mt-3 text-zinc-400">{copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section bg-white" id="faq">
        <div className="site-container grid gap-12 lg:grid-cols-[.75fr_1.25fr]">
          <SectionHeading>Frequently asked questions</SectionHeading>
          <div className="divide-y divide-zinc-200 border-y border-zinc-200">
            {faqs.map(([question, answer], index) => (
              <div key={question}>
                <button
                  className="flex w-full items-center justify-between py-6 text-left text-lg font-semibold text-zinc-950"
                  onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                  aria-expanded={openFaq === index}
                >
                  {question}
                  <Icon name={openFaq === index ? "minus" : "plus"} size={19} />
                </button>
                {openFaq === index && (
                  <p className="max-w-2xl pb-6 text-sm leading-7 text-zinc-500">{answer}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCta navigate={navigate} />
      <Footer navigate={navigate} />
    </main>
  );
}

function FinalCta({ navigate }: { navigate: (page: Page) => void }) {
  return (
    <section className="bg-[#ef4045] px-6 py-20 text-center text-white md:py-28">
      <h2 className="text-5xl font-black tracking-[-0.055em] md:text-7xl">
        Let&apos;s build what&apos;s next.
      </h2>
      <button onClick={() => navigate("contact")} className="mt-8 inline-flex items-center gap-3 rounded bg-black px-8 py-4 text-sm font-bold">
        Book Your Free Discovery Call <Icon name="arrow" size={16} />
      </button>
    </section>
  );
}

function Footer({ navigate }: { navigate: (page: Page) => void }) {
  const offices = [
    ["U.S.A Office", "Austin, Texas", "+1 917 730 3965", "Suite 100, 5900 Balcones Drive"],
    ["Australia Office", "Toowoomba, Queensland", "+61 431 816 698", "Suite 96, 58–62 Water Street"],
    ["Pakistan Office", "Islamabad", "+92 335 5367422", "Office 3405-3406, NSTP, H-12"],
    ["UAE Office", "Dubai Silicon Oasis", "+971 50 561 0698", "Quickgen Technologies FZCO, Dubai"],
  ];
  return (
    <footer className="bg-black px-6 pb-8 pt-16 text-white">
      <div className="site-container">
        <div className="grid gap-8 border-b border-white/15 pb-14 md:grid-cols-2 lg:grid-cols-4">
          {offices.map(([office, city, phone, address]) => (
            <div key={office}>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-zinc-500">{office}</p>
              <p className="mt-4 font-semibold">{city}</p>
              <p className="mt-2 text-sm text-zinc-400">{phone}</p>
              <p className="mt-1 text-sm text-zinc-400">support@quickgentech.com</p>
              <p className="mt-3 max-w-[220px] text-xs leading-5 text-zinc-600">{address}</p>
            </div>
          ))}
        </div>
        <div className="grid gap-10 py-12 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <img src={logo} alt="Quickgen" className="h-16 w-16 rounded-full" />
            <p className="mt-5 max-w-sm text-sm leading-6 text-zinc-500">
              Hardware product development, from idea to working prototype.
            </p>
          </div>
          <div>
            <p className="footer-label">Company</p>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-zinc-400">
              {["Home", "About", "Leadership", "Awards", "Guides", "Work", "Process", "Careers"].map(
                (link) => (
                  <a key={link} href={`#${link.toLowerCase()}`}>{link}</a>
                ),
              )}
            </div>
          </div>
          <div>
            <p className="footer-label">Contact</p>
            <button className="mt-4 text-sm text-zinc-400 hover:text-white" onClick={() => navigate("contact")}>
              Start a project →
            </button>
            <p className="mt-4 text-sm text-zinc-400">LinkedIn ↗</p>
          </div>
        </div>
        <p className="border-t border-white/10 pt-7 text-xs text-zinc-600">
          © {new Date().getFullYear()} Quickgen Technologies. Standalone AI feature demonstration.
        </p>
      </div>
    </footer>
  );
}

const contactServices = [
  "Electronics Design",
  "CAD / Mechanical Enclosure Design",
  "Prototype Services",
  "Software Development",
  "App Development",
  "AI Agents",
];
const budgets = ["Under $5k", "$5k–$15k", "$15k–$25k", "$25k–$40k", "$40k+"];
const stages = ["Idea", "MVP", "Prototype v1", "GTM"];

function ContactPage({
  navigate,
  prefill,
}: {
  navigate: (page: Page) => void;
  prefill: Details | null;
}) {
  const [selectedServices, setSelectedServices] = useState<string[]>(
    prefill ? ["Electronics Design", "Prototype Services", "App Development"] : [],
  );
  const [budget, setBudget] = useState(prefill?.budget.includes("25") ? "$25k–$40k" : "");
  const [stage, setStage] = useState(
    prefill ? stages.find((item) => prefill.stage.toLowerCase().includes(item.toLowerCase())) || "Idea" : "",
  );
  const [details, setDetails] = useState(
    prefill
      ? `${prefill.description}\n\nPurpose: ${prefill.purpose}\nTarget users: ${prefill.users}\nRequired features: ${prefill.features}\nTarget timeline: ${prefill.timeline}`
      : "",
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const toggleService = (service: string) =>
    setSelectedServices((items) =>
      items.includes(service) ? items.filter((item) => item !== service) : [...items, service],
    );

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const next = [];
    if (!name.trim()) next.push("name");
    if (!/^\S+@\S+\.\S+$/.test(email)) next.push("email");
    if (!details.trim()) next.push("details");
    if (!consent) next.push("consent");
    setErrors(next);
    if (!next.length) setSubmitted(true);
  };

  return (
    <main className="bg-white">
      <div className="relative bg-black">
        <Header navigate={navigate} />
        <div className="h-[46vh] min-h-[390px] overflow-hidden pt-[88px] sm:h-[65vh]">
          <img src={contactHero} alt="Quickgen office" className="h-full w-full object-cover object-center" />
        </div>
      </div>
      <section className="bg-white px-4 py-14 sm:px-6 lg:py-20">
        {submitted ? (
          <div className="mx-auto max-w-2xl py-24 text-center">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#ef4045] text-white">
              <Icon name="check" size={30} />
            </span>
            <p className="section-eyebrow mt-7">Demonstration complete</p>
            <h1 className="mt-3 text-4xl font-black tracking-[-0.05em] text-zinc-950 sm:text-6xl">
              Inquiry prepared<span className="text-[#ef4045]">.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-lg text-base leading-7 text-zinc-500">
              No customer data was sent. In the live experience, the QGT team would review your
              project and reply with the right next steps.
            </p>
            <button onClick={() => navigate("home")} className="contact-submit mt-8">
              Return to homepage <Icon name="arrow" size={16} />
            </button>
          </div>
        ) : (
          <>
            <div className="mx-auto max-w-2xl text-center">
              <p className="section-eyebrow">Contact Quickgen about your hardware product</p>
              <h1 className="mt-3 text-4xl font-black tracking-[-0.05em] text-zinc-950 sm:text-6xl">
                Tell us what you need<span className="text-[#ef4045]">.</span>
              </h1>
              <p className="mt-6 text-sm leading-7 text-zinc-500 sm:text-base">
                Pick the services you&apos;re interested in and add a few details about the project.
                We&apos;ll reply with the right next steps, quote, and timeline.
              </p>
              {prefill && (
                <div className="ai-prefill-note">
                  <Icon name="bot" size={17} />
                  QGT AI prefilled your project details. Review and edit anything below.
                </div>
              )}
            </div>
            <form className="mx-auto mt-10 max-w-2xl space-y-6 sm:mt-12" onSubmit={submit} noValidate>
              <fieldset className={`contact-fieldset ${prefill ? "ai-prefilled" : ""}`}>
                <legend className="sr-only">Services you need</legend>
                <p className="text-base font-semibold text-zinc-950">Which services do you need?</p>
                <p className="mt-1 text-sm text-zinc-400">Select one or more.</p>
                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  {contactServices.map((service) => {
                    const selected = selectedServices.includes(service);
                    return (
                      <button
                        type="button"
                        key={service}
                        aria-pressed={selected}
                        onClick={() => toggleService(service)}
                        className={`contact-option ${selected ? "contact-option--selected" : ""}`}
                      >
                        {service}
                        <span>{selected && <Icon name="check" size={12} />}</span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>
              <div className={`space-y-3 ${prefill && budget ? "ai-prefilled-inline" : ""}`}>
                <p className="text-base font-semibold text-zinc-950">Budget range (Optional)</p>
                <p className="text-sm text-zinc-400">This helps us shape scope and pricing.</p>
                <div className="flex flex-wrap gap-2">
                  {budgets.map((item) => (
                    <button type="button" key={item} onClick={() => setBudget(item)} className={`contact-pill ${budget === item ? "contact-pill--selected" : ""}`}>
                      {item}
                    </button>
                  ))}
                </div>
              </div>
              <div className={`space-y-3 ${prefill ? "ai-prefilled-inline" : ""}`}>
                <p className="text-base font-semibold text-zinc-950">Stage of your product</p>
                <div className="flex flex-wrap gap-2">
                  {stages.map((item) => (
                    <button type="button" key={item} onClick={() => setStage(item)} className={`contact-pill ${stage === item ? "contact-pill--selected" : ""}`}>
                      {item}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name" className={`contact-input ${errors.includes("name") ? "contact-input--error" : ""}`} />
                <input value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Your email" type="email" className={`contact-input ${errors.includes("email") ? "contact-input--error" : ""}`} />
              </div>
              <textarea value={details} onChange={(event) => setDetails(event.target.value)} placeholder="Project details" className={`contact-input min-h-40 resize-y py-4 ${prefill ? "ai-prefilled-input" : ""} ${errors.includes("details") ? "contact-input--error" : ""}`} />
              <label className="upload-field">
                <Icon name="upload" size={22} />
                <span>
                  <strong>Upload reference document</strong>
                  <small>Upload PDFs, Word docs, or images.</small>
                </span>
                <input type="file" className="sr-only" />
              </label>
              <label className="flex items-start gap-3 text-sm leading-6 text-zinc-500">
                <input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} className="mt-1 h-4 w-4 accent-[#ef4045]" />
                I consent to Quickgen contacting me about this project. This prototype does not send actual customer data.
              </label>
              {errors.length > 0 && <p className="text-sm text-[#c0392b]">Please complete the required name, email, project details and consent fields.</p>}
              <button className="contact-submit" type="submit">
                Submit <Icon name="arrow" size={16} />
              </button>
            </form>
          </>
        )}
      </section>
      <Footer navigate={navigate} />
    </main>
  );
}

function Progress({ step }: { step: number }) {
  const complete = Math.min(Math.max(step - 1, 0), 5);
  return (
    <div className="border-b border-white/8 bg-[#151515] px-5 py-3">
      <div className="mb-2 flex items-center justify-between text-[11px]">
        <span className="font-semibold text-zinc-300">Project requirements</span>
        <span className="text-zinc-500">{complete} of 5 required details</span>
      </div>
      <div className="flex gap-1.5">
        {[0, 1, 2, 3, 4].map((item) => (
          <span key={item} className={`h-1 flex-1 rounded-full ${item < complete ? "bg-[#ef4045]" : "bg-white/10"}`} />
        ))}
      </div>
    </div>
  );
}

function ChatHeader({ onClose, onMinimize }: { onClose: () => void; onMinimize: () => void }) {
  return (
    <div className="flex h-[70px] shrink-0 items-center border-b border-white/10 px-5">
      <img src={logo} alt="" className="h-9 w-9 rounded-full" />
      <div className="ml-3">
        <h2 className="text-sm font-semibold text-white">QGT AI Consultant</h2>
        <p className="mt-0.5 text-[11px] text-zinc-500">Product development assistant</p>
      </div>
      <div className="ml-auto flex gap-1">
        <button className="icon-button" aria-label="Minimize chat" onClick={onMinimize}><Icon name="minus" size={17} /></button>
        <button className="icon-button" aria-label="Close chat" onClick={onClose}><Icon name="close" size={17} /></button>
      </div>
    </div>
  );
}

function Welcome({ onStart }: { onStart: (starter: string) => void }) {
  return (
    <div className="chat-scroll flex-1 overflow-y-auto px-5 py-5">
      <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-xl bg-[#ef4045]"><Icon name="bot" size={20} /></div>
      <h3 className="text-[22px] font-semibold leading-[1.18] tracking-[-0.025em]">
        Have a product idea? Let&apos;s figure out what it takes to build it.
      </h3>
      <p className="mt-3 text-[12px] leading-5 text-zinc-400">
        Answer a few focused questions and I&apos;ll prepare a preliminary brief for QGT&apos;s engineering team.
      </p>
      <p className="mb-3 mt-6 text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-500">Start here</p>
      <div className="space-y-2">
        {starters.map((starter) => (
          <button key={starter} onClick={() => onStart(starter)} className="chat-action">
            {starter}<Icon name="arrow" size={14} />
          </button>
        ))}
      </div>
    </div>
  );
}

function ServiceCards() {
  return (
    <div className="space-y-2">
      {[
        ["Wearable Devices", "Miniaturized sensors, low-power electronics and industrial design."],
        ["PCB Design", "A compact custom board designed around the ring's power and sensing needs."],
        ["Embedded Firmware", "Reliable sensor capture, BLE connectivity and battery optimization."],
        ["Prototype Services", "Build and validate fit, sensing and real-world performance."],
      ].map(([title, copy]) => (
        <a key={title} href="#disciplines" className="service-result">
          <span><Icon name="check" size={12} /></span>
          <div><p>{title}</p><small>{copy}</small></div>
          <Icon name="arrow" size={13} className="ml-auto shrink-0 text-zinc-600" />
        </a>
      ))}
    </div>
  );
}

function Consultation({
  step,
  messages,
  onSend,
  onGenerate,
}: {
  step: number;
  messages: Message[];
  onSend: (message: string) => void;
  onGenerate: () => void;
}) {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const send = (text: string) => {
    if (!text.trim()) {
      setError("Enter a short answer so I can continue.");
      return;
    }
    setError("");
    setLoading(true);
    window.setTimeout(() => {
      onSend(text.trim());
      setInput("");
      setLoading(false);
    }, 500);
  };
  const submit = (event: FormEvent) => {
    event.preventDefault();
    send(input);
  };
  return (
    <>
      <Progress step={step} />
      <div className="chat-scroll flex-1 space-y-3 overflow-y-auto px-4 py-4">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`chat-bubble ${message.role === "user" ? "chat-bubble--user" : ""}`}>{message.text}</div>
          </div>
        ))}
        {loading && (
          <div className="chat-bubble flex w-fit gap-1.5" aria-label="QGT AI is thinking">
            <i className="typing-dot" /><i className="typing-dot" /><i className="typing-dot" />
          </div>
        )}
        {step >= 6 && !loading && (
          <div className="rounded-2xl rounded-bl-[5px] bg-[#242424] p-3.5">
            <p className="mb-3 text-[12px] leading-5 text-zinc-200">These QGT services are likely relevant:</p>
            <ServiceCards />
            <p className="mt-3 text-[10px] leading-4 text-zinc-500">Preliminary guidance only. Final scope requires an engineering assessment.</p>
          </div>
        )}
        {step >= 6 && !loading && (
          <div className="rounded-2xl border border-[#ef4045]/25 bg-[#ef4045]/8 p-4">
            <p className="text-xs font-semibold">Required details complete</p>
            <p className="mt-1.5 text-[10px] leading-4 text-zinc-400">You can add budget and timeline below, or generate the brief now.</p>
            <button className="primary-button mt-3 w-full" onClick={onGenerate}>Generate Project Brief <Icon name="arrow" size={14} /></button>
          </div>
        )}
      </div>
      <div className="chat-composer">
        <button disabled={loading} onClick={() => send(samples[Math.min(Math.max(step - 1, 0), samples.length - 1)])} className="chat-sample">
          Try: {samples[Math.min(Math.max(step - 1, 0), samples.length - 1)]}
        </button>
        {error && <p className="mb-2 text-[10px] text-[#ef6569]">{error}</p>}
        <form onSubmit={submit} className="flex gap-2">
          <input value={input} disabled={loading} onChange={(event) => setInput(event.target.value)} aria-label="Message" placeholder="Type your answer..." className="chat-input" />
          <button aria-label="Send message" disabled={loading} className="chat-send"><Icon name="send" size={17} /></button>
        </form>
      </div>
    </>
  );
}

const detailLabels: Array<[DetailKey, string]> = [
  ["productName", "Product name"],
  ["description", "Product description"],
  ["purpose", "Intended purpose"],
  ["users", "Target users"],
  ["features", "Required features"],
  ["stage", "Development stage"],
  ["budget", "Optional budget"],
  ["timeline", "Optional timeline"],
];

function Brief({
  details,
  setDetails,
  onContinue,
}: {
  details: Details;
  setDetails: (details: Details) => void;
  onContinue: () => void;
}) {
  const [editing, setEditing] = useState(false);
  return (
    <div className="chat-scroll flex-1 overflow-y-auto px-5 py-5">
      <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#ef4045]">Preliminary · Subject to engineering review</p>
      <h3 className="mt-1.5 text-xl font-semibold tracking-[-0.03em]">Project brief</h3>
      <div className="mt-5 space-y-3">
        {detailLabels.map(([key, label]) => (
          <label key={key} className="block">
            <span className="brief-label">{label}</span>
            {editing ? (
              key === "description" || key === "features" ? (
                <textarea value={details[key]} onChange={(event) => setDetails({ ...details, [key]: event.target.value })} className="brief-input min-h-[66px] resize-none" />
              ) : (
                <input value={details[key]} onChange={(event) => setDetails({ ...details, [key]: event.target.value })} className="brief-input" />
              )
            ) : (
              <p className="brief-value">{details[key]}</p>
            )}
          </label>
        ))}
        <div>
          <span className="brief-label">Recommended engineering services</span>
          <div className="flex flex-wrap gap-1.5">
            {["Wearable Devices", "PCB Design", "Embedded Firmware", "Prototype Services"].map((service) => (
              <span key={service} className="brief-tag">{service}</span>
            ))}
          </div>
        </div>
      </div>
      <div className="sticky bottom-0 mt-5 grid grid-cols-[.9fr_1.1fr] gap-2 bg-[#171717] py-3">
        <button className="secondary-button" onClick={() => setEditing(!editing)}><Icon name={editing ? "check" : "edit"} size={14} />{editing ? "Save Brief" : "Edit Project Brief"}</button>
        <button className="primary-button" onClick={onContinue}>Continue to Inquiry</button>
      </div>
    </div>
  );
}

function Chatbot({
  onClose,
  onMinimize,
  onInquiry,
}: {
  onClose: () => void;
  onMinimize: () => void;
  onInquiry: (details: Details) => void;
}) {
  const [screen, setScreen] = useState<ChatScreen>("chat");
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [details, setDetails] = useState(initialDetails);
  const [messages, setMessages] = useState<Message[]>([]);

  const start = (starter: string) => {
    setStarted(true);
    setStep(1);
    setMessages([
      { id: 1, role: "user", text: starter },
      { id: 2, role: "ai", text: "Great — I’ll ask one question at a time. What product would you like to build?" },
    ]);
  };
  const responses = [
    "A smart ring combines sensing, low-power electronics and careful mechanical design. What should it help people accomplish?",
    "That is a clear purpose. Who are the main users you are designing it for?",
    "Understood. Which features are essential in the first version?",
    "Those features point to wearable PCB design, firmware and prototyping. What stage is the product at today?",
    "Thanks — I now have the required details. Do you have a target budget or timeline? This is optional.",
    "Helpful. I’ve included those targets in the preliminary scope.",
  ];
  const send = (text: string) => {
    const current = step;
    setMessages((items) => [
      ...items,
      { id: Date.now(), role: "user", text },
      { id: Date.now() + 1, role: "ai", text: responses[Math.min(current - 1, responses.length - 1)] },
    ]);
    setStep(Math.min(current + 1, 7));
  };
  return (
    <aside className="chat-panel" aria-label="QGT AI Consultant">
      <ChatHeader onClose={onClose} onMinimize={onMinimize} />
      {screen === "chat" && (!started ? <Welcome onStart={start} /> : <Consultation step={step} messages={messages} onSend={send} onGenerate={() => setScreen("brief")} />)}
      {screen === "brief" && <Brief details={details} setDetails={setDetails} onContinue={() => onInquiry(details)} />}
      <p className="chat-disclaimer">AI guidance requires professional engineering review.</p>
    </aside>
  );
}

export default function App() {
  const [page, setPage] = useState<Page>("home");
  const [chatOpen, setChatOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [prefill, setPrefill] = useState<Details | null>(null);
  const launcherLabel = useMemo(() => (chatOpen && minimized ? "Continue with QGT AI" : "Ask QGT AI"), [chatOpen, minimized]);

  const navigate = (next: Page) => {
    setPage(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const openChat = () => {
    setChatOpen(true);
    setMinimized(false);
  };
  const continueToInquiry = (details: Details) => {
    setPrefill(details);
    setChatOpen(false);
    navigate("contact");
  };

  return (
    <>
      {page === "home" ? <Homepage navigate={navigate} /> : <ContactPage navigate={navigate} prefill={prefill} />}
      {chatOpen && !minimized && <Chatbot onClose={() => setChatOpen(false)} onMinimize={() => setMinimized(true)} onInquiry={continueToInquiry} />}
      {(!chatOpen || minimized) && (
        <button className="ai-launcher" onClick={openChat}>
          <span><Icon name="bot" size={18} /></span>{launcherLabel}
        </button>
      )}
      <button aria-label="Call QuickGenTech" onClick={() => navigate("contact")} className="call-launcher"><Icon name="phone" size={22} /></button>
    </>
  );
}
