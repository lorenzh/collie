# Collie bei offenen Designentscheidungen

Alle 16 Implementierungen bestanden die acht unabhängigen Prüfgruppen ihrer Aufgabe. Die eigenen Tests scheiterten auf dem alten Stand und bestanden mit der jeweiligen Lösung. Damit lässt sich in diesen Fällen kein Qualitätsvorsprung eines Stacks belegen. Die kürzere dev-Anleitung sparte bei der kleinen Änderung Token. Bei den beiden größeren Aufgaben waren die Läufe mit der alten Anleitung günstiger und schneller.

[Aufgaben](open.json) · [38 Einzelmessungen](runs.csv) · [Methode und Grenzen](method.md) · [Vorheriger Benchmark](../final/README.md)

## Hauptvergleich

Jede Zeile summiert eine Implementierung für p-limit und eine für python-dotenv. Die geschätzten API-Kosten betragen 6,86 USD für die 16 Hauptläufe und 9,62 USD inklusive der 22 ergänzenden Sitzungen. Die Token enthalten Cache-Lesevorgänge. Die CSV trennt neue Eingaben, Cache-Treffer und Ausgabe.

| Client | Variante | Prüfgruppen | Token | Sekunden | USD | USD je Erfolg |
|---|---|---:|---:|---:|---:|---:|
| Claude | Ohne Stack | 16/16 | 317.717 | 160,1 | 1,047 | 0,524 |
| Claude | Collie mit altem dev | 16/16 | 421.359 | 165,1 | 1,191 | 0,595 |
| Claude | Collie mit kurzem dev | 16/16 | 566.875 | 201,5 | 1,394 | 0,697 |
| Claude | pstack | 16/16 | 639.054 | 177,9 | 1,542 | 0,771 |
| Codex | Ohne Stack | 16/16 | 193.095 | 115,9 | 0,379 | 0,190 |
| Codex | Collie mit altem dev | 16/16 | 223.543 | 107,8 | 0,370 | 0,185 |
| Codex | Collie mit kurzem dev | 16/16 | 250.838 | 111,7 | 0,410 | 0,205 |
| Codex | pstack | 16/16 | 296.982 | 113,4 | 0,526 | 0,263 |

In allen acht Collie-Hauptläufen waren collie, dev und prose erkennbar. Für getrennte Aufrufe von architect, impact oder verify fand sich kein Beleg. Das Ergebnis bewertet die Anwendung des Stacks bei vorgegebenem Einstieg. Es erlaubt keine Aussage darüber, wie gut diese Spezialisten die Entscheidungen einzeln getroffen hätten.

## Was die Tests sichtbar machen

Bei **p-limit** muss die Warteschlange laufende Arbeit abschließen, neue Jobs annehmen und nach der Pause die richtige Anzahl starten. Ein zusätzlicher Versuch zeigte zwei vertretbare Auslegungen. Nur Claude mit dem kurzen dev hielt auch eine gerade eingereihte Funktion an, der bereits ein Platz zugeteilt war. Dafür verwaltete die Lösung zusätzlich alle zugeteilten, noch nicht gestarteten Jobs. Die sieben anderen Lösungen ließen diesen Job starten. Für eine echte Wartungspause sollte der Auftrag klären, ab wann ein Job als gestartet gilt.

Bei **python-dotenv** mussten beide öffentlichen Funktionen dieselbe Reihenfolge, Variablenauflösung und Priorität der Prozessumgebung unterstützen. Alle acht Lösungen bestanden auch den Fall, dass eine spätere Datei einen Wert aus einer früheren Datei verwendet.

## Ergänzende Sitzungen

- **Kleine Änderung** (6 Läufe). Bei einem neuen Trennzeichen in einer Aufgabenliste bestanden alle Lösungen den Test. Gegenüber der alten Anleitung sank die Tokenzahl beim abschließenden Lauf mit Claude von 109.244 auf 65.436 und mit Codex von 68.628 auf 53.948. Beide Versionen kamen ohne weitere Spezialisten aus. Einzelwerte können durch Cache und Modellstreuung variieren.
- **Bekannte Fehler** (12 Läufe). Beide Clients erkannten mit der alten und der überarbeiteten verify-Anleitung die verlorene Farbe beim öffentlichen Click-Aufruf und die fehlende Information über automatisch erzeugte Feldnamen nach dem Einlesen älterer attrs-Daten. Die Fälle stammten aus dem vorherigen Benchmark. Die Clients erhielten die Regressionstests und jeweils ein öffentliches Beispiel oder eine Diagnose. Dies misst das Prüfen eines benannten Verdachts.
- **Fehlalarme** (4 Läufe). Beide Clients erkannten den ignorierten Schalter und bestätigten die funktionierende Gegenprobe in den [Fällen 7 und 8](../../../collie-verify/evals.json). Eine einzelne korrekte Gegenprobe erlaubt keine allgemeine Schätzung der Fehlalarmrate.

In der CSV bezeichnet collie die gekürzte Fassung im Hauptvergleich und final die sechs Nachprüfungen nach einer sprachlichen Präzisierung. Dabei wurde die lokale Abkürzung expliziter formuliert und die Verifikation älterer Daten von einer festen Feldumbenennung gelöst. Die zwei größeren Aufgaben wurden nach dieser Präzisierung nicht erneut ausgeführt.
