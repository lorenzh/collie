# Collie website

Run `bun site/build.mjs` from the repository root. Open `site/dist/index.html` and `site/dist/guides/index.html` locally. Old de.html bookmarks redirect to the English page. The build checks that every skill has a corresponding source file and that section links resolve. No dependencies or network requests are needed.

The skill catalog lives in catalog.mjs. Edit guides.mjs for the project walkthroughs. Check the limit demo against evals/development/collie-explain/fixtures/tasks.mjs. Keep historical benchmark claims tied to the measured version. Update that file when adding or renaming a skill. The release number comes from package.json. Self-hosted Fraunces and DM Sans include their licenses in fonts/.

Pages uses GitHub Actions. Pull requests build only. A push to main or a manual run on main publishes the checked site/dist artifact. Enable Pages with GitHub Actions as the source only after the owner has approved the preview.
