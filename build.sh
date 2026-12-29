#!/bin/sh
set -eu
cd "$(dirname "$0")"
export PATH="$HOME/.blood/bin:/opt/homebrew/opt/lld/bin:$PATH"
blood build crabwalking --target wasm32-unknown --emit cdylib --release -o crab.wasm
