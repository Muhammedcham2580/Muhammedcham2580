import Header from "@/components/Header";
import Logo from "@/components/Logo";
import HeroArt from "@/components/HeroArt";
import EnrollForm from "@/components/EnrollForm";
import RevealOnScroll from "@/components/Reveal";
import WhatsAppButton from "@/components/WhatsAppButton";
import {
  SITE,
  PROGRAMS,
  FEATURES,
  ROUTINE,
  GALLERY,
  TESTIMONIALS,
  STEPS,
  DOCUMENTS,
  DAILY_ITEMS,
  FAQS,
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
          <span>📍 Bakoteh, Kanifing Municipality, The Gambia</span>
          <span className="topbar-right">
            <span>🕗 {SITE.hoursShort}</span>
            <a href={`tel:${mainPhone.dial}`}>📞 {mainPhone.display}</a>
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
                <li><span>👶</span> Babies to 5 years</li>
                <li><span>🍲</span> Healthy meals</li>
                <li><span>🛡️</span> Safe &amp; secure</li>
              </ul>
            </div>
            <div className="hero-art reveal">
              <HeroArt />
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
              {/* Replace with a real photo: <img src="/images/about.jpg" alt="..." className="about-img" /> */}
              <div className="photo-placeholder tall">
                <span>📷</span>
                <p>Add a photo of {SITE.founder}, our founder, here</p>
              </div>
              <div className="about-card">
                <strong>Founded by {SITE.founder}</strong>
                <p>Every child is safe, seen and loved.</p>
              </div>
            </div>
            <div className="about-text reveal">
              <span className="eyebrow">About Us</span>
              <h2>More than a daycare — a second home</h2>
              <p>
                {SITE.name} was founded by <strong>{SITE.founder}</strong> with one simple belief: every child deserves a happy, safe and loving start in
                life. Located in the heart of {SITE.location}, we provide quality early childhood care for working
                families in our community.
              </p>
              <p>
                Our caring team nurtures each child&apos;s growth — their mind, body, manners and heart — through play,
                songs, stories, early learning and plenty of love.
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
                  <div className="program-icon">{p.icon}</div>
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
                  <div className="f-icon" style={{ "--c": f.bg } as React.CSSProperties}>{f.icon}</div>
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
              <span className="eyebrow">A Day at FABU</span>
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
              <h2>Happy moments at FABU</h2>
              <p>A peek into our classrooms, play areas and fun activities.</p>
            </div>
            <div className="gallery">
              {GALLERY.map((g, i) =>
                g.src ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={g.label} src={g.src} alt={g.label} className={`g${i + 1} reveal`} />
                ) : (
                  <div key={g.label} className={`photo-placeholder g${i + 1} reveal`}>
                    <span>{g.icon}</span>
                    <p>{g.label}</p>
                  </div>
                )
              )}
            </div>
          </div>
        </section>

        {/* ============ TESTIMONIALS ============ */}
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

        {/* ============ ADMISSIONS ============ */}
        <section className="section" id="admissions">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">Admissions</span>
              <h2>Joining FABU is easy</h2>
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
                <h3>📋 What to bring when registering</h3>
                <ul className="checklist">
                  {DOCUMENTS.map((d) => <li key={d}>{d}</li>)}
                </ul>
              </div>
              <div>
                <h3>🎒 What your child needs daily</h3>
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
                <li>✅ Limited spaces available</li>
                <li>✅ Visits welcome Monday – Friday</li>
                <li>✅ Friendly, quick response</li>
              </ul>
            </div>
            <EnrollForm />
          </div>
        </section>

        {/* ============ FAQ ============ */}
        <section className="section" id="faq">
          <div className="container narrow">
            <div className="section-head reveal">
              <span className="eyebrow">FAQ</span>
              <h2>Questions parents often ask</h2>
            </div>
            <div className="faq reveal">
              {FAQS.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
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
                  <span className="c-icon">📍</span>
                  <div>
                    <strong>Address</strong>
                    <p>{SITE.address.map((line) => <span key={line} className="line">{line}</span>)}</p>
                  </div>
                </li>
                <li>
                  <span className="c-icon">📞</span>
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
                  <span className="c-icon">💬</span>
                  <div>
                    <strong>WhatsApp</strong>
                    <p><a href={whatsappLink(DEFAULT_WA_MESSAGE)} target="_blank" rel="noopener noreferrer">Chat with us on WhatsApp</a></p>
                  </div>
                </li>
                <li>
                  <span className="c-icon">✉️</span>
                  <div><strong>Email</strong><p><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p></div>
                </li>
                <li>
                  <span className="c-icon">🕗</span>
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
            <p className="footer-about">A safe, loving place for your little ones to learn, play and grow — proudly serving families in Bakoteh.</p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#about">About Us</a></li>
              <li><a href="#programs">Programs</a></li>
              <li><a href="#admissions">Admissions</a></li>
              <li><a href="#faq">FAQ</a></li>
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
