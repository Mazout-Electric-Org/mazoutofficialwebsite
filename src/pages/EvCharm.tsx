import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import EvcLayout, {
  BLOGS_PATH,
  CheckIcon,
  EMAIL,
  HOME_PATH,
  INSTAGRAM,
  Icon,
  InstagramIcon,
  PHONE,
  PHONE_LABEL,
  PlayIcon,
  WhatsAppIcon,
  useEvcLang,
  wa,
} from "./evcharm/EvcLayout";
import { POSTS, PostCard } from "./evcharm/posts";
import { useScrollToHash } from "./evcharm/useScrollToHash";

import hero from "@/assets/evcharm/hero.webp";
import serviceBuy from "@/assets/evcharm/service-buy.webp";
import serviceSell from "@/assets/evcharm/service-sell.webp";
import serviceBattery from "@/assets/evcharm/service-battery.webp";
import serviceTraining from "@/assets/evcharm/service-training.webp";
import wsShelves from "@/assets/evcharm/workshop-shelves.webp";
import wsLed from "@/assets/evcharm/workshop-led.webp";
import wsAxle from "@/assets/evcharm/workshop-axle.webp";
import wsCells from "@/assets/evcharm/workshop-cells.webp";
import wsScooter from "@/assets/evcharm/workshop-scooter.webp";
import cDevang from "@/assets/evcharm/clients/devang-solaar.webp";
import cEme from "@/assets/evcharm/clients/eme-school.webp";
import cEco from "@/assets/evcharm/clients/ecoconnect.webp";
import cEta from "@/assets/evcharm/clients/electronic-teaching-aids.webp";
import cSampoorn from "@/assets/evcharm/clients/sampoorn-ev.webp";
import cShreyansh from "@/assets/evcharm/clients/shreyansh.webp";
import cShubh from "@/assets/evcharm/clients/shubharambh.webp";
import cSwift from "@/assets/evcharm/clients/swiftvolt.webp";
import cVistar from "@/assets/evcharm/clients/vistar.webp";

// ================= EDIT THESE LINKS =================
const CONFIG = {
  youtubeVideoId: "ViiMWJyD8Vw", // https://youtube.com/shorts/ViiMWJyD8Vw
  refurbishReelUrl: "https://www.instagram.com/reel/Df9kbchqz8f/",
  googleReviewsUrl: "https://maps.app.goo.gl/hcpVGefcQAR1qCd76",
};
// ====================================================

const MAP_EMBED =
  "https://maps.google.com/maps?q=GGSIPU%20East%20Campus%2C%20Shahdara%2C%20Delhi%20110032&z=16&output=embed";

const FIXES = [
  ["fix1", "Battery not charging"],
  ["fix2", "Range has dropped"],
  ["fix3", "Scooter won't start"],
  ["fix4", "Motor noise or jerks"],
  ["fix5", "Controller or wiring fault"],
  ["fix6", "Charger problems"],
  ["fix7", "Brakes, tyres, lights"],
  ["fix8", "Get spares"],
];

const CLIENTS = [
  { name: "Devang Solaar", src: cDevang, w: 429, h: 140 },
  { name: "EME School, Vadodara", src: cEme, w: 133, h: 140 },
  { name: "Ecoconnect Services", src: cEco, w: 560, h: 113 },
  { name: "Electronic Teaching Aids", src: cEta, w: 275, h: 140 },
  { name: "Sampoorn EV", src: cSampoorn, w: 470, h: 140 },
  { name: "Shreyansh Enterprises", src: cShreyansh, w: 144, h: 140 },
  { name: "Shubharambh E-scooters", src: cShubh, w: 523, h: 140 },
  { name: "Swiftvolt Ventures", src: cSwift, w: 178, h: 140 },
  { name: "Vistar Tradelink", src: cVistar, w: 205, h: 140 },
];

const QUOTES = [
  { k: "q1", n: ["n1", "Himanshu"], r: ["r1", "EV owner"], p: ["p.delhi", "Delhi"], text: "“Normally technicians won't even touch an EV, and authorised service centres don't give any timeline. EV Charm really solves a big problem of getting my EV repaired on time.”" },
  { k: "q2", n: ["n2", "Gaurav"], r: ["r2", "ex-EV owner"], p: ["p.delhi", "Delhi"], text: "“I sold my Ampere Magnus with EV Charm. They dealt fairly and arranged same-day pickup. Happy with their service.”" },
  { k: "q3", n: ["n3", "Deepak"], r: ["r3", "EV dealer"], p: ["p.haryana", "Haryana"], text: "“I am able to offer quick service to my customers because of EV Charm.”" },
];

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: "EV Charm",
  description:
    "EV repair, refurbish, buy and sell for electric scooters in Shahdara, Delhi. A Mazout Electric venture.",
  url: "https://mazoutelectric.com/evcharm",
  telephone: PHONE,
  email: EMAIL,
  address: {
    "@type": "PostalAddress",
    streetAddress: "C-401, 4th floor, GGSIPU East Campus",
    addressLocality: "Shahdara, Delhi",
    postalCode: "110032",
    addressCountry: "IN",
  },
  openingHours: "Mo-Su 10:00-19:00",
  parentOrganization: { "@type": "Organization", name: "Mazout Electric", url: "https://mazoutelectric.com" },
  sameAs: [INSTAGRAM],
};

/* ---------- rewards (front end only — OTP + points still need a backend) ---------- */
const Rewards = ({ L }: { L: ReturnType<typeof useEvcLang> }) => {
  const { t, msg } = L;
  const [step, setStep] = useState<"phone" | "otp" | "dash">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [phoneErr, setPhoneErr] = useState(false);
  const [otpErr, setOtpErr] = useState(false);
  const [referred, setReferred] = useState(false);
  const points = 50;

  const sendOtp = () => {
    if (!/^[6-9]\d{9}$/.test(phone.trim())) return setPhoneErr(true);
    // TODO: send OTP via SMS from backend
    setPhoneErr(false);
    setStep("otp");
  };
  const verify = () => {
    // TODO: verify OTP with backend
    if (!/^\d{4}$/.test(otp.trim())) return setOtpErr(true);
    setOtpErr(false);
    setStep("dash");
  };
  const refer = () => {
    const link = `https://mazoutelectric.com${HOME_PATH}?ref=${phone.slice(-4)}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(msg("shareText") + link)}`, "_blank", "noopener");
    setReferred(true);
  };
  const logout = () => {
    setPhone("");
    setOtp("");
    setPhoneErr(false);
    setOtpErr(false);
    setReferred(false);
    setStep("phone");
  };

  const soonRow = (key: string, en: string, pts: number) => (
    <button disabled>
      <span>
        <span>{t(key, en)}</span>
        <span className="soon">{t("soon", "Coming soon")}</span>
      </span>
      <b>+{pts}</b>
    </button>
  );

  return (
    <div className="login-box" aria-live="polite">
      {step === "phone" && (
        <div>
          <h3>{t("login.h", "Log in or join")}</h3>
          <label htmlFor="evc-phone">{t("login.label", "Mobile number")}</label>
          <div className="phone-row">
            <span>+91</span>
            <input
              id="evc-phone"
              type="tel"
              inputMode="numeric"
              maxLength={10}
              placeholder={msg("phPhone")}
              autoComplete="tel-national"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendOtp()}
            />
          </div>
          <button className="btn btn-main full" onClick={sendOtp}>
            {t("otp.send", "Send OTP")}
          </button>
          <p className={`msg${phoneErr ? " err" : ""}`}>{phoneErr ? msg("errPhone") : ""}</p>
        </div>
      )}
      {step === "otp" && (
        <div>
          <h3>{t("otp.h", "Enter OTP")}</h3>
          <label htmlFor="evc-otp">
            <span>{t("otp.label", "Code sent to")}</span> <span>+91 {phone}</span>
          </label>
          <div className="phone-row">
            <input
              id="evc-otp"
              type="text"
              inputMode="numeric"
              maxLength={4}
              placeholder={msg("phOtp")}
              autoComplete="one-time-code"
              autoFocus
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && verify()}
            />
          </div>
          <button className="btn btn-main full" onClick={verify}>
            {t("verify", "Verify and log in")}
          </button>
          <p className={`msg${otpErr ? " err" : ""}`}>{otpErr ? msg("errOtp") : ""}</p>
        </div>
      )}
      {step === "dash" && (
        <div>
          <h3>{t("dash.h", "Your points")}</h3>
          <div className="balance">
            <span>{points}</span>
          </div>
          <div className="acts">
            <button onClick={refer}>
              <span>{t("act.refer", "Share my referral link")}</span>
              <b>+200</b>
            </button>
            {soonRow("e4", "Play the weekly EV quiz", 20)}
            {soonRow("e5", "Watch an EV tips video", 10)}
          </div>
          <p className="msg">{referred ? msg("referDone") : t("welcome", "Welcome! 50 joining points added.")}</p>
          <button className="btn btn-ghost" style={{ marginTop: ".8rem" }} onClick={logout}>
            {t("logout", "Log out")}
          </button>
        </div>
      )}
    </div>
  );
};

const EvCharm = () => {
  const L = useEvcLang();
  const { t, lang, withLang } = L;
  const hi = lang === "hi";
  useScrollToHash();

  const service = (img: string, alt: string, w: number, h: number, key: string, title: string, desc: string, link: ReactNode) => (
    <article className="service">
      <div className="card-img">
        <img src={img} alt={alt} width={w} height={h} loading="lazy" decoding="async" />
      </div>
      <div className="service-body">
        <h3>{t(`${key}.h`, title)}</h3>
        <p>{t(`${key}.p`, desc)}</p>
        {link}
      </div>
    </article>
  );

  const why = (icon: ReactNode, key: string, title: string, desc: ReactNode) => (
    <div>
      <h3>
        <Icon>{icon}</Icon>
        <span>{t(`${key}.h`, title)}</span>
      </h3>
      <p>{desc}</p>
    </div>
  );

  const earn = (key: string, en: string, pts: number, later = false) => (
    <li className={later ? "later" : undefined}>
      {later ? (
        <span>
          <span>{t(key, en)}</span>
          <span className="soon">{t("soon", "Coming soon")}</span>
        </span>
      ) : (
        <span>{t(key, en)}</span>
      )}
      <span className="pts">
        +{pts} <span>{t("pts", "points")}</span>
      </span>
    </li>
  );

  return (
    <EvcLayout page="home" lang={L}>
      <SEO
        title="EV Charm by Mazout Electric – EV repair, refurbish, buy & sell in Shahdara, Delhi"
        description="All EV parts repair and refurbish in Shahdara, Delhi. Sell your electric scooter or buy a refurbished one with warranty. Call or WhatsApp +91 8920114132."
        path={HOME_PATH}
        keywords="EV repair Delhi, electric scooter repair Shahdara, refurbished electric scooter, sell e-scooter, EV battery pack, EV Charm"
        jsonLd={localBusinessJsonLd}
      />

      {/* hero */}
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <h1>{t("hero.h1", "All EV parts repair and refurbish")}</h1>
            <p className="lead">
              {t(
                "hero.lead",
                "Fix your electric scooter, sell it at a fair price, or buy a refurbished one with a warranty just like a new vehicle. Let's celebrate EV ownership – we're here to remove all hurdles.",
              )}
            </p>
            <div className="actions">
              <a className="btn btn-main" href={wa("Hi EV Charm, I need help with my EV")} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon />
                <span>{t("btn.wa", "WhatsApp Us")}</span>
              </a>
              <a className="btn btn-ghost" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
                <InstagramIcon />
                <span>{t("btn.ig", "Instagram")}</span>
              </a>
            </div>
            <ul className="facts">
              {[
                ["fact1", "All brands of e-scooters"],
                ["fact2", "Transparent pricing"],
                ["fact3", "Shahdara, Delhi"],
              ].map(([k, en]) => (
                <li key={k}>
                  <CheckIcon />
                  <span>{t(k, en)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="hero-photo">
            <img
              src={hero}
              alt="Technician testing the battery wiring of an electric scooter with a multimeter"
              width={900}
              height={1125}
              {...{ fetchpriority: "high" }}
              decoding="async"
            />
            <div className="warranty-chip">
              <b>{hi ? "वारंटी" : "Warranty"}</b>
              {hi ? "हर रिफर्बिश्ड वाहन पर" : "on every refurbished vehicle"}
            </div>
          </div>
        </div>
      </section>

      {/* services */}
      <section id="services" className="soft">
        <div className="wrap">
          <div className="sec-head">
            <h2>{t("svc.h2", "What we do")}</h2>
            <p className="intro">{t("svc.intro", "Whatever your electric scooter needs, you'll find it here – under one roof.")}</p>
          </div>
          <article className="repair">
            <div className="video">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(CONFIG.youtubeVideoId)}`}
                title="EV Charm – repair and refurbish"
                allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            </div>
            <div className="repair-body">
              <h3>{t("repair.h3", "Repair & refurbish")}</h3>
              <p>{t("repair.p", "Bring any electric scooter or bike. We check it, tell you the problem and the price, then fix it.")}</p>
              <ul className="fixes">
                {FIXES.map(([k, en]) => (
                  <li key={k}>
                    <CheckIcon />
                    <span>{t(k, en)}</span>
                  </li>
                ))}
              </ul>
              <a className="btn btn-main" href={wa("Hi, I need help with my EV")} target="_blank" rel="noopener noreferrer">
                {t("btn.chat", "Chat on WhatsApp")}
              </a>
            </div>
          </article>
          <div className="services">
            {service(serviceBuy, "Refurbished black electric scooter in the EV Charm workshop", 720, 540, "s1", "Buy a refurbished scooter", "Checked, repaired and sold with a warranty. Choose the battery size you need.",
              <a className="link" href="#buy-sell">{t("s1.a", "How buying works")}</a>)}
            {service(serviceSell, "Old electric scooter before refurbishing", 685, 514, "s2", "Sell your scooter", "Free check-up and a fair price for your old electric two-wheeler.",
              <a className="link" href="#buy-sell">{t("s2.a", "How selling works")}</a>)}
            {service(serviceBattery, "Custom lithium battery packs built at EV Charm", 720, 540, "s3", "Custom battery packs", "New battery packs built for your vehicle, the range you want and your budget.",
              <a className="link" href={wa("Hi, I need a quote for a custom battery pack")} target="_blank" rel="noopener noreferrer">{t("s3.a", "Get a quote")}</a>)}
            {service(serviceTraining, "EV repair training batch with EV Charm trainers", 720, 540, "s4", "EV repair training", "Hands-on course to become an EV mechanic or start your own workshop.",
              <a className="link" href={wa("Hi, I want to know about EV repair training")} target="_blank" rel="noopener noreferrer">{t("s4.a", "Ask about the next batch")}</a>)}
          </div>
        </div>
      </section>

      {/* buy / sell */}
      <section id="buy-sell">
        <div className="wrap">
          <div className="sec-head">
            <h2>{t("bs.h2", "Buy or sell an e-scooter")}</h2>
            <p className="intro">{t("bs.intro", "Three simple steps either way. No middlemen, no running around.")}</p>
          </div>
          <div className="split">
            <div className="panel buy">
              <h3>{t("s1.h", "Buy a refurbished scooter")}</h3>
              <p>{t("buy.p", "Every scooter is checked and repaired before sale.")}</p>
              <ol className="steps">
                <li>
                  {hi ? (
                    <span>
                      <a href={wa("Hi, please share your refurbished scooter listings")} target="_blank" rel="noopener noreferrer">WhatsApp</a> या{" "}
                      <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Instagram</a> पर लिस्टिंग देखें।
                    </span>
                  ) : (
                    <span>
                      Check listings on{" "}
                      <a href={wa("Hi, please share your refurbished scooter listings")} target="_blank" rel="noopener noreferrer">WhatsApp</a> or{" "}
                      <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Instagram</a>.
                    </span>
                  )}
                </li>
                <li><span>{t("buy.2", "Take a test ride and pick your battery option.")}</span></li>
                <li><span>{t("buy.3", "Ride home with a warranty and service support.")}</span></li>
              </ol>
              <div className="panel-actions">
                <a className="btn btn-main" href={CONFIG.refurbishReelUrl} target="_blank" rel="noopener noreferrer">
                  <PlayIcon />
                  <span>{t("buy.reel", "Watch how we refurbish a scooter")}</span>
                </a>
              </div>
            </div>
            <div className="panel">
              <h3>{t("sell.h", "Sell your old scooter")}</h3>
              <p>{t("sell.p", "Working or not, we'll make you an offer.")}</p>
              <ol className="steps">
                <li><span>{t("sell.1", "Send us the model, year and a few photos on WhatsApp.")}</span></li>
                <li><span>{t("sell.2", "Bring it in for a free check-up.")}</span></li>
                <li><span>{t("sell.3", "Agree on the price and get paid.")}</span></li>
              </ol>
              <div className="panel-actions">
                <a className="btn btn-ghost" href={wa("Hi, I want to sell my electric scooter")} target="_blank" rel="noopener noreferrer">
                  {t("sell.btn", "Get a price on WhatsApp")}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* why */}
      <section id="why" className="soft">
        <div className="wrap">
          <div className="sec-head">
            <h2>{t("why.h2", "Why people choose EV Charm")}</h2>
          </div>
          <div className="why">
            {why(<><path d="M3 9.5 12 3l9 6.5V21H3z" /><path d="M9 21v-6h6v6" /></>, "w1", "Everything in one place",
              t("w1.p", "Repair, parts, batteries, buying and selling – one workshop for it all."))}
            {why(<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5z" />, "w2", "Trained technicians",
              t("w2.p", "We have trained technicians, so every EV is handled with care."))}
            {why(<><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" /><path d="m9 12 2 2 4-4" /></>, "w3", "Real warranty",
              t("w3.p", "Every refurbished vehicle comes with a written warranty."))}
            {why(<><circle cx="12" cy="12" r="9" /><path d="M15 9.5c-.5-1-1.6-1.5-3-1.5-1.7 0-3 .9-3 2s1.3 1.7 3 2 3 .9 3 2-1.3 2-3 2c-1.4 0-2.5-.5-3-1.5M12 6v2m0 8v2" /></>, "w4", "Transparent pricing",
              t("w4.p", "You know the cost before we start. No surprise bills."))}
            {why(<><circle cx="6" cy="17" r="3" /><circle cx="18" cy="17" r="3" /><path d="M9 17h6l-2-7h-3M14 7h3l1 3" /></>, "w5", "All brands",
              t("w5.p", "We work on most electric scooters and bikes on Indian roads."))}
            {why(<path d="M13 2 4 14h7l-1 8 9-12h-7z" />, "w6", "Backed by Mazout Electric",
              hi ? (
                <><Link to="/">Mazout Electric</Link> का हिस्सा, जो 4+ साल से EV टेक्नोलॉजी पर काम कर रही है।</>
              ) : (
                <>Part of <Link to="/">Mazout Electric</Link>, working on EV technologies for 4+ years.</>
              ))}
          </div>
        </div>
      </section>

      {/* rewards */}
      <section id="rewards">
        <div className="wrap rewards-grid">
          <div>
            <h2>{t("rw.h2", "EV Charm rewards")}</h2>
            <p className="intro">
              {t("rw.intro", "Collect points and use them for discounts on service, parts and accessories. All you need is your phone number.")}
            </p>
            <ul className="earn">
              {earn("e1", "Refer a friend who services or buys with us", 200)}
              {earn("e2", "Send a video review", 100)}
              {earn("e3", "Write a Google review", 50)}
              {earn("e4", "Play the weekly EV quiz", 20, true)}
              {earn("e5", "Watch an EV tips video", 10, true)}
            </ul>
            <p className="note">{t("rw.note", "100 points = ₹100 off your next bill.")}</p>
          </div>
          <Rewards L={L} />
        </div>
      </section>

      {/* blog teaser */}
      <section id="blog" className="soft">
        <div className="wrap">
          <div className="sec-head">
            <h2>{t("blog.h2", "From our blogs")}</h2>
            <p className="intro">{t("blog.intro", "Simple guides for EV owners.")}</p>
          </div>
          <div className="posts">
            {POSTS.slice(0, 3).map((p) => (
              <PostCard key={p.id} post={p} lang={L} />
            ))}
          </div>
          <div className="after">
            <Link className="btn btn-ghost" to={withLang(BLOGS_PATH)}>
              {t("blog.more", "Read more blogs")}
            </Link>
          </div>
        </div>
      </section>

      {/* clients + reviews */}
      <section id="reviews">
        <div className="wrap">
          <div className="sec-head">
            <h2>{t("tb.h2", "Trusted by")}</h2>
          </div>
          <div className="marquee" aria-label="Customer logos">
            <ul className="clients">
              {[...CLIENTS, ...CLIENTS].map((c, i) => {
                const dup = i >= CLIENTS.length;
                return (
                  <li className="client" key={i} aria-hidden={dup || undefined}>
                    <div className="client-logo">
                      <img src={c.src} alt={dup ? "" : `${c.name} logo`} width={c.w} height={c.h} loading="lazy" />
                    </div>
                    <span>{c.name}</span>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="sec-head" style={{ marginTop: "5rem" }}>
            <h2>{t("rv.h2", "What our customers say")}</h2>
          </div>
          <div className="quotes">
            {QUOTES.map((q) => (
              <blockquote key={q.k}>
                <p>{t(q.k, q.text)}</p>
                <footer>
                  <span className="avatar">
                    <svg viewBox="0 0 44 44" aria-hidden="true">
                      <circle cx="22" cy="17" r="8" fill="#9AA8A5" />
                      <path d="M7 40 c1.5 -9 8 -14 15 -14 s13.5 5 15 14" fill="#9AA8A5" />
                    </svg>
                  </span>
                  <span>
                    <b>
                      {t(q.n[0], q.n[1])}, {t(q.r[0], q.r[1])}
                    </b>
                    {t(q.p[0], q.p[1])}
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
          <p className="more">
            <a className="link" href={CONFIG.googleReviewsUrl} target="_blank" rel="noopener noreferrer">
              {t("rv.more", "Read more reviews on Google")}
            </a>
          </p>
        </div>
      </section>

      {/* gallery */}
      <section id="photos" className="soft">
        <div className="wrap">
          <div className="sec-head">
            <h2>{t("ph.h2", "Inside our workshop")}</h2>
          </div>
          <div className="gallery">
            <figure className="tall"><img src={wsShelves} alt="Shelves of EV motors, wheels, spares and test equipment" width={760} height={906} loading="lazy" decoding="async" /></figure>
            <figure><img src={wsLed} alt="EV Charm logo on an LED display panel" width={720} height={501} loading="lazy" decoding="async" /></figure>
            <figure><img src={wsAxle} alt="Rear axle and hub motor of a custom electric vehicle" width={720} height={478} loading="lazy" decoding="async" /></figure>
            <figure><img src={wsCells} alt="Lithium cell pack being assembled" width={720} height={478} loading="lazy" decoding="async" /></figure>
            <figure><img src={wsScooter} alt="Refurbished electric scooter ready for its owner" width={720} height={395} loading="lazy" decoding="async" /></figure>
          </div>
        </div>
      </section>

      {/* contact */}
      <section id="contact">
        <div className="wrap contact-grid">
          <div>
            <h2>{t("ct.h2", "Visit or call us")}</h2>
            <p className="intro" style={{ marginBottom: "2rem" }}>
              {t("ct.intro", "Walk in, call, or send your query on WhatsApp.")}
            </p>
            <ul className="clist">
              <li>
                <Icon><path d="M12 21s-7-6.1-7-12a7 7 0 0 1 14 0c0 5.9-7 12-7 12z" /><circle cx="12" cy="9" r="2.5" /></Icon>
                <div>
                  <b>{t("ct.workshop", "Workshop")}</b>
                  <span className="val">{t("ct.addr", "C-401, 4th floor, GGSIPU East Campus, Shahdara, Delhi 110032")}</span>
                  <br />
                  <a href={CONFIG.googleReviewsUrl} target="_blank" rel="noopener noreferrer">{t("ct.dir", "Get directions")}</a>
                </div>
              </li>
              <li>
                <Icon><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></Icon>
                <div>
                  <b>{t("ct.phone", "Phone & WhatsApp")}</b>
                  <a href={`tel:${PHONE}`}>{PHONE_LABEL}</a>
                </div>
              </li>
              <li>
                <Icon><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></Icon>
                <div>
                  <b>{t("ct.email", "Email")}</b>
                  <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                </div>
              </li>
              <li>
                <Icon><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Icon>
                <div>
                  <b>{t("ct.hours", "Opening hours")}</b>
                  <span className="val">
                    {t("ct.days", "Mon – Sun")}, {t("ct.time", "10 AM – 7 PM")}
                  </span>
                </div>
              </li>
            </ul>
            <div className="cta-row">
              <a className="btn btn-main" href={`tel:${PHONE}`}>{t("btn.call", "Call now")}</a>
              <a className="btn btn-ghost" href={wa()} target="_blank" rel="noopener noreferrer">{t("btn.wa", "WhatsApp Us")}</a>
            </div>
          </div>
          <div className="map">
            <iframe title="EV Charm location on Google Maps" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={MAP_EMBED} />
          </div>
        </div>
      </section>
    </EvcLayout>
  );
};

export default EvCharm;
