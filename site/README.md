# Collie website

Run `bun site/build.mjs` from the repository root. Open `site/dist/index.html` and `site/dist/guides/index.html` locally. Old de.html bookmarks redirect to the English page. The build checks that every skill has a corresponding source file and that section links resolve. No dependencies or network requests are needed.

The skill catalog lives in catalog.mjs. Edit guides.mjs for the project walkthroughs. Check the limit demo against evals/development/collie-explain/fixtures/tasks.mjs. Keep historical benchmark claims tied to the measured version. Update that file when adding or renaming a skill. The release number comes from package.json. Onest and JetBrains Mono are self-hosted and include their licenses in fonts/.

The look is shared with the sites of Basset, Taube and Seal. base.css is a copy of `.vitepress/theme/base/base.css` in lorenzh/taube-site, so change both together. The colors of this site and everything that only Collie needs are in style.css. The animals and logos are in brand/. social-preview.png is a screenshot of social-preview.html at 1280 × 640.

Pages uses GitHub Actions. Pull requests build only. A push to main or a manual run on main publishes the checked site/dist artifact. Enable Pages with GitHub Actions as the source only after the owner has approved the preview.
