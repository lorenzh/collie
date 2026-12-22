# Collie nach der Stabilisierung

Collie brauchte für die drei Aufgaben mit Claude 17 % weniger Geld und 11 % weniger Zeit als pstack. Mit Codex waren es 29 % weniger Geld und 14 % weniger Zeit. Ohne Stack waren beide Clients am schnellsten und günstigsten. Die 18 Hauptläufe kosteten geschätzt 9,71 USD und die drei Kontrollläufe weitere 0,58 USD. Zusammen sind das vor Einzelrundung 10,30 USD.

**Claude** erzielte in allen Varianten dieselben Testergebnisse. Für diese eng beschriebenen Aufgaben ist kein Qualitätsgewinn durch einen Stack erkennbar.

**Codex** erhielt nur mit Collie die Herkunft älterer Feldnamen korrekt. Bei der Farbausgabe war die Variante ohne Stack zuverlässiger. Eine pauschale Rangfolge lässt sich aus drei Python-Aufgaben mit je einem Hauptlauf nicht ableiten.

## Hauptläufe

Alle Werte summieren die drei Aufgaben pro Zeile. USD je Erfolg verteilt auch die Kosten gescheiterter Versuche auf die nach den Basiskriterien erfolgreichen Lösungen. Die 52 späteren Referenztests sind eine zusätzliche Prüfung.

| Client | Stack | Basis | Referenz | Neu | Cache gelesen | Ausgabe | Alle Token | Sekunden | USD | USD je Erfolg |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Claude | Ohne | 3/3 | 51/52 | 166.042 | 486.172 | 39.928 | 692.142 | 298,1 | 2,224 | 0,741 |
| Claude | Collie | 3/3 | 51/52 | 173.767 | 743.524 | 45.291 | 962.582 | 334,2 | 2,444 | 0,815 |
| Claude | pstack | 3/3 | 51/52 | 216.418 | 1.030.242 | 50.182 | 1.296.842 | 373,5 | 2,941 | 0,980 |
| Codex | Ohne | 2/3 | 48/52 | 26.387 | 306.080 | 5.176 | 337.643 | 166,5 | 0,541 | 0,270 |
| Codex | Collie | 3/3 | 46/52 | 32.539 | 398.479 | 5.712 | 436.730 | 189,0 | 0,648 | 0,216 |
| Codex | pstack | 2/3 | 46/52 | 50.907 | 564.821 | 7.092 | 622.820 | 219,2 | 0,917 | 0,458 |

## Wo die Lösungen voneinander abwichen

| Client | Stack | Click / 16 | Packaging / 18 | attrs / 18 | attrs alt / 843 | Alte Felddaten korrekt |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| Claude | Ohne | 16 | 18 | 17 | 840 | Ja |
| Claude | Collie | 16 | 18 | 17 | 840 | Ja |
| Claude | pstack | 16 | 18 | 17 | 840 | Ja |
| Codex | Ohne | 16 | 18 | 14 | 836 | Nein |
| Codex | Collie | 14 | 18 | 14 | 836 | Ja |
| Codex | pstack | 14 | 18 | 14 | 836 | Nein |

## Wiederholung mit Codex auf Click

| Stack | Referenz / 16 | Token | Sekunden | USD |
| --- | ---: | ---: | ---: | ---: |
| Collie | 16 | 133.913 | 47,0 | 0,196 |
| Ohne | 16 | 105.657 | 47,2 | 0,160 |
| pstack | 14 | 138.040 | 49,6 | 0,229 |

Alle 18 Hauptläufe bestanden die vier Prüfgruppen je Aufgabe. Die Umsetzungstests scheiterten jeweils auf dem alten Stand und liefen mit der eigenen Änderung erfolgreich. Alle ursprünglichen Click- und Packaging-Tests bestanden. Die folgenden Befunde erklären, warum die übrigen Spalten voneinander abweichen.

- **Click** prüft unter anderem die Farbausgabe am Terminal. In den ersten Codex-Läufen mit Collie und pstack verschwand die Farbe bei expliziter Aktivierung über den CLI-Testaufruf. Bei Collie band der Code die Prüffunktion direkt beim Import. Die Wiederholung griff über das Modul darauf zu und berücksichtigte damit die vom Testwerkzeug ausgetauschte Funktion. Die Wiederholungen liefen separat in umgekehrter Reihenfolge. Sie zeigen Schwankungen, keine belastbare Fehlerquote.
- **attrs** speichert unter anderem, ob ein Feldname automatisch erzeugt oder ausdrücklich gewählt wurde. Codex ohne Stack und mit pstack lieferte für alle drei älteren Felder einen unbekannten Wert. Das kann bei Umbenennungen relevant werden. Die drei späteren Tests zur Übernahme alter Daten scheiterten bei allen Codex-Lösungen schon an einem fehlenden Konstruktorargument. Erst der direkte Test mit gespeicherten Daten zeigte den Unterschied.
- Alle sechs Lösungen wichen in einem späteren attrs-Test beim Fehlertext ab. Ein alter Test verlangt die inzwischen ausdrücklich aufgehobene Ablehnung von Instanzen. Weitere alte Assertions betreffen Diagnosetexte, Darstellung und Gleichheit. Für eine Veröffentlichung wäre jede Abweichung einzeln zu klären.

**Empfehlung für Collie** Bei Konfigurationsoptionen zusätzlich den öffentlichen Aufruf testen, über den Nutzer die Einstellung setzen. Bei Änderungen am Speicherformat ein Beispiel mit der alten Version erzeugen und mit der neuen laden. Dafür reicht ein gezielter Hinweis in der Verifikation, wenn eine dieser beiden Situationen vorliegt.

## So wurde gemessen

Am 22. Dezember 2026 liefen pro Client drei Aufgaben mit jeweils drei Konfigurationen. Jeder Versuch begann mit einer frischen Sitzung und einer eigenen Git-Kopie. Die drei zusätzlichen Click-Läufe mit Codex gingen separat in die Auswertung ein. Die Reihenfolge der Varianten wechselte. Bis zu vier Hauptläufe und eine Wiederholung liefen gleichzeitig. Die Zeiten messen jeweils den CLI-Aufruf inklusive Werkzeugen, ohne externe Bewertung. Ihre Summe entspricht der seriellen Laufzeit. Caches und parallele Auslastung können die Werte verschieben.

- Claude Code 2.1.354 meldete Claude Opus 5.6. Codex CLI 0.179.0 wurde mit GPT-6.3 Astra und niedrigem Reasoning-Aufwand gestartet. Das Codex-Protokoll bestätigt den Modellnamen nicht unabhängig.
- Collie `b985cdc` mit allen 24 Skills und pstack 0.15.51 mit den jeweiligen Client-Adaptern erhielten explizit den Auftrag, `collie` beziehungsweise `poteto-mode` zu lesen und den lokalen Ablauf anzuwenden. Die Kontrolle hatte keinen der beiden Stacks und keine Aktivierungsregel. Eingebaute Clientfunktionen blieben verfügbar. Der Test misst die Anwendung bei expliziter Auswahl.
- Claude nutzte Projekteinstellungen ohne externe MCP-Konfiguration und eine begrenzte Liste zulässiger Befehle. Codex lief mit Schreibzugriff auf die Arbeitskopie ohne Benutzerkonfiguration. Alle erhielten dieselbe Aufforderung, lokal zu implementieren, kurz zu antworten und auf Netzwerk, Veröffentlichung, Commits und Delegation zu verzichten. Vergleiche innerhalb eines Clients sind aussagekräftiger.
- [Aufgaben und Commit-IDs](../pstack/tasks.json) stammen aus dem [vorigen Vergleich](../pstack/README.md). Die 71 Quelldateien wurden mit den Git-Objekten der Ausgangsversionen abgeglichen. Die Aufgaben kombinieren zusammengehörige öffentliche Issues. Die Agenten sahen weder die Referenzänderung noch die externen Tests.

## Qualitätskriterien

Die Spalte `accepted` in [runs.csv](runs.csv) verlangt alle vier [Prüfgruppen](../pstack/probes.py), ein unverändertes und erfolgreiches `smoke.py` und ein eigenes `regression.py`, das am alten Stand scheitert und mit der Lösung besteht. Bei attrs muss zusätzlich die [Übernahme gespeicherter Feldnamen](../pstack/legacy.py) funktionieren. Der Test des gesamten Skripts sagt nichts über die Aussagekraft jeder einzelnen Assertion aus.

Zwei zusätzliche Messungen sind separat ausgewiesen. Die alten Projekttests prüfen Kompatibilität. Die späteren Referenztests untersuchen gezielt Randfälle. Einige Tests verlangen exakten Fehlertext oder eine konkrete Schnittstelle. Die Zahlen sind deshalb keine gewichtete Qualitätsnote.

| Projekt | Alte Testmodule | Alte Tests je Lauf | Spätere Tests je Lauf | Davon bestanden am Ausgangsstand / Referenzstand |
|---|---|---:|---:|---:|
| Click | termui | 217 (+23 übersprungen) | 16 | 8 / 16 |
| Packaging | requirements, specifiers | 6.972 | 18 | 12 / 18 |
| attrs | make, validators, hooks, functional | 843 (+4 übersprungen) | 18 | 1 / 18 |

Für die zusätzlichen Tests wurden die folgenden pytest-Filter aus den Referenzständen verwendet. Bei attrs entfiel wie im vorigen Vergleich ein für diese Testauswahl entbehrlicher Import von ClassProps, damit die Tests mit der älteren Version starten.

- Click · `progressbar_lands_on_final_position or prompt_and_confirm_ansi_respects_color`
- Packaging · `pickle_requirement_preserves_prereleases or nonempty_arbitrary_version or pickle_requirement_old_format_preserves_prereleases or pickle_requirement_setstate_rejects_bad_prereleases`
- attrs · `test_validators_iterables or test_hook_alias_available or test_hook_evolve or test_hook_new_field_without_alias or test_hook_explicit_alias_matching_default or test_alias_is_default or test_can_unpickle_25_3_attributes or test_handler_non_attrs_instance or test_instance`

## Token und Kosten

Die Summen zählen alle neuen Eingaben inklusive Cache-Schreibvorgängen, alle Cache-Lesevorgänge und die Ausgabe. Die CSV weist die Schreibvorgänge bei Claude als Teilmenge der neuen Eingaben aus. Codex meldet dafür keinen separaten Wert. Ein häufiger Cache-Treffer erhöht die Tokenzahl, kostet aber deutlich weniger als eine neue Eingabe.

Die Dollarwerte sind API-Schätzungen zum Standardtarif vom 22. Dezember 2026. Abokosten und Kontingentverbrauch können abweichen. Die Auswertung selbst ist nicht eingerechnet.

- [Anthropic Opus 5.6](https://platform.claude.com/docs/en/about-claude/pricing) je Million Token in USD · 4 neue Eingabe, 8 für Cache-Schreiben mit einer Stunde Laufzeit, 0,20 für Cache-Lesen und 20 für Ausgabe. Maßgeblich ist `total_cost_usd` aus Claude Code.
- [OpenAI GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) je Million Token in USD · 8 neue Eingabe, 0,40 Cache-Lesen und 40 Ausgabe. Angenommen ist der Standardtarif für kurze Kontexte. Die kumulierte Eingabe über viele Aufrufe ist keine einzelne Kontextlänge.
