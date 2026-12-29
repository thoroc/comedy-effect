#!/usr/bin/env bash
# Grades every skill with pantheon-skill-auditor. A structure error or a grade below B fails, except for the
# skills named in scripts/audit-exempt.txt, whose grade is only reported.
set -euo pipefail

failed=0
for dir in skills/*/; do
	name="$(basename "$dir")"
	rc=0
	report="$(pantheon-skill-auditor validate structure --allow-dirs=evals "$dir")" || rc=$?
	# 2 is warnings only.
	if [ "$rc" -ne 0 ] && [ "$rc" -ne 2 ]; then
		echo "$report"
		failed=1
	fi
	grade="$(pantheon-skill-auditor evaluate "./$dir" --json | jq -r '.grade // "?"')"
	case "$grade" in
	A | A+ | B | B+) echo "$grade  $name" ;;
	*)
		if grep -qxF "$name" scripts/audit-exempt.txt; then
			echo "$grade  $name (exempt)"
		else
			echo "$grade  $name: below B"
			failed=1
		fi
		;;
	esac
done
exit "$failed"
