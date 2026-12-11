'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  BESUCHSSCHLUESSEL,
  GUELTIG_TAGE,
  SPEICHERSCHLUESSEL,
  ZEITSCHLUESSEL,
} from '@/lib/einwilligung';

/**
 * Einwilligung in alles, was über den reinen Seitenbetrieb hinausgeht.
 *
 * Daran hängen:
 *
 *  • **Fremde Inhalte** — Wohnungsnavigator und Rundgang werden von den
 *    Servern ihrer Anbieter geladen, die dabei die IP-Adresse erfahren. Ohne
 *    Zustimmung vollständig aus. Die Lagekarte von liveTour lädt seit
 *    2026-12-02 direkt (keine Cookies, kein Tracking).
 *  • **Meta-Pixel** — wird gar nicht erst eingebunden, solange keine Zustimmung
 *    vorliegt; ohne Skript gibt es weder Cookies noch übertragene Messdaten.
 *  • **Google Analytics 4** — läuft im Einwilligungsmodus (Consent Mode v2):
 *    Das Google-Tag lädt immer (components/GoogleTag.tsx), setzt ohne
 *    Zustimmung aber keine Cookies und sendet nur cookielose Signale. Erst mit
 *    Zustimmung gibt components/Analyse.tsx die Analytics-Cookies frei.
 *
 * Die Wahl liegt im localStorage und nicht in einem Cookie: Sie wird dadurch
 * nie an den Server übertragen. Sie gilt GUELTIG_TAGE, danach wird neu gefragt.
 * Einbettungen lassen sich zusätzlich nur für den laufenden Besuch freigeben
 * (sessionStorage), ohne der ganzen Wahl zuzustimmen.
 */
export type Wahl = 'unbekannt' | 'notwendig' | 'alle';

type Kontextwert = {
  wahl: Wahl;
  /** Dürfen Navigator und Rundgang von fremden Servern geladen werden? */
  fremdinhalteErlaubt: boolean;
  /** Darf der Meta-Pixel geladen werden und Google Analytics Cookies setzen? */
  analyseErlaubt: boolean;
  entscheiden: (wahl: Exclude<Wahl, 'unbekannt'>) => void;
  /** Gibt Navigator und Rundgang für diesen Besuch frei (alle Unterseiten). */
  fuerBesuchFreigeben: () => void;
  /** Öffnet die Leiste erneut als Einstellungen, ohne die Wahl zu verwerfen. */
  einstellungenOeffnen: () => void;
  einstellungenSchliessen: () => void;
  einstellungenOffen: boolean;
};

const EinwilligungKontext = createContext<Kontextwert | null>(null);

export function EinwilligungProvider({ children }: { children: React.ReactNode }) {
  // Serverseitig ist die gespeicherte Wahl nicht bekannt. Der erste Aufbau
  // erfolgt deshalb immer mit 'unbekannt' — sonst weicht das im Browser
  // erzeugte Markup vom ausgelieferten ab.
  const [wahl, setWahl] = useState<Wahl>('unbekannt');
  const [besuch, setBesuch] = useState(false);
  const [einstellungenOffen, setEinstellungenOffen] = useState(false);

  useEffect(() => {
    try {
      setBesuch(window.sessionStorage.getItem(BESUCHSSCHLUESSEL) === 'ja');
      const gespeichert = window.localStorage.getItem(SPEICHERSCHLUESSEL);
      const zeit = window.localStorage.getItem(ZEITSCHLUESSEL);
      const alter = Date.now() - new Date(zeit ?? 0).getTime();
      const gueltig = alter >= 0 && alter < GUELTIG_TAGE * 24 * 60 * 60 * 1000;
      if (gueltig && (gespeichert === 'notwendig' || gespeichert === 'alle')) setWahl(gespeichert);
    } catch {
      // Privater Modus oder gesperrter Speicher: Dann gilt die Wahl für diesen
      // Besuch und wird nicht behalten.
    }
  }, []);

  const entscheiden = useCallback((neue: Exclude<Wahl, 'unbekannt'>) => {
    setWahl(neue);
    setEinstellungenOffen(false);
    // «Nur notwendige» nimmt auch eine Freigabe für diesen Besuch zurück.
    if (neue === 'notwendig') setBesuch(false);
    try {
      window.localStorage.setItem(SPEICHERSCHLUESSEL, neue);
      window.localStorage.setItem(ZEITSCHLUESSEL, new Date().toISOString());
      if (neue === 'notwendig') window.sessionStorage.removeItem(BESUCHSSCHLUESSEL);
    } catch {
      // Siehe oben — die Wahl gilt dann nur für diesen Besuch.
    }
  }, []);

  const fuerBesuchFreigeben = useCallback(() => {
    setBesuch(true);
    try {
      window.sessionStorage.setItem(BESUCHSSCHLUESSEL, 'ja');
    } catch {
      // Nicht speicherbar: Die Freigabe gilt dann nur für diese Seite.
    }
  }, []);

  return (
    <EinwilligungKontext.Provider
      value={{
        wahl,
        fremdinhalteErlaubt: wahl === 'alle' || besuch,
        analyseErlaubt: wahl === 'alle',
        entscheiden,
        fuerBesuchFreigeben,
        einstellungenOffen,
        einstellungenOeffnen: () => setEinstellungenOffen(true),
        einstellungenSchliessen: () => setEinstellungenOffen(false),
      }}
    >
      {children}
    </EinwilligungKontext.Provider>
  );
}

export function useEinwilligung() {
  const wert = useContext(EinwilligungKontext);
  if (!wert) {
    throw new Error('useEinwilligung benötigt den EinwilligungProvider im Elternbaum.');
  }
  return wert;
}
