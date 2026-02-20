# E-Mail-Template für n8n

## Datei

- **email-template.html** – HTML-E-Mail im AI-BUSINESS-SECRETS-Design (Blautöne, Plus Jakarta Sans, Logo-Bereich).

## Platzhalter für n8n

Im Template sind Platzhalter eingebaut, die du in n8n (z. B. im Node „Send Email“ oder „HTML“) ersetzen kannst:

| Platzhalter        | Beispiel / Verwendung |
|--------------------|-----------------------|
| `{{vorname}}`      | Vorname aus dem Geschenk-Formular (Tic-Tac-Toe) |
| `{{themen}}`       | Freitext „Wofür könntest du es gebrauchen?“ |
| `{{link}}`         | URL zum Geschenk (Download, Landingpage o. Ä.) |
| `{{impressum_url}}`| Voll-URL zur Impressum-Seite |
| `{{datenschutz_url}}` | Voll-URL zur Datenschutz-Seite |

## Verwendung in n8n

1. HTML-Inhalt aus `email-template.html` in n8n laden (z. B. aus Datei lesen oder als String).
2. Platzhalter per **Replace** oder **Set** mit Werten aus dem Workflow ersetzen (z. B. `$json.vorname`, `$json.themen`, feste URLs).
3. Ersetzten HTML-String im E-Mail-Node als **HTML Body** verwenden (wenn dein E-Mail-Node HTML unterstützt).

Beispiel-Ersetzungen (Pseudocode im n8n-Kontext):

- `{{vorname}}` → `{{ $json.vorname }}`
- `{{themen}}` → `{{ $json.themen }}`
- `{{link}}` → deine Geschenk-URL
- `{{impressum_url}}` → `https://deine-domain.de/impressum`
- `{{datenschutz_url}}` → `https://deine-domain.de/datenschutz`

## Design

- Header: Verlauf #09218b → #0d2aa3 → #5170ff
- Button: #5170ff (helles Blau)
- Schrift: Plus Jakarta Sans (Fallback: System-Sans)
- Responsive: Inhalt passt sich schmalen Viewports an.
