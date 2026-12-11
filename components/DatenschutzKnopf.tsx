'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useEinwilligung } from './Einwilligung';

/**
 * Dauerhaft sichtbarer Knopf unten rechts: öffnet die Einstellungen, damit
 * sich eine Wahl (auch ein reflexartiges „Nur notwendige“) jederzeit ändern
 * lässt. Ergänzt „Cookie-Einstellungen“ in der Fusszeile.
 *
 * Erscheint erst, wenn entschieden wurde (vorher ist die Leiste offen), und
 * nicht, solange die Einstellungen offen sind. Auf der Startseite steht der
 * runde Hinweis „Bezug ab“ unten rechts im ersten Bild; der Knopf erscheint
 * dort deshalb erst, wenn das Startbild halb verlassen ist.
 */
export default function DatenschutzKnopf() {
  const { wahl, einstellungenOffen, einstellungenOeffnen } = useEinwilligung();
  const startseite = usePathname() === '/';
  const [gescrollt, setGescrollt] = useState(false);

  useEffect(() => {
    const scrollen = () => setGescrollt(window.scrollY > window.innerHeight * 0.5);
    scrollen();
    window.addEventListener('scroll', scrollen, { passive: true });
    return () => window.removeEventListener('scroll', scrollen);
  }, []);

  if (wahl === 'unbekannt' || einstellungenOffen || (startseite && !gescrollt)) return null;

  return (
    <button
      type="button"
      className="datenschutz-knopf"
      onClick={einstellungenOeffnen}
      aria-label="Datenschutz-Einstellungen"
      title="Datenschutz-Einstellungen"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20">
        <path
          d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="m8.8 12.2 2.2 2.2 4.2-4.4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
