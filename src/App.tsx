import { useState } from 'react'
import './App.css'

const currentYear = new Date().getFullYear()
const minimumConsultationDate = new Date().toISOString().split('T')[0]

const services = [
  {
    number: '01',
    title: 'Klarheit aus Ihren Daten',
    description:
      'Wir bringen Zahlen aus Ihren vorhandenen Tools an einen Ort – verständlich aufbereitet und jederzeit aktuell.',
    icon: 'chart',
  },
  {
    number: '02',
    title: 'Weniger Handarbeit',
    description:
      'Wiederkehrende Abläufe laufen automatisch. So bleibt mehr Zeit für Kunden, Team und das eigentliche Geschäft.',
    icon: 'spark',
  },
  {
    number: '03',
    title: 'Besser entscheiden',
    description:
      'Wir machen sichtbar, was gut läuft, wo Potenzial steckt und welche nächsten Schritte wirklich sinnvoll sind.',
    icon: 'compass',
  },
]

const faqs = [
  {
    question: 'Muss ich dafür neue Software anschaffen?',
    answer:
      'In den meisten Fällen nicht. Wir schauen zuerst, welche Programme Sie bereits nutzen, und verbinden die passenden Datenquellen.',
  },
  {
    question: 'Brauche ich technisches Vorwissen?',
    answer:
      'Nein. Wir erklären alles in verständlicher Sprache und richten die Lösung so ein, dass Ihr Team sie im Alltag einfach nutzen kann.',
  },
  {
    question: 'Wie funktioniert die Zusammenarbeit?',
    answer:
      'Wir starten mit einem unverbindlichen Gespräch, klären Ihre Ziele und Datenquellen und schlagen dann einen überschaubaren ersten Schritt vor.',
  },
  {
    question: 'Was kostet die erste Beratung?',
    answer:
      'Die Erstberatung dauert 30–45 Minuten und ist kostenlos. Danach erhalten Sie eine transparente Empfehlung mit Umfang und Preis, ohne Verpflichtung.',
  },
]

const offers = [
  {
    title: 'Kostenlose Erstberatung',
    price: '0 €',
    description: 'Ein unverbindliches Kennenlernen, in dem wir Ihre Abläufe und mögliche Einsparpotenziale besprechen.',
    features: ['30–45 Minuten', 'Kurze Ist-Analyse', 'Klare nächste Schritte'],
  },
  {
    title: 'Dashboard',
    price: 'ab 590 €',
    description: 'Ein übersichtliches Dashboard für Umsatz, Aufträge, Kunden oder andere Kennzahlen Ihres Unternehmens.',
    features: ['Vorhandene Datenquellen', 'Wichtige Kennzahlen', 'Einführung und Dokumentation'],
  },
  {
    title: 'Automatisierung',
    price: 'ab 390 €',
    description: 'Die Übertragung von Daten und wiederkehrende Abläufe werden zuverlässig automatisiert.',
    features: ['Automatische Berichte', 'Systemverbindungen', 'Test und Übergabe'],
  },
  {
    title: 'IT-Betreuung',
    price: 'ab 149 € / Monat',
    description: 'Fortlaufende Betreuung für Anpassungen, Fehlerprüfung und kleinere Optimierungen.',
    features: ['Monatlicher Support', 'Kleinere Anpassungen', 'Persönliche Ansprechpartner'],
  },
]

function Icon({ name, size = 22 }: { name: string; size?: number }) {
  const paths: Record<string, React.ReactNode> = {
    chart: <><path d="M4 19V5" /><path d="M4 19h17" /><path d="m7 15 4-4 3 2 6-7" /><path d="M16 6h4v4" /></>,
    spark: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" /><path d="m19 14 1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14Z" /></>,
    compass: <><circle cx="12" cy="12" r="9" /><path d="m15.8 8.2-2.4 5.2-5.2 2.4 2.4-5.2 5.2-2.4Z" /></>,
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    menu: <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>,
    close: <><path d="m6 6 12 12" /><path d="M18 6 6 18" /></>,
  }

  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  const handleConsultationSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const subject = 'Anfrage fuer eine kostenlose Erstberatung'
    const body = [
      `Name: ${String(formData.get('name') ?? '')}`,
      `E-Mail: ${String(formData.get('email') ?? '')}`,
      `Telefon: ${String(formData.get('phone') ?? '')}`,
      `Unternehmen: ${String(formData.get('company') ?? '')}`,
      `Thema: ${String(formData.get('topic') ?? '')}`,
      `Wunschtermin: ${String(formData.get('date') ?? '')}`,
      `Uhrzeit: ${String(formData.get('time') ?? '')}`,
      '',
      `Wunsch / Herausforderung:${String('\n')}${String(formData.get('message') ?? '')}`,
    ].join('\n')

    setSubmitted(true)
    window.location.href = `mailto:hallo@klarwerk-it.de?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#start" aria-label="klarwerk data – zur Startseite" onClick={closeMenu}>
          <span className="brand-mark"><span /><span /><span /></span>
          <span>klarwerk data<span className="brand-period">.</span></span>
        </a>
        <button className="menu-toggle" aria-label={menuOpen ? 'Menü schließen' : 'Menü öffnen'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Hauptnavigation">
          <a href="#loesung" onClick={closeMenu}>Was wir tun</a>
          <a href="#angebote" onClick={closeMenu}>Angebote</a>
          <a href="#ablauf" onClick={closeMenu}>So geht’s</a>
          <a href="#fragen" onClick={closeMenu}>Fragen</a>
          <a className="nav-cta" href="#kontakt" onClick={closeMenu}>Kennenlernen <Icon name="arrow" size={17} /></a>
        </nav>
      </header>

      <main>
        <section className="hero-section" id="start">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> DATEN. ABLÄUFE. DURCHBLICK.</div>
            <h1>Gute Daten.<br /><span>Gute Entscheidungen.</span></h1>
            <p className="hero-lede">Ihr Unternehmen ist zu klein für ein eigenes Analysten-Team? Dann holen wir das Beste aus Ihren Daten heraus – mit klaren Dashboards und Automatisierungen, die einfach funktionieren.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#angebote">Angebote ansehen <Icon name="arrow" size={18} /></a>
              <a className="text-link" href="#loesung">Mehr erfahren <span>↓</span></a>
            </div>
            <div className="hero-proof"><div className="proof-avatars"><span>K</span><span>M</span><span>L</span></div><p><strong>Persönlich statt kompliziert.</strong><br />Direkt an Ihrer Seite – von Anfang an.</p></div>
          </div>

          <div className="hero-visual" aria-label="Vorschau eines beispielhaften Unternehmens-Dashboards">
            <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
            <div className="dashboard-card">
              <div className="dashboard-top"><div><span className="tiny-label">IHR ÜBERBLICK</span><h2>Unternehmen auf Kurs</h2></div><span className="live-badge"><i /> LIVE</span></div>
              <div className="dashboard-period">Geschäftsentwicklung <span>Dieses Jahr⌄</span></div>
              <div className="metric-row"><div><span>Umsatz</span><strong>€ 284.650</strong><small className="metric-positive">↗ 12,8 %</small></div><div><span>Aufträge</span><strong>1.248</strong><small className="metric-neutral">↗ 8,4 %</small></div></div>
              <div className="chart-area"><div className="chart-y-labels"><span>80k</span><span>60k</span><span>40k</span><span>20k</span></div><div className="chart"><div className="chart-grid"><i /><i /><i /><i /></div><svg viewBox="0 0 420 150" preserveAspectRatio="none" role="img" aria-label="Umsatz steigt im Jahresverlauf"><defs><linearGradient id="chart-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#b8d7c6" stopOpacity=".54" /><stop offset="100%" stopColor="#b8d7c6" stopOpacity="0" /></linearGradient></defs><path className="chart-fill" d="M0 126 C25 115 30 119 52 106 S82 111 105 93 S137 101 158 78 S193 88 210 68 S246 74 266 57 S302 72 319 45 S356 53 372 30 S400 35 420 13 V150 H0Z" /><path className="chart-line" d="M0 126 C25 115 30 119 52 106 S82 111 105 93 S137 101 158 78 S193 88 210 68 S246 74 266 57 S302 72 319 45 S356 53 372 30 S400 35 420 13" /></svg><div className="chart-x-labels"><span>Jan</span><span>Mär</span><span>Mai</span><span>Jul</span><span>Sep</span><span>Nov</span></div></div></div>
              <div className="dashboard-footer"><span><i className="legend-dot" /> Umsatz</span><span>Aktualisiert vor 2 Min.</span></div>
            </div>
            <div className="floating-note"><span className="note-icon"><Icon name="check" size={17} /></span><span><strong>Monatsreport fertig</strong><small>Ganz automatisch</small></span></div>
            <div className="visual-stamp"><span>WENIGER<br />EXCEL.</span><span className="stamp-star">✳</span><span>MEHR<br />ÜBERBLICK.</span></div>
          </div>
          <div className="hero-bottom-note"><span>01 — 03</span><span>MEHR ZEIT FÜRS WESENTLICHE</span><span className="bottom-line" /></div>
        </section>

        <section className="trust-strip" aria-label="Unser Ansatz"><span>FÜR KLEINE TEAMS MIT GROSSEN PLÄNEN</span><div><Icon name="check" size={15} /> Keine eigene Datenabteilung nötig</div><div><Icon name="check" size={15} /> Ihre bestehenden Tools</div><div><Icon name="check" size={15} /> Klar erklärt, persönlich umgesetzt</div></section>

        <section className="services-section section-pad" id="loesung">
          <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-dot" /> WAS WIR FÜR SIE TUN</div><h2>Weniger suchen.<br /><span>Mehr erkennen.</span></h2></div><p>Sie liefern die Daten, wir schaffen den Überblick. Ohne Fachchinesisch und ohne ein neues Mammutprojekt.</p></div>
          <div className="service-grid">{services.map((service) => <article className="service-card" key={service.number}><div className="service-card-top"><span>{service.number}</span><span className="service-icon"><Icon name={service.icon} /></span></div><h3>{service.title}</h3><p>{service.description}</p><a href="#kontakt" aria-label={`${service.title} besprechen`}><Icon name="arrow" size={18} /></a></article>)}</div>
        </section>

        <section className="year-end-section section-pad" id="jahresende"><div className="year-end-copy"><div className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> JAHRESENDE OHNE ZAHLENCHAOS</div><h2>Das Jahr geht zu Ende.<br /><span>Der Überblick bleibt.</span></h2><p>Wenn Belege, Tabellen und offene Fragen zusammenkommen, unterstützen wir Sie dabei, Ihre Zahlen rechtzeitig zu ordnen – damit Sie vorbereitet ins neue Geschäftsjahr starten.</p><a className="button button-light" href="#kontakt">Jahresend-Check besprechen <Icon name="arrow" size={18} /></a><div className="year-end-footnote"><span>✓</span> Ein klarer Blick auf das, was noch offen ist.</div></div><div className="year-end-panel"><div className="checklist-head"><span>JAHRESABSCHLUSS-VORBEREITUNG</span><span className="checklist-quarter">Q4 / Q1</span></div><div className="checklist-progress"><span>Ihr Fortschritt</span><strong>3 von 4 erledigt</strong><div><i /></div></div><ul><li className="done"><span><Icon name="check" size={15} /></span><div><strong>Datenquellen zusammengeführt</strong><small>Finanzen &amp; Buchhaltung</small></div><b>ERLEDIGT</b></li><li className="done"><span><Icon name="check" size={15} /></span><div><strong>Offene Posten sichtbar</strong><small>Aktualisiert am 28. Nov.</small></div><b>ERLEDIGT</b></li><li className="done"><span><Icon name="check" size={15} /></span><div><strong>Abweichungen geprüft</strong><small>3 Punkte zur Klärung</small></div><b>ERLEDIGT</b></li><li className="pending"><span>04</span><div><strong>Jahresübersicht exportieren</strong><small>Bereit für den nächsten Schritt</small></div><span className="pending-arrow"><Icon name="arrow" size={17} /></span></li></ul><div className="panel-note"><span>✳</span><p><strong>Gut vorbereitet ist halb abgeschlossen.</strong><br />Wir helfen, den Überblick zu behalten – Schritt für Schritt.</p></div></div></section>

        <section className="offers-section section-pad" id="angebote">
          <div className="section-heading">
            <div><div className="eyebrow"><span className="eyebrow-dot" /> ANGEBOTE UND START</div><h2>Klar anfangen.<br /><span>Spürbaren Nutzen schaffen.</span></h2></div>
            <p>Wir beginnen mit einem kostenlosen Kennenlernen und empfehlen erst danach das passende Paket.</p>
          </div>
          <div className="offers-grid">
            {offers.map((offer) => (
              <article className="offer-card" key={offer.title}>
                <h3>{offer.title}</h3>
                <strong className="offer-price">{offer.price}</strong>
                <p>{offer.description}</p>
                <ul>{offer.features.map((feature) => <li key={feature}><Icon name="check" size={15} /> {feature}</li>)}</ul>
                <a className="text-link" href="#kontakt">Gespräch vereinbaren <Icon name="arrow" size={17} /></a>
              </article>
            ))}
          </div>
          <p className="offers-note">Die angegebenen Preise sind Startpreise. Umfang und individueller Aufwand werden vor Beginn transparent abgestimmt.</p>
        </section>

        <section className="process-section section-pad" id="ablauf"><div className="process-intro"><div className="eyebrow"><span className="eyebrow-dot" /> EINFACH ANFANGEN</div><h2>Von „zu viele Tabellen“<br />zu <span>„alles im Blick“.</span></h2><p>Kein Großprojekt. Wir starten dort, wo es für Sie den größten Unterschied macht.</p><a className="text-link process-link" href="#kontakt">Unverbindlich sprechen <Icon name="arrow" size={17} /></a></div><div className="process-steps"><article><span className="step-number">01</span><div><h3>Erst verstehen</h3><p>Wir hören zu, schauen auf Ihre Abläufe und finden gemeinsam heraus, was Sie wirklich brauchen.</p></div></article><article><span className="step-number">02</span><div><h3>Klein starten</h3><p>Wir verbinden Ihre vorhandenen Daten und bauen einen ersten Überblick – passend zu Ihrem Alltag.</p></div></article><article><span className="step-number">03</span><div><h3>Dranbleiben</h3><p>Sie nutzen die Lösung, wir optimieren mit Ihnen. Damit aus guten Daten bessere Entscheidungen werden.</p></div></article></div></section>

        <section className="faq-section section-pad" id="fragen"><div className="faq-heading"><div className="eyebrow"><span className="eyebrow-dot" /> GUTE FRAGE</div><h2>Das fragen uns<br /><span>viele Unternehmen.</span></h2><p>Sie haben noch eine andere Frage? Wir hören gern zu.</p><a href="#kontakt" className="text-link">Frage direkt stellen <Icon name="arrow" size={17} /></a></div><div className="faq-list">{faqs.map((faq) => <details key={faq.question}><summary>{faq.question}<span>+</span></summary><p>{faq.answer}</p></details>)}</div></section>

        <section className="contact-section section-pad" id="kontakt">
          <div className="contact-decoration">✳</div>
          <div className="contact-layout">
            <div className="contact-copy">
              <div className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> DER ERSTE SCHRITT IST EIN GESPRÄCH</div>
              <h2>Ihr Bauchgefühl sagt,<br /><span>da geht noch mehr?</span></h2>
              <p>Erzählen Sie uns, wo es hakt. In einer kostenlosen Erstberatung von 30–45 Minuten finden wir gemeinsam heraus, ob eine Lösung zu Ihrem Unternehmen passt.</p>
              <small>30–45 Minuten. Persönlich. Ohne Verpflichtung.</small>
            </div>

            <form className="contact-form" onSubmit={handleConsultationSubmit}>
              {submitted ? (
                <div className="form-success" role="status">
                  <span><Icon name="check" size={22} /></span>
                  <h3>Vielen Dank für Ihre Anfrage.</h3>
                  <p>Ihre Angaben wurden vorbereitet. Bitte bestätigen Sie den Versand in Ihrem E-Mail-Programm.</p>
                  <button type="button" className="form-reset" onClick={() => setSubmitted(false)}>Weitere Anfrage senden</button>
                </div>
              ) : (
                <>
                  <div className="form-grid">
                    <label>
                      <span>Name *</span>
                      <input type="text" name="name" autoComplete="name" required />
                    </label>
                    <label>
                      <span>E-Mail *</span>
                      <input type="email" name="email" autoComplete="email" required />
                    </label>
                    <label>
                      <span>Telefon</span>
                      <input type="tel" name="phone" autoComplete="tel" />
                    </label>
                    <label>
                      <span>Unternehmen</span>
                      <input type="text" name="company" autoComplete="organization" />
                    </label>
                  </div>
                  <label>
                    <span>Was möchten Sie besprechen? *</span>
                    <select name="topic" required defaultValue="">
                      <option value="" disabled>Bitte auswählen</option>
                      <option>Dashboard / Kennzahlen</option>
                      <option>Automatisierung</option>
                      <option>IT-Betreuung</option>
                      <option>Jahresend-Check</option>
                      <option>Sonstiges</option>
                    </select>
                  </label>
                  <div className="form-grid form-grid-date">
                    <label>
                      <span>Wunschtermin</span>
                      <input type="date" name="date" min={minimumConsultationDate} />
                    </label>
                    <label>
                      <span>Bevorzugte Uhrzeit</span>
                      <select name="time" defaultValue="">
                        <option value="">Keine Präferenz</option>
                        <option>09:00–11:00 Uhr</option>
                        <option>11:00–13:00 Uhr</option>
                        <option>13:00–15:00 Uhr</option>
                        <option>15:00–17:00 Uhr</option>
                      </select>
                    </label>
                  </div>
                  <label>
                    <span>Ihr Wunsch oder Ihre Herausforderung *</span>
                    <textarea name="message" rows={4} required placeholder="Was soll im Erstgespräch besser werden?" />
                  </label>
                  <label className="privacy-check">
                    <input type="checkbox" name="privacy" required />
                    <span>Ich stimme der Verarbeitung meiner Angaben zur Kontaktaufnahme zu. *</span>
                  </label>
                  <button className="button button-light form-submit" type="submit">
                    Anfrage &amp; Terminwunsch senden <Icon name="arrow" size={18} />
                  </button>
                </>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer"><a className="brand footer-brand" href="#start"><span className="brand-mark"><span /><span /><span /></span><span>klarwerk data<span className="brand-period">.</span></span></a><span>Gute Daten. Gute Entscheidungen.</span><span>© {currentYear} klarwerk data</span></footer>
    </div>
  )
}

export default App
