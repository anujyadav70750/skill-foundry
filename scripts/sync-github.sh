#!/usr/bin/env bash
set -e

REPO_OWNER="anujyadav70750"
REPO_NAME="skill-foundry"
BRANCH="main"

# Read GITHUB_TOKEN from env, .env file, /app/.dev.env.json, or the dev server process environ
if [ -z "$GITHUB_TOKEN" ] && [ -f ".env" ]; then
  GITHUB_TOKEN=$(grep -E "^GITHUB_TOKEN=" .env | cut -d '=' -f2- | tr -d '"' | tr -d "'")
fi

if [ -z "$GITHUB_TOKEN" ] && [ -f "/app/.dev.env.json" ]; then
  GITHUB_TOKEN=$(node -e 'try { console.log(require("/app/.dev.env.json").GITHUB_TOKEN || ""); } catch (e) {}')
fi

if [ -z "$GITHUB_TOKEN" ] && [ -f "/app/.dev.pid" ]; then
  DEV_PID=$(cat /app/.dev.pid 2>/dev/null || true)
  if [ -n "$DEV_PID" ] && [ -f "/proc/$DEV_PID/environ" ]; then
    GITHUB_TOKEN=$(tr '\0' '\n' < "/proc/$DEV_PID/environ" | grep -E "^GITHUB_TOKEN=" | cut -d '=' -f2- || true)
  fi
fi

if [ -z "$GITHUB_TOKEN" ]; then
  echo "ERROR: GITHUB_TOKEN is not set."
  echo "Please set GITHUB_TOKEN in your AI Studio Settings (or .env file) with repo write permissions."
  exit 1
fi

REMOTE_URL="https://x-access-token:${GITHUB_TOKEN}@github.com/${REPO_OWNER}/${REPO_NAME}.git"

git config --global --add safe.directory "$(pwd)" 2>/dev/null || true

if [ ! -d ".git" ]; then
  echo "Initializing git repository..."
  git init
fi

git config user.name "Anuj Yadav"
git config user.email "anujyadav70750@gmail.com"
git remote set-url origin "$REMOTE_URL" 2>/dev/null || git remote add origin "$REMOTE_URL"
git fetch origin "$BRANCH"
git reset --mixed origin/"$BRANCH"
git branch -M "$BRANCH"

echo "Staging files..."
git add -A

COMMIT_MSG="${1:-Update Resource page structure, workflow assets, and medieval knight guide}"

if git diff-index --quiet HEAD 2>/dev/null; then
  echo "No changes to commit."
else
  echo "Committing updates..."
  git commit -m "$COMMIT_MSG"
fi

echo "Pushing to GitHub..."
git push origin "$BRANCH"
echo "Push successful!"

