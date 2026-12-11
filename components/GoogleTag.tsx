import { SPEICHERSCHLUESSEL, ZEITSCHLUESSEL } from '@/lib/einwilligung';

/**
 * Google-Tag im Einwilligungsmodus (Consent Mode v2).
 *
 * Das Tag steht immer im <head>, damit Google es findet. Bevor es lädt, gilt
 * für alle Speicherarten „denied“: Ohne Zustimmung setzt Google keine Cookies
 * und sendet nur cookielose Signale. Hat der Besucher früher „Alle
 * akzeptieren“ gewählt, wird das hier sofort aus dem gespeicherten Entscheid
 * übernommen, damit der erste Seitenaufruf nicht verloren geht. Spätere
 * Änderungen meldet components/Analyse.tsx.
 *
 * Werbefunktionen bleiben immer abgelehnt; die Seite nutzt keine Google-Werbung.
 *
 * Gemessen wird nur, wo NEXT_PUBLIC_GA_ID gesetzt ist. In Vercel steht die
 * Variable nur für Production; Vorschauen und lokale Builds geben daher weder
 * dieses Skript noch das Tag aus.
 */
export default function GoogleTag() {
  const messId = process.env.NEXT_PUBLIC_GA_ID;
  if (!messId) return null;

  const einrichten = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
var statistik = false;
try {
  var alter = Date.now() - new Date(localStorage.getItem(${JSON.stringify(ZEITSCHLUESSEL)}) || 0).getTime();
  statistik = localStorage.getItem(${JSON.stringify(SPEICHERSCHLUESSEL)}) === 'alle' && alter >= 0 && alter < 365 * 24 * 60 * 60 * 1000;
} catch (e) {}
gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: statistik ? 'granted' : 'denied',
  wait_for_update: 500
});
gtag('js', new Date());
gtag('config', ${JSON.stringify(messId)});`;

  return (
    <>
      <script id="google-tag-einwilligung" dangerouslySetInnerHTML={{ __html: einrichten }} />
      {/* gtag.js erst nach dem Laden der Seite (googleTagNachladen unten). */}
      <script id="google-tag-laden" dangerouslySetInnerHTML={{ __html: googleTagNachladen(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(messId)}`) }} />
    </>
  );
}

/**
 * Laedt gtag.js erst nach dem load-Ereignis, sobald der Browser Zeit hat
 * (spaetestens nach 2 s). So konkurriert der Tag (~180 KB) nicht mit dem
 * Startbild. Die Einwilligung (Consent Mode v2) ist vorher schon gesetzt; alle
 * gtag-Befehle warten bis dahin in dataLayer. Entscheid 2026-12-02.
 */
function googleTagNachladen(quelle: string): string {
  const url = JSON.stringify(quelle).replace(/</g, "\\u003c");
  return (
    "(function(){function l(){var s=document.createElement(\"script\");s.async=true;s.src=" +
    url +
    ";document.head.appendChild(s)}function w(){\"requestIdleCallback\"in window?requestIdleCallback(l,{timeout:2000}):setTimeout(l,1)}" +
    "document.readyState===\"complete\"?w():addEventListener(\"load\",w,{once:true})})();"
  );
}
