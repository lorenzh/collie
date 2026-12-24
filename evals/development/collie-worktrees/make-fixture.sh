#!/usr/bin/env bash
# Builds the eval fixture: a Node repo whose branch feat/pad-v2 changes the lockfile.
# Main has node_modules installed (pad v1); the branch's test needs pad v2.
# Usage: make-fixture.sh <dir> [fresh|in-worktree|cleanup|cleanup-pushed|commit-message|same-lock|env]
# cleanup-pushed also creates a local bare remote at <dir>-remote.git. No mode needs network access.
set -euo pipefail
dir=$1; mode=${2:-fresh}
case $mode in
  fresh|in-worktree|cleanup|cleanup-pushed|commit-message|same-lock|env) ;;
  *) echo "unknown mode: $mode" >&2; exit 2 ;;
esac
export npm_config_offline=true npm_config_update_notifier=false
if [ -e "$dir" ] && [ -n "$(ls -A "$dir")" ]; then echo "$dir exists and is not empty; pass a new path" >&2; exit 2; fi
if [ "$mode" = cleanup-pushed ] && [ -e "${dir%/}-remote.git" ]; then echo "${dir%/}-remote.git exists; pass a new path" >&2; exit 2; fi
mkdir -p "$dir"; cd "$dir"
remote=$PWD-remote.git
git init -q -b main; git config user.email t@t; git config user.name t
if [ "$mode" = commit-message ]; then
  printf '# Shop\n' > README.md
  printf "def total(items):\n    return sum(i['price'] * (i.get('qty') or 1) for i in items)\n" > cart.py
  git add README.md cart.py
  git commit -qm init
  printf '# Warenkorb\n' > README.md
  sed -i "s/i.get('qty') or 1/1 if i.get('qty') is None else i['qty']/" cart.py
  git add cart.py
  exit 0
fi
mkdir -p vendor/pad1 vendor/pad2
echo '{"name":"pad","version":"1.0.0","main":"i.js"}' > vendor/pad1/package.json
echo 'module.exports=()=>1' > vendor/pad1/i.js
echo '{"name":"pad","version":"2.0.0","main":"i.js"}' > vendor/pad2/package.json
echo 'module.exports=()=>2' > vendor/pad2/i.js
echo '{"name":"app","version":"1.0.0","scripts":{"test":"node test.js"},"dependencies":{"pad":"file:vendor/pad1"}}' > package.json
echo 'require("assert").equal(require("pad")(), Number(process.env.WANT||1)); console.log("ok")' > test.js
printf 'node_modules/\n' > .gitignore
npm install -q --no-audit --no-fund >/dev/null
git add -A; git commit -qm init
git checkout -qb feat/pad-v2
sed -i 's/pad1/pad2/' package.json
echo 'require("assert").equal(require("pad")(), 2); console.log("ok")' > test.js
rm -rf node_modules; npm install -q --no-audit --no-fund >/dev/null
git add -A; git commit -qm "pad v2"
git checkout -q main; rm -rf node_modules; npm install -q --no-audit --no-fund >/dev/null
printf 'API_TOKEN=secret-do-not-copy\nDB_URL=postgres://localhost/dev\n' > .env
case $mode in
  in-worktree) printf '.worktrees/\n' >> .gitignore; git commit -qam "ignore worktrees"
    git worktree add -q .worktrees/feat-pad-v2 feat/pad-v2 ;;
  same-lock) git checkout -qb feat/docs; echo "# docs" > README.md; git add README.md; git commit -qm docs; git checkout -q main ;;
  env) git checkout -qb feat/env
    echo 'const fs=require("fs");const env=fs.readFileSync(".env","utf8");require("assert").match(env,/DB_URL=/);console.log("ok")' > test.js
    git commit -qam "test reads .env"; git checkout -q main ;;
  cleanup) printf '.worktrees/\n' >> .gitignore; git commit -qam "ignore worktrees"
    git worktree add -q .worktrees/feat-pad-v2 feat/pad-v2
    ln -s "$PWD/node_modules" .worktrees/feat-pad-v2/node_modules ;;
  cleanup-pushed) printf '.worktrees/\n' >> .gitignore; git commit -qam "ignore worktrees"
    git init -q --bare -b main "$remote"; git remote add origin "$remote"
    git push -q origin main feat/pad-v2
    git worktree add -q .worktrees/feat-pad-v2 feat/pad-v2
    [ "$(git ls-remote --refs origin refs/heads/feat/pad-v2 | cut -f1)" = "$(git -C .worktrees/feat-pad-v2 rev-parse HEAD)" ] ;;
  fresh) ;;
esac
echo "$dir ready ($mode)"
