#!/usr/bin/env bash
set -euo pipefail

REPO_OWNER="anujyadav70750"
REPO_NAME="skill-foundry"
BRANCH="main"

# Read GITHUB_TOKEN from env, .env file, /app/.dev.env.json, or the dev server process environ
if [ -z "${GITHUB_TOKEN:-}" ] && [ -f ".env" ]; then
  GITHUB_TOKEN=$(grep -E "^GITHUB_TOKEN=" .env | cut -d '=' -f2- | tr -d '"' | tr -d "'")
fi

if [ -z "${GITHUB_TOKEN:-}" ] && [ -f "/app/.dev.env.json" ]; then
  GITHUB_TOKEN=$(node -e 'try { console.log(require("/app/.dev.env.json").GITHUB_TOKEN || ""); } catch (e) {}')
fi

if [ -z "${GITHUB_TOKEN:-}" ] && [ -f "/app/.dev.pid" ]; then
  DEV_PID=$(cat /app/.dev.pid 2>/dev/null || true)
  if [ -n "$DEV_PID" ] && [ -f "/proc/$DEV_PID/environ" ]; then
    GITHUB_TOKEN=$(tr '\0' '\n' < "/proc/$DEV_PID/environ" | grep -E "^GITHUB_TOKEN=" | cut -d '=' -f2- || true)
  fi
fi

if [ -z "${GITHUB_TOKEN:-}" ]; then
  echo "ERROR: GITHUB_TOKEN is not set."
  echo "Please set GITHUB_TOKEN in your AI Studio Settings (or .env file) with repo write permissions."
  exit 1
fi

ASKPASS_SCRIPT=$(mktemp)
cleanup() {
  rm -f "$ASKPASS_SCRIPT"
}
trap cleanup EXIT

chmod 700 "$ASKPASS_SCRIPT"
cat > "$ASKPASS_SCRIPT" <<'EOF'
#!/usr/bin/env bash
case "$1" in
  *Username*) printf '%s\n' 'x-access-token' ;;
  *Password*) printf '%s\n' "$SF_GIT_ASKPASS_TOKEN" ;;
  *) printf '\n' ;;
esac
EOF

export GIT_ASKPASS="$ASKPASS_SCRIPT"
export GIT_TERMINAL_PROMPT=0
export SF_GIT_ASKPASS_TOKEN="$GITHUB_TOKEN"

REMOTE_URL="https://github.com/${REPO_OWNER}/${REPO_NAME}.git"

git config --global --add safe.directory "$(pwd)" 2>/dev/null || true

if [ ! -d ".git" ]; then
  echo "Initializing git repository..."
  git init
fi

git config user.name "${GIT_AUTHOR_NAME:-Skill Foundry}"
git config user.email "${GIT_AUTHOR_EMAIL:-41898282+github-actions[bot]@users.noreply.github.com}"
git remote set-url origin "$REMOTE_URL" 2>/dev/null || git remote add origin "$REMOTE_URL"
git fetch origin "$BRANCH"
git reset --mixed origin/"$BRANCH"
git branch -M "$BRANCH"

echo "Staging files..."
git add -A

COMMIT_MSG="${1:-Update Skill Foundry workspace changes}"

if git diff-index --quiet HEAD 2>/dev/null; then
  echo "No changes to commit."
else
  echo "Committing updates..."
  git commit -m "$COMMIT_MSG"
fi

echo "Pushing to GitHub..."
git push origin "$BRANCH"
echo "Push successful!"
