import Image from 'next/image';
import { seitenMetadaten, SITE_URL } from '@/lib/seo';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Kontakt from '@/components/Kontakt';
import Wohnungsgalerie from '@/components/Wohnungsgalerie';
import { PfeilIcon } from '@/components/Icons';

export const metadata = seitenMetadaten('/');

function Bezugsplakette() {
  return (
    <Link
      href="/wohnungen"
      className="hero-bezug"
      aria-label="Bezug ab Ende 2028 – Wohnungen entdecken"
    >
      <span className="hero-bezug-label">Bezug ab</span>
      <span className="hero-bezug-zeit">Ende</span>
      <span className="hero-bezug-jahr">2028</span>
    </Link>
  );
}

export default function Startseite() {
  return (
    <div className="page-start">
      <Navbar aktiv="/" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': [
            { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: 'Sägihof Therwil', inLanguage: 'de-CH' },
            { '@type': 'ApartmentComplex', '@id': `${SITE_URL}/#saegihof`, name: 'Sägihof Therwil', url: `${SITE_URL}/projekt`,
              description: '32 Eigentumswohnungen in zwei Häusern mit begrüntem Innenhof in Therwil.',
              numberOfAccommodationUnits: 32,
              address: { '@type': 'PostalAddress', addressLocality: 'Therwil', postalCode: '4106', addressCountry: 'CH' },
              image: `${SITE_URL}/img/innenhof.webp`,
            },
          ],
        }).replace(/</g, '\\u003c') }}
      />

      {/* ══ HERO (full-bleed) ══ */}
      <section className="hero">
        <div className="hero-bg">
          {/* next/image: Handys erhalten eine passende Breite statt 2560 px (LCP). */}
          <Image
            src="/img/innenhof.webp"
            alt="Sägihof — Innenhof mit Grünraum und Spielplatz"
            fill
            sizes="100vw" quality={80} priority fetchPriority="high"
          />
        </div>
        <div className="hero-overlay"></div>
        <Bezugsplakette />

        <div className="hero-content">
          <div className="hero-content-left">
            <div className="eyebrow reveal">
              <span
                style={{
                  display: 'block',
                  width: '24px',
                  height: '1px',
                  background: 'currentColor',
                  flexShrink: 0,
                }}
              ></span>
              Sägeweg &middot; Therwil
            </div>
            <h1 className="reveal d1">
              Mehr Freiheit.<br />
              Mehr Garten.<br />
              <em>Mehr Zuhause.</em>
            </h1>
          </div>

          <div className="hero-content-right">
            <p className="hero-desc reveal d1">
              32 Eigentumswohnungen in zwei Häusern, mitten in Therwil. Mit grosszügigen
              Grundrissen, hochwertigen Materialien und einem begrünten Innenhof.
            </p>
            <div className="hero-aktionen reveal d2">
              <Link href="/wohnungen" className="btn-primary">
                Wohnungen entdecken
                <PfeilIcon />
              </Link>
            </div>
            <div className="hero-stats reveal d3">
              <div className="hero-stat">
                <div className="hero-stat-num">32</div>
                <div className="hero-stat-label">Eigentumswohnungen</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-num">2</div>
                <div className="hero-stat-label">Häuser mit Innenhof</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-num">
                  67–130 <sup>m²</sup>
                </div>
                <div className="hero-stat-label">Wohnfläche</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* ══ WOHNUNGEN ══ */}
      <section id="wohnungen">
        <div className="bezug-mobil">
          <Bezugsplakette />
        </div>
        <div className="wohnungen-grid">
          <div className="wohnungen-info">
            <div className="eyebrow reveal">Wohnungen</div>
            <h2 className="reveal d1">
              Eigentumswohnungen in Therwil.<br />Für jeden Lebensabschnitt.
            </h2>
            <p className="body-text reveal d2">
              32 Wohnungen in zwei Häusern, von 67 bis 130 m². Ob kompakt für Singles, Paare oder
              grosszügig für die ganze Familie mit eigenem Garten.
            </p>

            <ul className="wohntypen reveal d2">
              <li className="wohntyp">
                <span className="wohntyp-num">01</span>
                <span className="wohntyp-name">
                  2.5-Zimmer
                  <small>Für Singles &amp; Paare</small>
                </span>
                <span className="wohntyp-area">ab 67 m²</span>
              </li>
              <li className="wohntyp">
                <span className="wohntyp-num">02</span>
                <span className="wohntyp-name">
                  3.5 &amp; 4.5-Zimmer
                  <small>Für Familien und alle, die ein neues Zuhause mit vertrautem Wohnkomfort suchen.</small>
                </span>
                <span className="wohntyp-area">89–115 m²</span>
              </li>
              <li className="wohntyp">
                <span className="wohntyp-num">03</span>
                <span className="wohntyp-name">
                  Gartenwohnungen
                  <small>Eigener Garten &amp; Sitzplatz</small>
                </span>
                <span className="wohntyp-area">98–124 m²</span>
              </li>
              <li className="wohntyp">
                <span className="wohntyp-num">04</span>
                <span className="wohntyp-name">
                  Attikawohnungen
                  <small>Terrasse &amp; Panorama</small>
                </span>
                <span className="wohntyp-area">bis 130 m²</span>
              </li>
            </ul>

            <Link href="/wohnungen" className="btn-link reveal d3">
              Alle Wohnungen entdecken
              <PfeilIcon />
            </Link>
          </div>

          <Wohnungsgalerie />
        </div>
      </section>

      <div className="section-divider"></div>

      {/* ══ DAS PROJEKT ══ */}
      <section className="content-section" id="projekt">
        <div className="section-text">
          <div className="eyebrow reveal">Das Projekt</div>
          <h2 className="reveal d1">
            Ein Zuhause mit<br />Raum zum Leben.
          </h2>
          <p className="body-text reveal d2">
            Der Sägihof wird von zwei Häusern geprägt, die sich um einen gemeinsamen, begrünten
            Innenhof anordnen. Mit einem Spielplatz und viel Grün entsteht ein Ort, an dem sich das
            Leben im Sägihof abspielt.
          </p>
          <p className="body-text reveal d2">
            Unterirdisch verbindet die gemeinsame Einstellhalle die beiden Häuser.
          </p>
          <Link href="/projekt" className="btn-link reveal d3">
            Das Projekt entdecken
            <PfeilIcon />
          </Link>
        </div>
        <div className="section-image reveal d1">
          <Image
            src="/img/aussicht.webp"
            alt="Sägihof — Aussenansicht mit begrüntem Innenhof"
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
            quality={80}
          />
        </div>
      </section>

      <div className="section-divider"></div>

      {/* ══ LAGE ══ */}
      <section className="content-section reverse" id="lage">
        <div className="section-text">
          <div className="eyebrow reveal">Lage</div>
          <h2 className="reveal d1">
            Zentral gelegen,<br />gut verbunden.
          </h2>
          <p className="body-text reveal d2">
            Der Sägihof liegt zentral in Therwil und verbindet die Ruhe des Dorfes mit der Nähe zur
            Stadt. Einkaufsmöglichkeiten, Schulen und Freizeitangebote befinden sich in der
            Umgebung.
          </p>
          <p className="body-text reveal d2">
            Mit den Tramlinien ist Basel direkt erreichbar. Gleichzeitig bietet Therwil viel
            Grünraum, Landwirtschaftsflächen und Wald für Erholung und Freizeit.
          </p>
          <Link href="/lage" className="btn-link reveal d3">
            Lage entdecken
            <PfeilIcon />
          </Link>
        </div>
        <div className="section-image reveal">
          <Image
            src="/img/luftbild.webp"
            alt="Luftbild Sägihof — Zentrale Lage in Therwil"
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
            quality={80}
          />
          {/*
            Im Original lag hier auskommentiert ein Google-Maps-iFrame als Alternative
            zum Luftbild. Er enthielt keinen echten Einbettungscode ("?pb=...") und ist
            deshalb weiterhin nicht aktiv. Bei Bedarf: Google Maps → Teilen →
            Karte einbetten → den erzeugten iFrame hier einsetzen.
          */}
        </div>
      </section>

      <div className="section-divider"></div>

      <Kontakt
        titel={<>Interesse an<br />einer Wohnung?</>}
        variante="wohnung"
        personen={['BW', 'HV']}
        quelle="startseite"
      />

      <Footer />
    </div>
  );
}
