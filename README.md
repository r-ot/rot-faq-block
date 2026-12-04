# ROT FAQ Block

Schlanker, nativer Gutenberg-Block für individuelle FAQ-Accordions in WordPress. Entwickelt von [r.ot](https://r-ot.at/).

**Version:** 0.1.3 · **Lizenz:** GPL-2.0-or-later

## Funktionen

- Beliebig viele Fragen und Antworten pro Block hinzufügen und entfernen.
- Formatierte Antworten über Gutenberg RichText (fett, kursiv, Links).
- Animiertes Accordion mit automatischem Schließen anderer Antworten innerhalb desselben Blocks.
- Native Buttons, semantische Überschriften und ARIA-Attribute.
- Eigene JavaScript-Events für zusätzliche Theme-Interaktionen.
- Keine externen Frontend-Bibliotheken, keine Abhängigkeit von ACF oder Bootstrap.
- Keine automatische Schema.org-Ausgabe; Fokus auf Inhalt und Darstellung.

## Voraussetzungen

- WordPress ab 6.8
- PHP ab 7.4
- Node.js und npm ausschließlich für die Entwicklung und den Build

## Installation

Den Ordner `rot-faq-block` inklusive `build/` und `rot-faq-block.php` nach `wp-content/plugins/` kopieren. Alternativ ein installierbares Plugin-ZIP über das WordPress-Backend hochladen.

1. Plugin **Rot Faq Block** aktivieren.
2. Im Gutenberg-Editor den Block **FAQ Accordion** hinzufügen.
3. Fragen und Antworten eingeben, speichern und im Frontend prüfen.

Die kompilierten Assets werden mitversioniert. Für die Verwendung des vorhandenen Builds ist kein npm erforderlich.

## Entwicklung

```bash
npm ci
npm run start
```

`npm run start` startet den Watch-Build. Für einen einmaligen Production-Build:

```bash
npm run build
```

Weitere npm-Scripts:

| Befehl | Zweck |
| --- | --- |
| `npm run lint:js` | JavaScript prüfen |
| `npm run lint:css` | Stylesheets prüfen |
| `npm run format` | Quellcode formatieren |
| `npm run plugin-zip` | Plugin-ZIP erzeugen |

Das ZIP nach dem Erzeugen auf die erwartete Plugin-Struktur und die benötigten Build-Dateien prüfen. Ein automatisierter GitHub-Release-Workflow ist vorgesehen, aber noch nicht eingerichtet.

## Projektstruktur

```text
rot-faq-block/
├── src/rot-faq-block/
│   ├── block.json
│   ├── edit.js
│   ├── save.js
│   ├── index.js
│   ├── view.js
│   ├── editor.scss
│   └── style.scss
├── build/
│   ├── blocks-manifest.php
│   └── rot-faq-block/
├── package.json
├── package-lock.json
├── rot-faq-block.php
├── readme.txt
└── README.md
```

`src/` ist die Grundlage für Änderungen. `build/` enthält die generierten Assets und wird nicht direkt bearbeitet. `node_modules/` und erzeugte ZIP-Dateien bleiben außerhalb der Git-Versionierung.

## Block-Architektur

Der Block ist unter `rot/faq-accordion` registriert. Die Fragen und Antworten liegen in den Block-Attributen `items`; `blockUid` dient zur Erzeugung der Antwort-IDs. Gutenberg speichert das Frontend-Markup statisch im Beitragsinhalt. Das Frontend-Script steuert das Öffnen, Schließen und die Animation der Antworten.

### CSS-Schnittstellen

| Selektor | Funktion |
| --- | --- |
| `.rot-faq-accordion` | Accordion-Wrapper |
| `.rot-faq-item` | Einzelner FAQ-Eintrag |
| `.rot-faq-question-heading` | Überschrift |
| `.rot-faq-question` | Toggle-Button |
| `.rot-faq-question-text` | Fragetext |
| `.rot-faq-icon` | Toggle-Icon |
| `.rot-faq-answer` | Antwortbereich |
| `.rot-faq-question[aria-expanded="true"]` | Geöffneter Zustand |

Projektspezifische Styles können im Child-Theme ergänzt werden. Änderungen am gespeicherten Block-Markup müssen mit bestehenden Gutenberg-Inhalten kompatibel bleiben.

### JavaScript-Events

Die Events `rotFaqOpen` und `rotFaqClose` werden am jeweiligen FAQ-Eintrag ausgelöst und bubblen. `event.detail` enthält `item`, `question` und `answer` als DOM-Elemente. Die Events werden beim Zustandswechsel ausgelöst, nicht erst nach Ende der Animation.

```javascript
document.addEventListener('rotFaqOpen', function(event) {
    const { item, question, answer } = event.detail;
    // Eigene Theme-Interaktion.
});
```

## Versionspflege

Bei künftigen Releases die Version in `rot-faq-block.php`, `package.json`, `package-lock.json`, `src/rot-faq-block/block.json`, `readme.txt` und `README.md` synchron halten. Anschließend den Build erzeugen, die Änderungen prüfen und gemeinsam mit den generierten Assets committen. Release-Tags folgen dem Format `v0.1.3`.

## Bekannte Einschränkungen / Roadmap

- Animations-Timeouts bei schnellen Zustandswechseln absichern.
- Eindeutigkeit der Antwort-IDs beim Duplizieren eines Blocks prüfen.
- Verhalten ohne JavaScript verbessern (Antworten sind derzeit initial verborgen).
- Frontend-Styles über CSS Custom Properties konfigurierbar machen.
- Automatisierten Build- und Release-Workflow mit GitHub Actions einrichten.

## Changelog

### v0.1.3

- RichText-Unterstützung für Antworten.
- JavaScript-Events für Öffnen und Schließen.
- Konsolidierter Entwicklungsstand für die GitHub-Versionierung.

### v0.1.0–v0.1.2

- Initiale Entwicklung des FAQ-Accordions; frühere Entwicklungsstände nicht separat dokumentiert.

## Lizenz

[GPL-2.0-or-later](https://www.gnu.org/licenses/gpl-2.0.html)
