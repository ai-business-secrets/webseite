export default function ImpressumPage() {
  return (
    <section className="pt-32 pb-24 md:pt-40 md:pb-32 px-6 bg-neutral-50/50 min-h-screen">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight mb-8">Impressum</h1>
        <p className="text-sm font-medium text-neutral-500 uppercase tracking-wider mb-4">Angaben gemäß § 5 TMG</p>
        <div className="space-y-1 text-neutral-700 mb-6">
          <p className="font-semibold text-neutral-900">AI BUSINESS SECRETS</p>
          <p>Andreas Spiegel</p>
          <p>Im Mediapark 4E</p>
          <p>50670 Köln</p>
        </div>
        <div className="space-y-4 text-neutral-700">
          <p>
            <span className="font-medium text-neutral-900">Kontakt:</span><br />
            E-Mail: <a href="mailto:mail@business-secrets.ai" className="text-[#5170ff] hover:underline">mail@business-secrets.ai</a>
          </p>
          <p>
            <span className="font-medium text-neutral-900">Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV:</span><br />
            Andreas Spiegel<br />
            Im Mediapark 4E, 50670 Köln
          </p>
          <p className="text-sm text-neutral-600 mt-8">
            Umsatzsteuer-ID: Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG wird bei Bedarf nachgestellt.
          </p>
          <p className="text-sm text-neutral-600">
            Handelsregister: Eintragung erfolgt bei bestehender Firma im zuständigen Registergericht.
          </p>
          <p className="text-sm text-neutral-600 mt-6">
            EU-Streitschlichtung: Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:{' '}
            <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer" className="text-[#5170ff] hover:underline">https://ec.europa.eu/consumers/odr</a>.
          </p>
          <p className="text-sm text-neutral-600">
            Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
          </p>
          <p className="text-sm text-neutral-600 mt-6">
            <span className="font-medium text-neutral-900">Haftung für Inhalte:</span> Als Diensteanbieter sind wir für eigene Inhalte nach den allgemeinen Gesetzen verantwortlich. Für die Inhalte verlinkter externer Seiten übernehmen wir keine Haftung.
          </p>
          <p className="text-sm text-neutral-600">
            <span className="font-medium text-neutral-900">Urheberrecht:</span> Die durch die Betreiber erstellten Inhalte unterliegen dem deutschen Urheberrecht. Vervielfältigung nur mit schriftlicher Zustimmung.
          </p>
        </div>
      </div>
    </section>
  )
}
