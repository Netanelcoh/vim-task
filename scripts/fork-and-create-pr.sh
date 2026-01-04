#!/bin/bash

# This script helps candidates fork the repository and create a PR
# Usage: ./scripts/fork-and-create-pr.sh

set -e

echo "🚀 Setting up your interview repository..."

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed. Please install Git and try again."
    exit 1
fi

# Check if gh CLI is installed
if ! command -v gh &> /dev/null; then
    echo "⚠️  GitHub CLI (gh) is not installed."
    echo "Please install it from: https://cli.github.com/"
    echo "Or continue manually by forking the repository on GitHub."
    exit 1
fi

# Get current repository URL
CURRENT_REMOTE=$(git config --get remote.origin.url)
echo -e "${BLUE}Current repository: ${CURRENT_REMOTE}${NC}"

# Check if already authenticated with GitHub
if ! gh auth status &> /dev/null; then
    echo -e "${YELLOW}You need to authenticate with GitHub${NC}"
    gh auth login
fi

echo ""
echo -e "${GREEN}Creating a fork...${NC}"
gh repo fork --clone=false

echo ""
echo -e "${GREEN}Creating a new branch for your solution...${NC}"
BRANCH_NAME="solution/$(date +%Y%m%d-%H%M%S)"
git checkout -b "$BRANCH_NAME"

echo ""
echo -e "${GREEN}✅ Setup complete!${NC}"
echo ""
echo "Next steps:"
echo "1. Complete the coding exercise"
echo "2. Commit your changes:"
echo -e "   ${BLUE}git add .${NC}"
echo -e "   ${BLUE}git commit -m 'Complete coding exercise'${NC}"
echo ""
echo "3. Push your branch:"
echo -e "   ${BLUE}git push -u origin ${BRANCH_NAME}${NC}"
echo ""
echo "4. Create a Pull Request:"
echo -e "   ${BLUE}gh pr create --title 'Solution: Notification Management' --body 'My solution to the coding exercise'${NC}"
echo ""
echo "Good luck! 🎉"

