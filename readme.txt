=== Rot Faq Block ===
Contributors:      The WordPress Contributors
Tags:              block
Tested up to:      6.8
Stable tag:        0.1.0
License:           GPL-2.0-or-later
License URI:       https://www.gnu.org/licenses/gpl-2.0.html

Example block scaffolded with Create Block tool.

== Description ==

This is the long description. No limit, and you can use Markdown (as well as in the following sections).

For backwards compatibility, if this section is missing, the full length of the short description will be used, and
Markdown parsed.

== Installation ==

This section describes how to install the plugin and get it working.

e.g.

1. Upload the plugin files to the /wp-content/plugins/rot-faq-block directory, or install the plugin through the WordPress plugins screen directly.
1. Activate the plugin through the 'Plugins' screen in WordPress


== Frequently Asked Questions ==

= A question that someone might have =

An answer to that question.

= What about foo bar? =

Answer to foo bar dilemma.

== Screenshots ==

1. This screen shot description corresponds to screenshot-1.(png|jpg|jpeg|gif). Note that the screenshot is taken from
the /assets directory or the directory that contains the stable readme.txt (tags or trunk). Screenshots in the /assets
directory take precedence. For example, /assets/screenshot-1.png would win over /tags/4.3/screenshot-1.png
(or jpg, jpeg, gif).
2. This is the second screen shot

== Changelog ==

= 0.1.0 =
* Release

== Arbitrary section ==

You may provide arbitrary sections, in the same format as the ones above. This may be of use for extremely complicated
plugins where more information needs to be conveyed that doesn't fit into the categories of "description" or
"installation." Arbitrary sections will be shown below the built-in sections outlined above.



github ist verbunden mitm repo
…
Perfekt. Die readme.txt ist noch das unveränderte Standard-Scaffold von @wordpress/create-block. Das ersetzen wir jetzt durch unsere eigene Dokumentation.

Ich würde die readme.txt beibehalten, da sie dem WordPress-Plugin-Standard entspricht, und eine separate README.md für GitHub später ergänzen.

1. readme.txt komplett ersetzen
=== ROT FAQ Block ===
Contributors: r.ot
Tags: block, faq, accordion, gutenberg
Requires at least: 6.8
Tested up to: 6.8
Requires PHP: 7.4
Stable tag: 0.1.3
License: GPL-2.0-or-later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Schlanker Gutenberg-Block für individuelle FAQ-Accordions.

== Description ==

ROT FAQ Block bietet einen nativen Gutenberg-Block
zur Erstellung und Darstellung häufig gestellter Fragen.

Funktionen:

* Beliebig viele Fragen und Antworten pro Block
* RichText-Editor für formatierte Antworten
* Animiertes Accordion
* Automatisches Schließen anderer Antworten
* ARIA-Attribute für barrierearme Bedienung
* Eigene JavaScript-Events
* Keine externen Frontend-Abhängigkeiten
* Unabhängig von ACF und Bootstrap
* Bewusst ohne Schema.org-Markup

== Installation ==

1. Plugin-Ordner nach /wp-content/plugins/ kopieren.
2. ROT FAQ Block aktivieren.
3. Im Gutenberg-Editor den Block "FAQ Accordion" hinzufügen.

== Development ==

Block namespace: rot/faq-accordion

Source: src/
Compiled assets: build/

Installation der npm-Abhängigkeiten:
npm ci

Development:
npm run start

Production build:
npm run build

Release ZIP:
npm run plugin-zip

Die kompilierten Assets werden mitversioniert.

== JavaScript Events ==

rotFaqOpen
rotFaqClose

Beide Events bubblen und stellen über event.detail
folgende Elemente bereit:

* item
* question
* answer

== Changelog ==

= 0.1.3 =
* RichText-Unterstützung für Antworten.
* JavaScript-Events für Öffnen und Schließen.
* Konsolidierter Stand für die GitHub-Versionierung.

= 0.1.0 - 0.1.2 =
* Initiale Entwicklung des FAQ-Accordions.
* Frühere Entwicklungsstände nicht separat dokumentiert.
Die Versionsangaben und Events stimmen mit dem vorliegenden Release-ZIP überein.






