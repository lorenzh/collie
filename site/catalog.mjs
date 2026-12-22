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
