export default function DatenschutzPage() {
  return (
    <section className="pt-32 pb-24 md:pt-40 md:pb-32 px-8 sm:px-10 bg-neutral-50/50 min-h-screen">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight mb-2">Datenschutzerklärung</h1>
        <p className="text-sm text-neutral-500 mb-10">Stand: {new Date().toLocaleDateString('de-DE')}</p>

        <div className="space-y-8 text-neutral-700">
          <div>
            <h2 className="text-lg font-semibold text-neutral-900 mb-2">1. Verantwortlicher</h2>
            <p>
              Verantwortlich für die Datenverarbeitung auf dieser Website ist:<br />
              <strong>AI BUSINESS SECRETS</strong><br />
              Andreas Spiegel<br />
              Im Mediapark 4E<br />
              50670 Köln<br />
              E-Mail: <a href="mailto:mail@business-secrets.ai" className="text-[#5170ff] hover:underline">mail@business-secrets.ai</a>
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-neutral-900 mb-2">2. Erhebung und Speicherung personenbezogener Daten</h2>
            <p className="mb-3">
              Beim Aufruf dieser Website werden durch den Browser automatisch Informationen an den Server gesendet (u. a. IP-Adresse, Datum/Uhrzeit, aufgerufene Seiten, Browsertyp). Diese Daten werden ausschließlich zur Gewährleistung eines störungsfreien Betriebs ausgewertet und nicht mit anderen Datenquellen zusammengeführt.
            </p>
            <p>
              Sofern Sie uns per Kontaktformular, E-Mail oder im Rahmen einer Newsletter-Anmeldung Daten (z. B. Name, E-Mail) mitteilen, werden diese ausschließlich zur Bearbeitung Ihrer Anfrage bzw. zum Versand des Newsletters verwendet und nicht an Dritte weitergegeben.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-neutral-900 mb-2">3. Newsletter</h2>
            <p>
              Bei Anmeldung zum Newsletter werden Ihre angegebenen Daten (z. B. Vorname, E-Mail) verarbeitet, um Ihnen den Newsletter zuzusenden. Die Anmeldung erfolgt auf Grundlage Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Sie können die Einwilligung jederzeit widerrufen (z. B. per E-Mail an mail@business-secrets.ai oder über einen Abmeldelink im Newsletter). Die Rechtmäßigkeit der bereits erfolgten Verarbeitung bleibt davon unberührt.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-neutral-900 mb-2">4. Cookies</h2>
            <p>
              Diese Website setzt gegebenenfalls technisch notwendige Cookies ein, die für den Betrieb der Seite erforderlich sind. Darüber hinaus können Analyse- oder Marketing-Cookies nur mit Ihrer Einwilligung gesetzt werden. Sie können Ihre Cookie-Einstellungen in Ihrem Browser anpassen.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-neutral-900 mb-2">5. Ihre Rechte</h2>
            <p className="mb-3">
              Sie haben gegenüber dem Verantwortlichen u. a. folgende Rechte:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Recht auf Auskunft (Art. 15 DSGVO)</li>
              <li>Recht auf Berichtigung (Art. 16 DSGVO)</li>
              <li>Recht auf Löschung (Art. 17 DSGVO)</li>
              <li>Recht auf Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
              <li>Recht auf Datenübertragbarkeit (Art. 20 DSGVO)</li>
              <li>Widerspruchsrecht (Art. 21 DSGVO)</li>
              <li>Recht auf Widerruf der Einwilligung (Art. 7 Abs. 3 DSGVO)</li>
              <li>Recht auf Beschwerde bei einer Aufsichtsbehörde</li>
            </ul>
            <p className="mt-3">
              Zur Ausübung Ihrer Rechte wenden Sie sich bitte an: <a href="mailto:mail@business-secrets.ai" className="text-[#5170ff] hover:underline">mail@business-secrets.ai</a>
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-neutral-900 mb-2">6. Speicherdauer</h2>
            <p>
              Personenbezogene Daten werden nur so lange gespeichert, wie es für die Erfüllung des Verarbeitungszwecks erforderlich ist oder gesetzliche Aufbewahrungsfristen bestehen. Nach Wegfall des Zwecks bzw. Ablauf der Fristen werden die Daten gelöscht.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-neutral-900 mb-2">7. Änderungen</h2>
            <p>
              Wir behalten uns vor, diese Datenschutzerklärung anzupassen, um sie an geänderte Rechtslage oder bei inhaltlichen Änderungen der Website zu aktualisieren. Die jeweils aktuelle Version finden Sie auf dieser Seite.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
