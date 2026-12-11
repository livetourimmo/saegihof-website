'use client';

import { useEinwilligung } from './Einwilligung';

/**
 * Verweis in der Fusszeile, mit dem sich die Abfrage erneut öffnen lässt.
 *
 * Die Leiste erscheint wieder als Einstellungen, die aktuelle Wahl bleibt
 * bis zur neuen Entscheidung bestehen. Wählt man dort „Nur notwendige“,
 * verschwinden Meta-Pixel und Einbettungen sofort wieder aus dem Baum, und
 * Google Analytics fällt auf „denied“ zurück; die _ga-Cookies werden gelöscht.
 *
 * Sieht aus wie die übrigen Fusszeilenverweise, ist aber eine Schaltfläche:
 * Es wird keine Seite aufgerufen, sondern etwas verändert.
 */
export default function Cookieeinstellungen() {
  const { einstellungenOeffnen } = useEinwilligung();

  return (
    <button type="button" className="footer-einstellungen" onClick={einstellungenOeffnen}>
      Cookie-Einstellungen
    </button>
  );
}
