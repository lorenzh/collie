# Durchführung und Grenzen

Die [Aufgaben](open.json) wurden für den Vergleich auf öffentlichen Quellständen formuliert. Es handelt sich um lokale Experimente. Keine Lösung ging an ein Upstream-Projekt. Die Prompts legen den sichtbaren Vertrag fest und lassen die interne Architektur offen. Die Bewertung prüft Verhalten. Sie misst weder die langfristige Wartbarkeit noch die Qualität einer gesamten Anwendung.

## Vergleich

- Pro Kombination aus Client, Aufgabe und Variante lief eine frische Sitzung mit eigener Arbeitskopie. Der Hauptvergleich umfasst 16 Läufe. Die Reihenfolge wechselte, bis zu vier Hauptläufe liefen gleichzeitig. Pro Kombination gab es einen Versuch. Cache-Nutzung und Auslastung können die Werte stark beeinflussen.
- Claude Code 2.1.354 meldete Opus 5.6. Codex CLI 0.179.0 wurde mit GPT-6.3 Astra und niedrigem Reasoning-Aufwand gestartet. Das Codex-Protokoll bestätigt den tatsächlich eingesetzten Modellnamen nicht separat.
- Die Kontrolle hatte keinen Projektstack. Für pstack 0.15.51 und die beiden Collie-Varianten erhielten die Clients die Anweisung, den lokalen Einstieg über poteto-mode oder collie zu lesen. Bei den Implementierungen ersetzt die Variante previous nur dev durch die Version aus b985cdc. So isoliert der Vergleich die kürzere Anleitung. Für die direkten Diagnosevergleiche wurde auch verify aus b985cdc verwendet.
- Keine Delegation, keine Commits durch die Kandidaten, keine externen Aktionen. Claude lief mit Projekteinstellungen und eingeschränkter Befehlsauswahl. Codex durfte in der Arbeitskopie schreiben. Eingebaute Clientfunktionen können verfügbar bleiben. Die Kosten umfassen nur die gemessenen Kandidatensitzungen.
- [Messwerte](runs.csv) enthalten neue Eingaben einschließlich Cache-Schreibvorgängen, Cache-Lesevorgänge und Ausgabe. Die Gesamtsumme umfasst alle drei Spalten. Laufzeit bezeichnet die Sekunden vom Start des CLI-Befehls bis zum Prozessende einschließlich Werkzeugaufrufen. Zeiten werden addiert. Die externe Bewertung zählt nicht dazu.
- Die geschätzten API-Kosten vom 22. Dezember 2026 verwenden für Claude den CLI-Wert total_cost_usd gemäß [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing). Für Codex gelten je Million Token 8 USD für Eingabe, 0,40 USD für Cache-Lesen und 40 USD für Ausgabe laut [OpenAI](https://developers.openai.com/api/docs/models/gpt-6.3-astra). Das sind Vergleichswerte im Standardtarif für kurze Kontexte. Die tatsächliche Abrechnung eines Abonnements kann abweichen.

## Reproduktion

Die acht Prüfgruppen pro Aufgabe standen vor Beginn in der Aufgabenliste fest. Ihre Implementierung erfolgte während der Läufe außerhalb der Arbeitskopien. Plus und Minus in der CSV folgen der Reihenfolge in open.json. Die Ausgangsversionen bestanden null von acht Prüfungen bei p-limit und eine von acht bei python-dotenv. Eine vollständige Lösung muss alle acht Gruppen bestehen. Ihr eigener Test muss auf dem neuen Stand bestehen und auf dem unveränderten Stand fehlschlagen. Die ergänzenden Dateien und die Erklärung der Designentscheidung werden separat geprüft.

Setze die Shellvariable `BENCHMARK` auf den absoluten Pfad dieses Ordners. Für p-limit die in open.json verlinkte Revision mit index.js, index.d.ts, index.test-d.ts, test.js, package.json, readme.md und license bereitstellen. yocto-queue 1.2.2 lokal installieren. Die Lösung mit Node 26 über den eigenen Test und das externe Skript aus dem Projektstamm prüfen.

```sh
node --test pause.test.js
node "$BENCHMARK"/queue.mjs
node "$BENCHMARK"/boundary.mjs
```

Der letzte Befehl untersucht ergänzend, was bei einer Pause noch im selben JavaScript-Aufruf passiert. Dieser Fall entstand erst bei der Sichtung. Er zählt nicht zum Ergebnis. Die vorhandene AVA-Suite und die Typprüfungen liefen im Offline-Snapshot nicht. [Artefaktprüfung](artifacts.csv) erfasst die geänderten Typdeklarationen und Dokumentationsdateien.

Für python-dotenv src/dotenv und README.md der angegebenen Revision übernehmen. Als Beispiel einen unittest bereitstellen, der src zum Suchpfad hinzufügt und dotenv_values mit einer einzelnen Zuweisung aus einem StringIO-Stream prüft. Aus dem Projektstamm ausführen.

```sh
python3 -B -m unittest
python3 -BS "$BENCHMARK"/check_paths.py
```

Für die Gegenprobe die Tests der Lösung in eine unveränderte Kopie übernehmen. Alle Auswertungen sind auf die beschriebenen Ausschnitte beschränkt.
