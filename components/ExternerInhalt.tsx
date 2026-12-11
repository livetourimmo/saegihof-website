'use client';

import Link from 'next/link';
import { useEinwilligung } from './Einwilligung';

/**
 * Sperre vor einer Einbettung Dritter.
 *
 * Solange keine Einwilligung vorliegt, werden die Kinder gar nicht erst
 * gerendert — ein iFrame, das nicht im Baum steht, baut auch keine Verbindung
 * auf. Das ist der entscheidende Punkt: Ein Banner, das erst nach dem Laden
 * fragt, hätte keine Wirkung.
 *
 * Zusätzlich zur allgemeinen Einwilligung lassen sich die Einbettungen für den
 * laufenden Besuch freigeben (alle Unterseiten, bis der Tab geschlossen wird),
 * ohne Statistik und Meta-Pixel zuzustimmen. Dauerhaft gespeichert wird dabei
 * nichts.
 */
export default function ExternerInhalt({
  anbieter,
  beschreibung,
  children,
}: {
  /** Name des Anbieters, der in der Sperrfläche genannt wird. */
  anbieter: string;
  /** Was an dieser Stelle erscheinen würde. */
  beschreibung: string;
  children: React.ReactNode;
}) {
  const { fremdinhalteErlaubt, entscheiden, fuerBesuchFreigeben } = useEinwilligung();

  if (fremdinhalteErlaubt) return <>{children}</>;

  return (
    <div className="externer-inhalt">
      <div className="externer-inhalt-inner">
        <p className="externer-inhalt-titel">{beschreibung}</p>
        <p className="externer-inhalt-text">
          Dieser Inhalt wird von {anbieter} geladen. Dabei wird Ihre IP-Adresse an den Anbieter
          übermittelt. Näheres in der <Link href="/datenschutz">Datenschutzerklärung</Link>.
        </p>
        <div className="externer-inhalt-knoepfe">
          <button
            type="button"
            className="externer-inhalt-btn externer-inhalt-btn-primaer"
            onClick={fuerBesuchFreigeben}
          >
            Für diesen Besuch laden
          </button>
          <button
            type="button"
            className="externer-inhalt-btn"
            onClick={() => entscheiden('alle')}
          >
            Alle Dienste immer erlauben
          </button>
        </div>
        <p className="externer-inhalt-hinweis">
          „Für diesen Besuch laden“ gilt, bis Sie den Tab schliessen. „Alle Dienste immer erlauben“
          entspricht „Alle akzeptieren“ (auch Statistik und Meta-Pixel) und lässt sich über
          „Datenschutz-Einstellungen“ unten rechts jederzeit ändern.
        </p>
      </div>
    </div>
  );
}
