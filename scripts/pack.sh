#!/usr/bin/env bash
# Builds two zips per skill in dist/, for the web apps that take an uploaded skill: <name>.zip holds the skill's
# folder (Claude, ChatGPT), <name>-gemini.zip has SKILL.md at its root (Gemini). It packs what is committed, and
# leaves the evals out.
set -euo pipefail

mkdir -p dist
for dir in skills/*/; do
	name="$(basename "$dir")"
	git archive --format=zip -o "dist/$name.zip" HEAD:skills "$name" ":(exclude)$name/evals"
	git archive --format=zip -o "dist/$name-gemini.zip" "HEAD:skills/$name" . ":(exclude)evals"
	echo "packed $name"
done
