export const groups = [
  ['Start', 'Einstieg', [
    ['collie','Describe your goal and let Collie choose the next step.','Beschreibe dein Ziel. Collie wählt den nächsten Schritt.'],
    ['collie-help','Find the right words for your first request.','Finde die passende Formulierung für deine erste Frage.'],
    ['collie-setup','Preview, enable or remove automatic activation.','Automatischen Start prüfen, aktivieren oder entfernen.'],
    ['project-setup','Check project guidelines, tools and test commands.','Projektregeln, Werkzeuge und Testbefehle prüfen.']
  ]],
  ['Plan','Planung',[
    ['assess','Weigh the benefit of an idea against its cost.','Nutzen und Aufwand einer Idee vergleichen.'],
    ['issue','Turn a problem into a task with a testable goal.','Aus einem Problem eine überprüfbare Aufgabe machen.'],
    ['triage','Check reports, spot duplicates and set priorities.','Meldungen prüfen, Duplikate finden und Prioritäten setzen.'],
    ['roadmap','Order work around dependencies and your release strategy.','Arbeiten nach Abhängigkeiten und Release-Strategie planen.']
  ]],
  ['Build','Umsetzung',[
    ['dev','Trace existing behavior and implement a focused change.','Bestehendes Verhalten verstehen und gezielt ändern.'],
    ['architect','Compare designs and decide where a responsibility belongs.','Entwürfe vergleichen und Zuständigkeiten festlegen.'],
    ['impact','Trace which callers and workflows a change affects.','Folgen für andere Funktionen und Abläufe einschätzen.'],
    ['orchestrate','Split complex work when independent parts justify it.','Komplexe Aufgaben bei Bedarf sinnvoll aufteilen.'],
    ['worktrees','Keep parallel Git changes in separate working directories.','Parallele Git-Änderungen in getrennten Verzeichnissen halten.'],
    ['debug','Reproduce a bug and isolate its cause.','Fehler reproduzieren und die Ursache eingrenzen.']
  ]],
  ['Improve','Qualität',[
    ['audit','Check architecture, conventions and security practices.','Architektur, Konventionen und Sicherheitsmaßnahmen prüfen.'],
    ['refactor','Move one responsibility while preserving behavior.','Eine Zuständigkeit verlagern und das Verhalten erhalten.'],
    ['simplify','Remove redundant logic and unnecessary state.','Doppelte Logik und unnötigen Zustand entfernen.'],
    ['review','Find regressions and explain their consequences.','Neue Fehler in Änderungen erkennen und Folgen erklären.'],
    ['verify','Test a claim through the interface people actually use.','Eine Aussage über die tatsächlich genutzte Oberfläche prüfen.']
  ]],
  ['Deliver','Auslieferung',[
    ['prose','Adapt explanations to the reader and introduce technical terms.','Erklärungen anpassen und Fachbegriffe verständlich einführen.'],
    ['docs','Write a guide and check its examples.','Eine Anleitung schreiben und die Beispiele prüfen.'],
    ['commit','Describe a change or create a requested local commit.','Änderungen beschreiben oder lokal als Commit speichern.'],
    ['pr','Draft, open or update a pull request.','Einen Pull Request entwerfen, öffnen oder aktualisieren.'],
    ['ship','Prepare a release and check what reached users.','Eine Veröffentlichung vorbereiten und das Ergebnis prüfen.']
  ]]
];

export const commands = [
  ['npx skills', "npx skills add lorenzh/collie --skill '*'", 'Run in your project folder. Choose your agent when prompted.', 'Im Projektordner ausführen und den gewünschten Agenten auswählen.'],
  ['Claude Code', '/plugin marketplace add lorenzh/collie\n/plugin install collie@lorenzh-collie', 'Enter each line separately in Claude Code. Then run /reload-plugins.', 'Jede Zeile einzeln in Claude Code eingeben. Danach /reload-plugins ausführen.'],
  ['Codex', 'codex plugin marketplace add lorenzh/collie\ncodex plugin add collie@lorenzh-collie', 'Run both commands in your terminal, then start a new Codex session.', 'Beide Befehle im Terminal ausführen und eine neue Codex-Sitzung starten.']
];

export const examples = [
  {
    label: ['Architecture', 'Architektur'],
    prompt: [
      'Collie, where do dependencies between modules make changes risky? Trace one example through the code. Compare two ways to reduce that risk and recommend a first step.',
      'Collie, welche Abhängigkeiten zwischen Modulen machen Änderungen riskant? Zeig mir ein Beispiel im Code. Vergleiche zwei Lösungswege und empfehle einen ersten Schritt.'
    ],
    project: 'Vendure',
    result: [
      'A change to the shipping process could affect stock levels. Test how stock changes when items are reserved, shipped and cancelled before moving any code.',
      'Ein neuer Versandstatus könnte den Lagerbestand verfälschen. Prüfe vor dem Umbau mit einem Test, wie sich Reservierung, Versand und Stornierung auf den Bestand auswirken.'
    ],
    skills: ['architect', 'audit']
  },
  {
    label: ['Development', 'Entwicklung'],
    prompt: [
      'Collie, we want to notify customers when their order ships. Find the right place to trigger the notification and plan a first implementation that avoids duplicates on retries.',
      'Collie, wir möchten Kunden beim Versand ihrer Bestellung benachrichtigen. Wo sollte die Benachrichtigung ausgelöst werden? Plane eine erste Umsetzung, die doppelte Nachrichten bei Wiederholungen verhindert.'
    ],
    project: 'Vendure',
    result: [
      'One email per parcel or one for the entire order? That choice determines when to send the email and which ID prevents duplicates on retries.',
      'Eine E-Mail pro Paket oder eine für die ganze Bestellung? Davon hängt ab, wann die Nachricht rausgeht und woran das System bei einem erneuten Versuch eine bereits gesendete Nachricht erkennt.'
    ],
    skills: ['dev', 'architect']
  },
  {
    label: ['Refactoring', 'Refactoring'],
    prompt: [
      'Collie, our cart and checkout calculate discounts separately. Check whether the rules match. Extract only the shared logic and use regression tests to show that totals stay the same.',
      'Collie, Warenkorb und Kasse berechnen Rabatte getrennt. Prüfe, ob die Regeln übereinstimmen. Lagere nur die gemeinsame Logik aus und belege mit Regressionstests, dass die Summen gleich bleiben.'
    ],
    project: 'Medusa',
    result: [
      'The cart and checkout already display the same totals from the server. Regression tests confirmed that both views show the same amounts.',
      'Warenkorb und Kasse zeigen bereits dieselben Summen vom Server an. Die Regressionstests bestätigen das auch für Bestellungen mit und ohne Rabatt.'
    ],
    skills: ['refactor']
  },
  {
    label: ['Planning', 'Planung'],
    prompt: [
      'Collie, review our open issues. Which three would help users most relative to the effort involved? Suggest an order based on dependencies and explain what you would defer.',
      'Collie, prüfe unsere offenen Issues. Welche drei bringen im Verhältnis zum Aufwand den größten Nutzen? Berücksichtige Abhängigkeiten bei der Reihenfolge und begründe, was du zurückstellen würdest.'
    ],
    project: 'python-dotenv',
    result: [
      'Start with issue #776. A fix is already up for review. Check it before writing another one.',
      'Beginne mit Issue #776. Für den Fehler liegt bereits ein Änderungsvorschlag vor. Prüfe ihn zuerst, damit du die Arbeit nicht doppelt machst.'
    ],
    skills: ['roadmap', 'triage']
  },
  {
    label: ['Release', 'Release'],
    prompt: [
      'Collie, review the changes since our last release. Which workflows could break? Check the tests and documentation, then tell me what still blocks the release. Do not publish anything.',
      'Collie, prüfe die Änderungen seit dem letzten Release. Welche Abläufe könnten betroffen sein? Kontrolliere Tests und Doku und sag mir, was die Freigabe noch blockiert. Veröffentliche nichts.'
    ],
    project: 'python-dotenv',
    result: [
      'Hold the release. The local tests passed, but the Windows checks and release notes still need attention.',
      'Warte mit der Freigabe. Die lokalen Tests liefen erfolgreich. Prüfe noch das Verhalten unter Windows und ergänze die Versionshinweise.'
    ],
    skills: ['ship']
  }
];
