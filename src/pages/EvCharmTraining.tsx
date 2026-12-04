import type { ReactNode } from "react";
import SEO from "@/components/SEO";
import EvcLayout, {
  CheckIcon,
  EMAIL,
  Icon,
  MAPS_URL,
  MapEmbed,
  PHONE,
  PHONE_LABEL,
  WhatsAppIcon,
  useEvcLang,
  wa,
} from "./evcharm/EvcLayout";
import { EVC_TRAINING, evcJsonLd, evcSocial } from "./evcharm/seo";
import { useScrollToHash } from "./evcharm/useScrollToHash";

import hero from "@/assets/evcharm/training/hero.webp";
import modWiring from "@/assets/evcharm/training/module-wiring.webp";
import modCharger from "@/assets/evcharm/training/module-charger.webp";
import modMotor from "@/assets/evcharm/training/module-motor.webp";
import galChassis from "@/assets/evcharm/training/gal-chassis.webp";
import galFault from "@/assets/evcharm/training/gal-fault-finding.webp";
import galScooter from "@/assets/evcharm/training/gal-scooter-test.webp";
import galHubMotor from "@/assets/evcharm/training/gal-hub-motor.webp";
import galPcb from "@/assets/evcharm/training/gal-controller-pcb.webp";
import galBattery from "@/assets/evcharm/training/gal-battery.webp";

const DEMO_TEXT = "Hi EV Charm, I want to book a free demo class for the EV repairing course";
const JOIN_TEXT = "Hi EV Charm, I want to join the next batch of the EV repairing course";

const WHO: [string, string][] = [
  ["who.1", "10th or 12th pass students looking for a technical job"],
  ["who.2", "ITI, diploma and polytechnic students"],
  ["who.3", "Bike and auto mechanics moving to electric vehicles"],
  ["who.4", "Electricians and electronics repair technicians"],
  ["who.5", "Anyone planning to open their own EV repair workshop"],
];

const GLANCE: [string, string, string][] = [
  ["gl1", "Course name", "E-Two Wheeler Repairing Technician Course"],
  ["gl2", "Duration", "6 weeks"],
  ["gl3", "Class time", "11:00 AM to 1:00 PM"],
  ["gl4", "Training method", "70% practical + 30% theory"],
  ["gl5", "Fee", "₹25,000 offer fee, flexible payment options"],
  ["gl6", "Certificate", "EV Charm course completion certificate"],
  ["gl7", "After the course", "Placement assistance"],
  ["gl8", "Next batch", "Contact us to enquire about the next batch. Seats are limited."],
  ["gl9", "Location", "GGSIPU East Campus, Shahdara, East Delhi"],
];

type Module = { id: string; img: string; alt: string; title: string; topics: string[] };
const MODULES: Module[] = [
  {
    id: "m1",
    img: modWiring,
    alt: "Trainee laying out a scooter wiring harness",
    title: "Basic electrical and wiring",
    topics: [
      "Parts of an electric two-wheeler",
      "48V electrical system",
      "Multimeter use: voltage, resistance, continuity",
      "Fuse, relay and ignition switch",
      "Throttle and brake switch",
      "Forward/reverse switch",
      "Horn, lights and indicators",
      "DC-DC converter",
    ],
  },
  {
    id: "m2",
    img: modCharger,
    alt: "Two EV chargers opened up for repair",
    title: "Controller and charger repair",
    topics: [
      "How a controller works, and its wiring",
      "Battery, phase and Hall wires",
      "MOSFET: gate, drain, source",
      "MOSFET testing with a multimeter",
      "MOSFET short/open fault diagnosis",
      "48V charger testing and repair basics",
      "Charging fault diagnosis",
      "Controller PCB sections",
      "Charger PCB sections",
    ],
  },
  {
    id: "m3",
    img: modMotor,
    alt: "Cut-open BLDC hub motor showing the windings",
    title: "Motor and complete fault finding",
    topics: [
      "How a BLDC hub motor works",
      "Phase wire and Hall sensor testing",
      "Motor to controller connection",
      "Motor not starting: diagnosis",
      "Motor jerking and noise diagnosis",
      "Forward/reverse and throttle faults",
      "Fast battery discharge",
      "Controller overheating diagnosis",
      "Complete e-two-wheeler fault-finding practical",
    ],
  },
];

const TOOLS = [
  "Digital multimeter",
  "DC clamp meter",
  "Soldering station",
  "Hot air station",
  "DC power supply",
  "Battery tester",
  "Insulated tools",
  "Test lamp",
  "Controllers",
  "Chargers",
  "BLDC hub motors",
  "Battery packs",
  "BMS boards",
  "Battery balancer",
  "Motor dismantling",
  "Oscilloscope",
];

const MARKS: [string, string, number][] = [
  ["mk1", "Wiring", 20],
  ["mk2", "Multimeter testing", 15],
  ["mk3", "Battery diagnosis", 15],
  ["mk4", "Controller / MOSFET", 20],
  ["mk5", "Charger", 10],
  ["mk6", "Motor / Hall sensor", 10],
  ["mk7", "Fault finding", 10],
];

const GALLERY: { cls: string; img: string; alt: string; w: number; h: number }[] = [
  { cls: "p", img: galChassis, alt: "Trainees wiring an electric vehicle chassis", w: 620, h: 826 },
  { cls: "l", img: galFault, alt: "Fault finding on an electric scooter's wiring", w: 900, h: 506 },
  { cls: "p", img: galScooter, alt: "Trainee testing an electric scooter in the workshop", w: 620, h: 826 },
  { cls: "l", img: galHubMotor, alt: "BLDC hub motor ready for testing", w: 900, h: 675 },
  { cls: "big", img: galPcb, alt: "Trainees testing a controller PCB with a multimeter", w: 1300, h: 975 },
  { cls: "p g8", img: galBattery, alt: "Lithium battery pack in for diagnosis", w: 620, h: 961 },
];

const ROLES: [string, string, string][] = [
  ["r1", "EV service technician", "Work at electric scooter dealerships, multi-brand EV workshops and service centres."],
  ["r2", "Fleet maintenance technician", "Keep delivery and rental EV fleets running for fleet operators across Delhi NCR."],
  ["r3", "Your own EV workshop", "Repair controllers, chargers, motors and batteries for customers in your own area."],
];

const PhoneIcon = () => (
  <Icon>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
  </Icon>
);

const EvCharmTraining = () => {
  const L = useEvcLang();
  const { t, lang } = L;
  const hi = lang === "hi";
  useScrollToHash();

  const ticks = (items: [string, string][]) => (
    <ul className="ticks">
      {items.map(([k, en]) => (
        <li key={k}>
          <CheckIcon />
          <span>{t(k, en)}</span>
        </li>
      ))}
    </ul>
  );

  const demoLink = (
    <a href={wa(DEMO_TEXT)} target="_blank" rel="noopener noreferrer">
      {PHONE_LABEL}
    </a>
  );

  const FAQ: [string, string, ReactNode][] = [
    ["fq1", "What is the fee for the EV repairing course in Delhi?", t("fq1.a", "The current offer fee is ₹25,000 per person for the full 6-week course. Payment options are flexible, so ask us what works for you.")],
    ["fq2", "How long is the EV repairing technician course?", t("fq2.a", "6 weeks, with classes from 11 AM to 1 PM. 70% of the time is hands-on practical work and 30% is theory.")],
    ["fq3", "Do I need prior experience in electric vehicles?", t("fq3.a", "No. The course starts from the basics of the 48V electrical system and multimeter use, then moves to controller, charger, motor and battery repair.")],
    ["fq4", "Will I get a certificate?", t("fq4.a", "Yes. You get an EV Charm course completion certificate after passing the final practical assessment.")],
    ["fq5", "Is placement provided after the course?", t("fq5.a", "We offer placement assistance: we help you prepare and connect you with EV workshops, dealers and fleet operators. We do not promise a guaranteed job.")],
    [
      "fq6",
      "Can I attend a demo class before joining?",
      hi ? (
        <>हाँ। WhatsApp पर {demoLink} पर फ्री डेमो क्लास बुक करें।</>
      ) : (
        <>Yes. Book a free demo class on WhatsApp at {demoLink}.</>
      ),
    ],
    ["fq7", "Where is the EV Charm training centre?", t("fq7.a", "C-401, 4th Floor, GGSIPU East Campus, Vishwas Nagar Extension, Shahdara, Delhi 110032. Open every day, 10 AM to 7 PM.")],
    ["fq8", "Can I start my own EV repair workshop after this course?", t("fq8.a", "Yes. The course covers complete fault finding on electric two-wheelers, which is the core skill for running your own EV repair workshop.")],
  ];

  return (
    <EvcLayout page="training" lang={L} quickbarWa="Hi EV Charm, I want to know about the EV repairing course">
      <SEO
        title={EVC_TRAINING.title}
        description={EVC_TRAINING.description}
        path={EVC_TRAINING.path}
        keywords={EVC_TRAINING.keywords}
        jsonLd={evcJsonLd(EVC_TRAINING)}
        og={evcSocial(EVC_TRAINING)}
      />

      <section className="hero-full">
        <img
          className="hero-bg"
          src={hero}
          alt="EV repair training batch with EV Charm trainers"
          width={1900}
          height={1425}
          fetchPriority="high"
        />
        <div className="wrap hero-inner">
          <div className="hero-card">
            <div className="batch">{t("tr.batch", "Admissions open for the next batch")}</div>
            <h1>{t("tr.h1", "EV repairing course in Delhi")}</h1>
            <p className="kicker">{t("tr.kicker", "E-scooter technician training")}</p>
            <div className="actions">
              <a className="btn btn-main" href={wa(DEMO_TEXT)} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon />
                <span>{t("tr.demo", "Book a free demo class")}</span>
              </a>
              <a className="btn btn-ghost" href={`tel:${PHONE}`}>
                <PhoneIcon />
                <span>{t("call.head", `Call ${PHONE_LABEL}`)}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="facts-wrap">
        <div className="wrap">
          <div className="facts4">
            <div>
              <b>{t("f1.v", "6 weeks")}</b>
              <small>{t("f1.l", "Course duration")}</small>
            </div>
            <div>
              <b>70 / 30</b>
              <small>{t("f2.l", "Practical / theory")}</small>
            </div>
            <div>
              <b>{t("f3.v", "11 AM – 1 PM")}</b>
              <small>{t("f3.l", "Class time")}</small>
            </div>
            <div>
              <b>₹25,000</b>
              <small>{t("f4.l", "Offer fee")}</small>
            </div>
          </div>
        </div>
      </section>

      <section className="soft" id="about">
        <div className="wrap two">
          <div>
            <h2>{t("ab.h2", "Learn EV repair on real scooters")}</h2>
            <p>
              {t("ab.p1", "Electric two-wheelers are everywhere in Delhi, but trained EV mechanics are hard to find. Most bikes come back with the same problems: dead controllers, faulty chargers, motors that won't start, and batteries that drain fast.")}
            </p>
            <p>
              {t("ab.p2", "This course teaches you to fix exactly those faults. 70% of your time is spent hands-on with controllers, chargers, BLDC motors, battery packs and BMS boards in our working EV repair centre, where EV Charm services customer vehicles every day.")}
            </p>
            <p>{t("ab.p3", "You learn from technicians who repair EVs for a living, using the same tools you will use on the job.")}</p>
          </div>
          <aside className="who" aria-labelledby="whoh">
            <h3 id="whoh">{t("who.h", "Who this course is for")}</h3>
            {ticks(WHO)}
            <p className="note">{t("who.note", "No prior EV experience needed. Classes are taught in Hindi and English.")}</p>
          </aside>
        </div>
      </section>

      <section id="glance">
        <div className="wrap">
          <div className="sec-head">
            <h2>{t("gl.h2", "Course at a glance")}</h2>
          </div>
          <table className="glance">
            <tbody>
              {GLANCE.map(([k, label, value]) => (
                <tr key={k}>
                  <th scope="row">{t(`${k}.k`, label)}</th>
                  <td>{t(`${k}.v`, value)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="soft" id="syllabus">
        <div className="wrap">
          <div className="sec-head">
            <h2>{t("sy.h2", "Course syllabus")}</h2>
            <p className="intro">
              {t("sy.intro", "Three modules take you from basic wiring to complete fault finding on an electric two-wheeler. Every topic ends with practical work on real parts.")}
            </p>
          </div>
          <div className="mods">
            {MODULES.map((m, i) => (
              <article className="mod" key={m.id}>
                <div className="mod-img">
                  <img src={m.img} alt={m.alt} width={720} height={540} loading="lazy" decoding="async" />
                </div>
                <div className="mod-body">
                  <div className="n">{t(`${m.id}.n`, `Module ${i + 1}`)}</div>
                  <h3>{t(`${m.id}.h`, m.title)}</h3>
                  <ol>
                    {m.topics.map((topic, j) => (
                      <li key={j}>{t(`${m.id}.${j + 1}`, topic)}</li>
                    ))}
                  </ol>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="tools">
        <div className="wrap split2">
          <div>
            <h2>{t("tl.h2", "Tools you will train on")}</h2>
            <p className="intro">
              {t("tl.p", "Our training centre is part of a working EV repair workshop. You practise on the same equipment used to repair customer scooters.")}
            </p>
            <ul className="toolchips">
              {TOOLS.map((tool, i) => (
                <li key={tool}>{t(`tool${i + 1}`, tool)}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2>{t("as.h2", "Final practical assessment")}</h2>
            <p className="intro">
              {t("as.p", "You earn your certificate by repairing, not by writing. The final test is 100% practical.")}
            </p>
            <table className="marks">
              <tbody>
                {MARKS.map(([k, label, n]) => (
                  <tr key={k}>
                    <td>{t(k, label)}</td>
                    <td>{n}</td>
                  </tr>
                ))}
                <tr className="total">
                  <td>{t("mk.t", "Total (pass mark 40%)")}</td>
                  <td>100</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="photos">
        <div className="wrap">
          <div className="sec-head">
            <h2>{t("ph.h2t", "Inside our training")}</h2>
          </div>
          <div className="tgal">
            {GALLERY.map((g) => (
              <figure className={g.cls} key={g.img}>
                <img src={g.img} alt={g.alt} width={g.w} height={g.h} loading="lazy" decoding="async" />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="soft" id="career">
        <div className="wrap">
          <div className="sec-head">
            <h2>{t("cr.h2", "What you can do after this course")}</h2>
          </div>
          <div className="roles">
            {ROLES.map(([k, h, p]) => (
              <article className="role" key={k}>
                <h3>{t(`${k}.h`, h)}</h3>
                <p>{t(`${k}.p`, p)}</p>
              </article>
            ))}
          </div>
          <p className="placement">
            {hi ? (
              <>
                <b>प्लेसमेंट सहायता:</b> हम इंटरव्यू की तैयारी में मदद करते हैं और आपको हमारे नेटवर्क की EV वर्कशॉप, डीलर और
                फ्लीट ऑपरेटरों से जोड़ते हैं। नौकरी की गारंटी नहीं देते; आपकी स्किल ही आपको नौकरी दिलाती है।
              </>
            ) : (
              <>
                <b>Placement assistance:</b> we help you prepare for interviews and connect you with EV workshops, dealers and
                fleet operators in our network. We do not promise a guaranteed job; your skills get you hired.
              </>
            )}
          </p>
        </div>
      </section>

      <section id="fee">
        <div className="wrap">
          <div className="sec-head">
            <h2>{t("fe.h2", "Course fee and next batch")}</h2>
          </div>
          <div className="fee">
            <div className="price">
              <div className="label">{t("fe.label", "Offer fee")}</div>
              <div className="amt">
                ₹25,000<small>{t("fe.per", "per person")}</small>
              </div>
              {ticks([
                ["fe.i1", "Full 6-week course, flexible payment options"],
                ["fe.i2", "All tools and practice parts provided in class"],
                ["fe.i3", "Course completion certificate"],
                ["fe.i4", "Placement assistance"],
              ])}
              <a className="btn btn-main" href={wa(JOIN_TEXT)} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon />
                <span>{t("fe.btn", "Reserve my seat on WhatsApp")}</span>
              </a>
            </div>
            <div className="demo">
              <h3>{t("dm.h", "Free demo class")}</h3>
              <p>
                {t("dm.p", "Not sure yet? Attend a free demo class at our centre, see the workshop and meet the trainer before you pay.")}
              </p>
              <a className="btn btn-ghost" href={wa(DEMO_TEXT)} target="_blank" rel="noopener noreferrer">
                {t("dm.btn", "Book free demo")}
              </a>
            </div>
          </div>
          <p className="fee-note">
            {t("fe.note", "Contact us to enquire about the next batch. Seats are limited so every student gets hands-on time.")}
          </p>
        </div>
      </section>

      <section className="soft loc" id="location">
        <div className="wrap split2">
          <div>
            <h2>{t("lc.h2", "EV training centre in East Delhi")}</h2>
            <p className="addr">
              {t("lc.addr", "C-401, 4th Floor, GGSIPU East Campus, Vishwas Nagar Extension, Shahdara, Delhi 110032")}
            </p>
            <p>
              <span>{t("lc.open", "Open every day, 10 AM to 7 PM")}</span>
              <br />
              <a href={`tel:${PHONE}`}>{PHONE_LABEL}</a> · <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </p>
            <div className="cta-row" style={{ marginTop: "1.6rem" }}>
              <a className="btn btn-main" href={MAPS_URL} target="_blank" rel="noopener noreferrer">
                {t("ct.dir", "Get directions")}
              </a>
            </div>
            <div className="loc-areas">
              <h3>{t("lc.from", "Students join us from")}</h3>
              <p className="areas">
                {t("lc.areas", "Shahdara, Vishwas Nagar, Krishna Nagar, Laxmi Nagar, Preet Vihar, Karkardooma, Anand Vihar, Dilshad Garden, Gandhi Nagar, Mayur Vihar, Seelampur, Welcome, Yamuna Vihar, Ghaziabad, Kaushambi, Vaishali, Indirapuram and Noida.")}
              </p>
              <p className="areas">
                {hi ? (
                  <>
                    <strong>दिल्ली में ई-बाइक रिपेयरिंग कोर्स</strong>, <strong>अपने पास इलेक्ट्रिक स्कूटर रिपेयरिंग कोर्स</strong> या{" "}
                    <strong>पूर्वी दिल्ली में EV मैकेनिक कोर्स</strong> ढूंढ रहे हैं? यही वह कोर्स है।
                  </>
                ) : (
                  <>
                    Looking for an <strong>e-bike repairing course in Delhi</strong>, an{" "}
                    <strong>electric scooter repairing course near me</strong> or an <strong>EV mechanic course in East Delhi</strong>?
                    This is it.
                  </>
                )}
              </p>
            </div>
          </div>
          <div className="map">
            <MapEmbed />
          </div>
        </div>
      </section>

      <section id="faq">
        <div className="wrap faq">
          <div className="sec-head">
            <h2>{t("fq.h2", "Frequently asked questions")}</h2>
          </div>
          {FAQ.map(([k, q, a]) => (
            <details key={k}>
              <summary>
                <span>{t(`${k}.q`, q)}</span>
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
    </EvcLayout>
  );
};

export default EvCharmTraining;
