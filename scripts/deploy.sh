#!/bin/sh
# Builds the site and publishes dist/ to the gh-pages branch (GitHub Pages, no Actions).
# gh-pages only holds the built files, so each deploy replaces it.
set -eu
cd "$(dirname "$0")/.."
pnpm build
remote=$(git remote get-url origin)
ssh_command=$(git config core.sshCommand || echo ssh)
name=$(git config user.name)
email=$(git config user.email)
cd dist
rm -rf .git
git init -q -b gh-pages
git add -A
git -c user.name="$name" -c user.email="$email" commit -qm "Deploy"
GIT_SSH_COMMAND="$ssh_command" git push -f "$remote" gh-pages
rm -rf .git
