import Header from "@/components/Header";
import Logo from "@/components/Logo";
import Image from "next/image";
import Icon from "@/components/Icon";
import EnrollForm from "@/components/EnrollForm";
import Gallery from "@/components/Gallery";
import RevealOnScroll from "@/components/Reveal";
import WhatsAppButton from "@/components/WhatsAppButton";
import {
  SITE,
  PROGRAMS,
  FEATURES,
  ROUTINE,
  HERO_PHOTO,
  ABOUT_PHOTO,
  TESTIMONIALS,
  STATS,
  NEEDS,
  SPONSOR_WA_MESSAGE,
  STEPS,
  DOCUMENTS,
  DAILY_ITEMS,
  DEFAULT_WA_MESSAGE,
  whatsappLink,
} from "@/lib/site";

export default function Home() {
  const [mainPhone] = SITE.phones;

  return (
    <>
      {/* ============ TOP BAR ============ */}
      <div className="topbar">
        <div className="container topbar-inner">
          <span><Icon name="pin" /> Bakoteh, Kanifing Municipality, The Gambia</span>
          <span className="topbar-right">
            <span><Icon name="clock" /> {SITE.hoursShort}</span>
            <a href={`tel:${mainPhone.dial}`}><Icon name="phone" /> {mainPhone.display}</a>
          </span>
        </div>
      </div>

      <Header />

      <main>
        {/* ============ HERO ============ */}
        <section className="hero" id="home">
          <div className="container hero-grid">
            <div className="hero-text reveal">
              <span className="eyebrow">Welcome to {SITE.name}</span>
              <h1>
                A safe, loving place for your little ones to <span className="hl">learn, play &amp; grow</span>.
              </h1>
              <p className="lead">
                Right here in {SITE.location}, we care for every child like our own — with warm hearts, fun learning,
                healthy meals and a clean, secure environment. Go to work with peace of mind.
              </p>
              <div className="hero-cta">
                <a href="#enroll" className="btn btn-primary">Enroll Your Child</a>
                <a href="#contact" className="btn btn-ghost">Book a Visit</a>
              </div>
              <ul className="hero-badges">
                <li><Icon name="baby" /> 6 months to 6 years</li>
                <li><Icon name="bowl" /> Healthy meals</li>
                <li><Icon name="shield" /> Safe &amp; secure</li>
                <li><Icon name="book" /> English, French &amp; Arabic</li>
              </ul>
            </div>
            <div className="hero-photo reveal">
              <span className="hero-blob" aria-hidden="true" />
              <div className="hero-photo-frame">
                <Image src={HERO_PHOTO.src} alt={HERO_PHOTO.alt} fill priority sizes="(max-width: 900px) 92vw, 540px" />
              </div>
              <div className="hero-photo-tag">
                <strong><Icon name="pin" /> Real classrooms</strong>
                <span>Right here in {SITE.location}</span>
              </div>
            </div>
          </div>
          <div className="wave" aria-hidden="true">
            <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
              <path d="M0 40 Q360 90 720 40 T1440 40 V80 H0Z" fill="#ffffff" />
            </svg>
          </div>
        </section>

        {/* ============ ABOUT ============ */}
        <section className="section" id="about">
          <div className="container about-grid">
            <div className="about-photo reveal">
              <div className="about-img">
                <Image src={ABOUT_PHOTO.src} alt={ABOUT_PHOTO.alt} fill sizes="(max-width: 900px) 92vw, 520px" />
              </div>
              <div className="about-card">
                <strong>Founded by {SITE.founder}</strong>
                <p>In memory of Fatou &amp; Babou — Fa + Bu.</p>
              </div>
            </div>
            <div className="about-text reveal">
              <span className="eyebrow">Our Story</span>
              <h2>Started with love, named in memory</h2>
              <p>
                <strong>{SITE.founder}</strong> started FaBu to meet the educational needs of her growing grandchildren,
                of working mothers, and of the wider community of {SITE.location} and the surrounding areas.
              </p>
              <p>
                The school opened in the <strong>2020 – 2021 academic year</strong>, during the COVID-19 pandemic. It is
                named in memory of her mother and father, <strong>Fatou</strong> and <strong>Babou</strong> — shortened
                together as <strong>FaBu</strong>.
              </p>
              <p>
                Today our team of 12 — seven full-time teachers, one part-time teacher, three carers and Mrs. Sanneh
                herself — cares for 28 children every school day.
              </p>
              <div className="values">
                <div className="value">
                  <span className="dot coral" />
                  <div>
                    <strong>Our Mission</strong>
                    <p>To give every child a safe, joyful and enriching environment where they can grow with confidence.</p>
                  </div>
                </div>
                <div className="value">
                  <span className="dot mint" />
                  <div>
                    <strong>Our Vision</strong>
                    <p>To be the most trusted early childhood centre in Bakoteh and beyond.</p>
                  </div>
                </div>
                <div className="value">
                  <span className="dot sun" />
                  <div>
                    <strong>Our Values</strong>
                    <p>Love · Safety · Respect · Cleanliness · Learning through play</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="container">
            <ul className="stats reveal">
              {STATS.map((st) => (
                <li key={st.label}>
                  <strong>{st.value}</strong>
                  <span>{st.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ============ PROGRAMS ============ */}
        <section className="section alt" id="programs">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">Our Programs</span>
              <h2>Care designed for every stage</h2>
              <p>Age-appropriate care and activities that help your child grow at their own pace.</p>
            </div>
            <div className="cards-3">
              {PROGRAMS.map((p) => (
                <article key={p.title} className="program-card reveal" style={{ "--accent": p.accent } as React.CSSProperties}>
                  <div className="program-icon"><Icon name={p.icon} /></div>
                  <h3>{p.title}</h3>
                  <span className="age">{p.age}</span>
                  <p>{p.text}</p>
                  <ul>
                    {p.points.map((pt) => <li key={pt}>{pt}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============ WHY CHOOSE US ============ */}
        <section className="section" id="why">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">Why Parents Choose Us</span>
              <h2>Peace of mind for you, happy days for them</h2>
            </div>
            <div className="features">
              {FEATURES.map((f) => (
                <div key={f.title} className="feature reveal">
                  <div className="f-icon" style={{ "--c": f.bg } as React.CSSProperties}><Icon name={f.icon} /></div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============ DAILY ROUTINE ============ */}
        <section className="section alt" id="routine">
          <div className="container routine-grid">
            <div className="reveal">
              <span className="eyebrow">A Day at FaBu</span>
              <h2>Our daily routine</h2>
              <p>Children feel secure when they know what comes next. Our gentle routine balances learning, play, meals and rest.</p>
              <a href="#enroll" className="btn btn-primary">Reserve a Spot</a>
            </div>
            <ol className="timeline reveal">
              {ROUTINE.map((r) => (
                <li key={r.time}>
                  <time>{r.time}</time>
                  <div>
                    <strong>{r.title}</strong>
                    <p>{r.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ============ GALLERY ============ */}
        <section className="section" id="gallery">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">Gallery</span>
              <h2>Happy moments at FaBu</h2>
              <p>A peek into our classrooms, play areas and fun activities.</p>
            </div>
            <Gallery />
          </div>
        </section>

        {/* ============ TESTIMONIALS (hidden until real quotes are added) ============ */}
        {TESTIMONIALS.length > 0 && (
        <section className="section alt" id="testimonials">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">Parents Say</span>
              <h2>Loved by families in Bakoteh</h2>
            </div>
            <div className="cards-3">
              {TESTIMONIALS.map((t, i) => (
                <blockquote key={i} className="quote reveal">
                  <p>&ldquo;{t.quote}&rdquo;</p>
                  <footer>
                    <span className="avatar" style={{ background: t.color }}>{t.name.charAt(0)}</span>
                    <div>
                      <strong>{t.name}</strong>
                      <small>{t.role}</small>
                    </div>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
        )}

        {/* ============ ADMISSIONS ============ */}
        <section className="section" id="admissions">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">Admissions</span>
              <h2>Joining FaBu is easy</h2>
              <p>Three simple steps to get your child started.</p>
            </div>
            <div className="steps">
              {STEPS.map((s, i) => (
                <div key={s.title} className="step reveal">
                  <span className="step-num">{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              ))}
            </div>
            <div className="requirements reveal">
              <div>
                <h3><Icon name="clipboard" /> What to bring when registering</h3>
                <ul className="checklist">
                  {DOCUMENTS.map((d) => <li key={d}>{d}</li>)}
                </ul>
              </div>
              <div>
                <h3><Icon name="backpack" /> What your child needs daily</h3>
                <ul className="checklist">
                  {DAILY_ITEMS.map((d) => <li key={d}>{d}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ============ ENROLL ============ */}
        <section className="section enroll" id="enroll">
          <div className="container enroll-grid">
            <div className="enroll-info reveal">
              <span className="eyebrow light">Enroll Today</span>
              <h2>Reserve a place for your child</h2>
              <p>Fill in the form and it will be sent straight to us on WhatsApp. We&apos;ll get back to you quickly to arrange a visit.</p>
              <ul className="enroll-points">
                <li><Icon name="check" /> Limited spaces available</li>
                <li><Icon name="check" /> Visits welcome Monday – Friday</li>
                <li><Icon name="check" /> Friendly, quick response</li>
              </ul>
            </div>
            <EnrollForm />
          </div>
        </section>

        {/* ============ OUR MOTTO ============ */}
        <section className="section motto" id="motto">
          <div className="container narrow">
            <div className="section-head reveal">
              <span className="eyebrow">Our Motto</span>
              <h2>What FaBu stands for</h2>
            </div>
            <figure className="motto-photo reveal">
              <Image src="/classroom/banner.jpg" alt="The FaBu Memorial Daycare & ELC banner outside the school in Bakoteh" fill sizes="(max-width: 900px) 92vw, 820px" />
            </figure>
            <blockquote className="motto-quote reveal">
              <p>&ldquo;{SITE.motto}&rdquo;</p>
              <footer>— Our banner, outside the school in {SITE.location}</footer>
            </blockquote>
          </div>
        </section>

        {/* ============ SUPPORT / SPONSORS ============ */}
        <section className="section support" id="support">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow light">Support FaBu</span>
              <h2>Help us give more children a great start</h2>
              <p>
                FaBu is a small community school in {SITE.location}, The Gambia. We are registered and working towards
                our full licence. Friends, organisations and sponsors — at home or abroad — can make a real difference
                for our children.
              </p>
            </div>
            <div className="needs">
              {NEEDS.map((n) => (
                <div key={n.title} className="need reveal">
                  <span className="need-icon"><Icon name={n.icon} /></span>
                  <h3>{n.title}</h3>
                  <p>{n.text}</p>
                </div>
              ))}
            </div>
            <div className="support-cta reveal">
              <p>Would you like to sponsor a classroom, donate supplies or partner with us? Please get in touch with {SITE.founder}.</p>
              <div className="hero-cta">
                <a href={whatsappLink(SPONSOR_WA_MESSAGE)} className="btn btn-primary" target="_blank" rel="noopener noreferrer"><Icon name="chat" /> WhatsApp Mrs. Sanneh</a>
                <a href={`mailto:${SITE.email}?subject=${encodeURIComponent("Supporting FaBu Memorial Daycare & ELC")}`} className="btn btn-light"><Icon name="mail" /> Send an email</a>
              </div>
            </div>
          </div>
        </section>

        {/* ============ CONTACT ============ */}
        <section className="section alt" id="contact">
          <div className="container contact-grid">
            <div className="contact-info reveal">
              <span className="eyebrow">Contact Us</span>
              <h2>Come and visit us</h2>
              <p>We&apos;d love to meet you and your little one. Call, WhatsApp or drop by during opening hours.</p>
              <ul className="contact-list">
                <li>
                  <span className="c-icon"><Icon name="pin" /></span>
                  <div>
                    <strong>Address</strong>
                    <p>{SITE.address.map((line) => <span key={line} className="line">{line}</span>)}</p>
                  </div>
                </li>
                <li>
                  <span className="c-icon"><Icon name="phone" /></span>
                  <div>
                    <strong>Phone</strong>
                    <p>
                      {SITE.phones.map((p) => (
                        <a key={p.dial} href={`tel:${p.dial}`} className="line">{p.display}</a>
                      ))}
                    </p>
                  </div>
                </li>
                <li>
                  <span className="c-icon"><Icon name="chat" /></span>
                  <div>
                    <strong>WhatsApp</strong>
                    <p><a href={whatsappLink(DEFAULT_WA_MESSAGE)} target="_blank" rel="noopener noreferrer">Chat with us on WhatsApp</a></p>
                  </div>
                </li>
                <li>
                  <span className="c-icon"><Icon name="mail" /></span>
                  <div><strong>Email</strong><p><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p></div>
                </li>
                {SITE.facebook && (
                  <li>
                    <span className="c-icon"><Icon name="facebook" /></span>
                    <div><strong>Facebook</strong><p><a href={SITE.facebook} target="_blank" rel="noopener noreferrer">Follow us on Facebook</a></p></div>
                  </li>
                )}
                <li>
                  <span className="c-icon"><Icon name="clock" /></span>
                  <div>
                    <strong>Opening Hours</strong>
                    <p>{SITE.hours.map((h) => <span key={h.days} className="line">{h.days}: {h.time}</span>)}</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="map reveal">
              <iframe
                title={`Map showing ${SITE.mapQuery}`}
                src={`https://maps.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&z=15&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </section>
      </main>

      {/* ============ FOOTER ============ */}
      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <Logo light />
            <p className="footer-about">{SITE.motto}</p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#about">About Us</a></li>
              <li><a href="#programs">Programs</a></li>
              <li><a href="#admissions">Admissions</a></li>
              <li><a href="#support">Support Us</a></li>
              <li><a href="#motto">Our Motto</a></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li>Bakoteh, The Gambia</li>
              {SITE.phones.map((p) => (
                <li key={p.dial}><a href={`tel:${p.dial}`}>{p.display}</a></li>
              ))}
              <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
              {SITE.facebook && <li><a href={SITE.facebook} target="_blank" rel="noopener noreferrer">Facebook</a></li>}
            </ul>
          </div>
          <div>
            <h4>Hours</h4>
            <ul>
              {SITE.hours.map((h) => <li key={h.days}>{h.days}: {h.time}</li>)}
            </ul>
          </div>
        </div>
        <div className="container footer-bottom">
          <p>© {new Date().getFullYear()} {SITE.name}, Bakoteh. All rights reserved.</p>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>

      <WhatsAppButton />
      <RevealOnScroll />
    </>
  );
}
