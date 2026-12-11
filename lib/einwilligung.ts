/**
 * Speicherschlüssel der Einwilligung im localStorage. Werte: 'notwendig' oder
 * 'alle'. Eigene Datei, weil ihn sowohl die Client-Komponente
 * components/Einwilligung.tsx als auch das Inline-Skript in
 * components/GoogleTag.tsx (Server) lesen.
 *
 * Mit dem Meta-Pixel kam ein weiterer Anbieter hinzu. Der Schlüssel -v2 holt
 * die Zustimmung erneut ein; eine frühere Wahl kannte Meta noch nicht.
 */
export const SPEICHERSCHLUESSEL = 'saegihof-einwilligung-v2';

/** Zeitpunkt der Wahl (ISO-Datum). Ohne ihn oder nach GUELTIG_TAGE wird neu gefragt. */
export const ZEITSCHLUESSEL = 'saegihof-einwilligung-zeit';

/** Nach dieser Zeit verfällt die Wahl und die Leiste fragt erneut. */
export const GUELTIG_TAGE = 365;

/**
 * Freigabe der Einbettungen nur für diesen Besuch («Für diesen Besuch laden»):
 * im sessionStorage, über alle Unterseiten, bis der Tab geschlossen wird.
 */
export const BESUCHSSCHLUESSEL = 'saegihof-einwilligung-besuch';
