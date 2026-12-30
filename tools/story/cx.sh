#!/bin/bash
# cx.sh <prompt> <log> [refs...]
B=$(grep CODEX_CLI_PATH ~/.codex/config.toml | sed "s/.*= *'//;s/'.*//" | tr '\\' '/')
P=$1; L=$2; shift 2; A=(); for r in "$@"; do A+=(-i "$r"); done
"$B" exec -m gpt-6.3-astra -c 'model_reasoning_effort="medium"' -c skills.include_instructions=false --disable apps --disable plugins --skip-git-repo-check -s workspace-write -C "$(cygpath -m "$PWD")" "${A[@]}" < "$P" > "$L" 2>&1
echo "exit $?" >> "$L"
