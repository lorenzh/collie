# Releasing Collie

Use semantic versions. Increment the patch for fixes, the minor for new skills or features and the major for breaking changes. During 0.x, flag incompatible changes in a minor release and include migration steps. A documentation change alone needs no release.

1. Prepare a release PR with `node scripts/version.mjs 0.1.2`, substituting the next version. This updates package.json and both plugin manifests. Marketplace entries stay versionless.
2. Run `npm run validate` and `npm test`. Review the changes and merge through the normal PR process.
3. On main, run the Release workflow. It reruns both checks and creates the matching Git tag and GitHub release. Existing tags are never moved. For a failed release, inspect the tag and release before retrying.

The Skills CLI follows the repository. No npm package upload is needed. Pages deploys independently.

## Manual Snyk baseline

The [workflow](.github/workflows/snyk.yml) has not run yet. Restrict the `snyk` GitHub environment to the `main` branch and store `SNYK_TOKEN` there as an Actions secret.

After merging reviewed changes, open **Actions > Snyk skill scan > Run workflow**, select `main` and check the commit in the summary. Snyk receives skill files under `skills/` (including bundled scripts and references), paths and scan metadata. Explicit manifests disable runner discovery.

Findings are report-only. Retry incomplete scans before reviewing the baseline. This scan does not refresh the public skills.sh listing. Snyk's JSON format is experimental, so check the [parser](scripts/scan-skills.mjs) and its tests on every scanner upgrade.
