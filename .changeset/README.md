# Changesets

Every pull request that changes a published package adds a changeset: `pnpm changeset`, pick the packages, the bump (patch, minor, major) and a sentence for the changelog. On `main`, the release workflow turns pending changesets into a "Release packages" pull request with the new versions and changelogs; merging it publishes to npm with provenance.
