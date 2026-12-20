#!/bin/bash
# Checks each world, one folder per world:
#   <name>/<name>.owf is there and valid, <name>/LICENSE.md is there, and when the folder also has
#   the world as YAML, the .owf file is the one made from it.
# And that worlds.json lists them all, with the table in README.md made from it (list.mjs).
# Run it from the repository's root, with openworld-validator installed.
failed=0
tmp=$(mktemp -d)
fail() { echo "FAILED   $1"; failed=1; }

for dir in */; do
  name=${dir%/}
  echo "== $name"
  [ -f "$name/LICENSE.md" ] || fail "$name/LICENSE.md is missing: say which licence the world has"
  if [ ! -f "$name/$name.owf" ]; then fail "$name/$name.owf is missing"; continue; fi
  openworld-validator "$name/$name.owf" || fail "$name/$name.owf is not valid"
  if [ -f "$name/world.yaml" ]; then
    if openworld-validator "$name" --quiet --out "$tmp/$name.owf"; then
      cmp -s "$tmp/$name.owf" "$name/$name.owf" || fail "$name.owf is not made from the YAML files: npx openworld-validator $name --out $name/$name.owf"
    else
      fail "the YAML files of $name are not valid"
    fi
  fi
done
node .github/list.mjs --check || failed=1
exit $failed
