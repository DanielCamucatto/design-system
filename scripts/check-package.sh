#!/usr/bin/env bash
# Proves the packages work the way npm will deliver them:
#   1. pack the tarballs exactly as `pnpm publish` would (publishConfig applied),
#   2. lint their package.json and exports (publint) and their types (are-the-types-wrong),
#   3. install them into a copy of apps/example outside the workspace and build it with tsc + Vite.
# Run after `pnpm build`.
set -euo pipefail

root=$(cd "$(dirname "$0")/.." && pwd)
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT

echo "› packing"
for pkg in tokens react; do
  (cd "$root/packages/$pkg" && pnpm pack --pack-destination "$work" >/dev/null)
done
tokens=$(ls "$work"/danielcamucatto-tokens-*.tgz)
react=$(ls "$work"/danielcamucatto-react-*.tgz)

echo "› publint"
for tgz in "$tokens" "$react"; do
  pnpm exec publint run "$tgz" --strict
done

echo "› are the types wrong"
# ESM-only packages: CommonJS resolution is expected to fail and is not checked.
pnpm exec attw "$react" --profile esm-only --format ascii --exclude-entrypoints ./styles.css
pnpm exec attw "$tokens" --profile esm-only --format ascii --exclude-entrypoints ./tokens.css

echo "› example app outside the workspace"
cp -r "$root/apps/example" "$work/example"
rm -rf "$work/example/node_modules" "$work/example/dist"
node -e '
  const fs = require("fs");
  const [file, tokens, react] = process.argv.slice(1);
  const pkg = JSON.parse(fs.readFileSync(file, "utf8"));
  pkg.dependencies["@danielcamucatto/tokens"] = "file:" + tokens;
  pkg.dependencies["@danielcamucatto/react"] = "file:" + react;
  fs.writeFileSync(file, JSON.stringify(pkg, null, 2));
' "$work/example/package.json" "$tokens" "$react"
(cd "$work/example" && npm install --no-audit --no-fund --loglevel=error && npm run build)

grep -q 'ds-Button-button' "$work"/example/dist/assets/*.css || { echo "component CSS missing from the example build"; exit 1; }
grep -q -- '--ds-color-bg-canvas' "$work"/example/dist/assets/*.css || { echo "token CSS missing from the example build"; exit 1; }
echo "✓ packages install and build in a clean app"
