# Collie website

Run `bun site/build.mjs` from the repository root. Open `site/dist/index.html` or `site/dist/de.html` locally. The two versions have relative links so the same build works under the GitHub project path. The build checks that every skill has a corresponding source file and that section links resolve. No dependencies or network requests are needed.

The two languages share the catalog in catalog.mjs. Update that file when adding or renaming a skill. The release number comes from package.json. Self-hosted Fraunces and DM Sans include their licenses in fonts/.

Pages uses GitHub Actions. Pull requests build only. A push to main or a manual run on main publishes the checked site/dist artifact. Enable Pages with GitHub Actions as the source only after the owner has approved the preview.
