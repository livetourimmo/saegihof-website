'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { useEinwilligung } from './Einwilligung';

/**
 * Hinweisleiste am unteren Rand, solange noch keine Wahl getroffen wurde.
 *
 * Es gibt hier genau zwei Dinge zu entscheiden, und beide hängen zusammen:
 * die Reichweitenmessung und die eingebetteten Fremdinhalte. Eine
 * Auswahl nach vielen Kategorien wäre vorgetäuschte Genauigkeit — mehr als
 * diese Punkte gibt es auf dieser Webseite nicht.
 *
 * Beide Schaltflächen sind gleichwertig gestaltet; „Nur notwendige“ ist keine
 * versteckte Nebentür.
 *
 * Über den Knopf unten rechts (DatenschutzKnopf) oder die Fusszeile öffnet
 * sich dieselbe Leiste als Einstellungen, mit der aktuellen Wahl genannt.
 */
export default function Cookiebanner() {
  const { wahl, entscheiden, einstellungenOffen, einstellungenSchliessen } = useEinwilligung();
  const flaeche = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!einstellungenOffen) return;
    flaeche.current?.focus();
    const taste = (e: KeyboardEvent) => {
      if (e.key === 'Escape') einstellungenSchliessen();
    };
    window.addEventListener('keydown', taste);
    return () => window.removeEventListener('keydown', taste);
  }, [einstellungenOffen, einstellungenSchliessen]);

  if (wahl !== 'unbekannt' && !einstellungenOffen) return null;

  return (
    <div
      ref={flaeche}
      tabIndex={-1}
      className="cookiebanner"
      role="dialog"
      aria-labelledby="cookiebanner-titel"
    >
      <div className="cookiebanner-inner">
        <div className="cookiebanner-text">
          {einstellungenOffen && (
            <button type="button" className="cookiebanner-schliessen" onClick={einstellungenSchliessen}>
              Schliessen
            </button>
          )}
          <p id="cookiebanner-titel" className="cookiebanner-titel">
            {einstellungenOffen ? 'Datenschutz-Einstellungen' : 'Cookies und externe Inhalte'}
          </p>
          <p>
            Für den Betrieb dieser Webseite ist nichts davon nötig. Mit Ihrer Zustimmung messen wir
            die Nutzung mit Google Analytics und Cookies, messen den Erfolg unserer Werbung mit dem
            Meta-Pixel (Facebook/Instagram) und laden den Wohnungsnavigator und den virtuellen
            Rundgang von den Servern ihrer Anbieter. Lehnen Sie ab, werden
            keine Cookies gesetzt; Google Analytics läuft dann nur eingeschränkt im
            Einwilligungsmodus und erhält dabei Ihre IP-Adresse, aber nur cookielose Signale.
            Ihre Wahl gilt zwölf Monate und lässt sich jederzeit über den Knopf
            „Datenschutz-Einstellungen“ unten rechts ändern. Näheres in der{' '}
            <Link href="/datenschutz">Datenschutzerklärung</Link>.
          </p>
          {einstellungenOffen && wahl !== 'unbekannt' && (
            <p className="cookiebanner-aktuell">
              Aktuell: {wahl === 'alle' ? 'Alle akzeptiert' : 'Nur notwendige'}.
            </p>
          )}
        </div>
        <div className="cookiebanner-knoepfe">
          <button
            type="button"
            className="cookiebanner-btn"
            onClick={() => entscheiden('notwendig')}
          >
            Nur notwendige
          </button>
          <button
            type="button"
            className="cookiebanner-btn cookiebanner-btn-primaer"
            onClick={() => entscheiden('alle')}
          >
            Alle akzeptieren
          </button>
        </div>
      </div>
    </div>
  );
}
