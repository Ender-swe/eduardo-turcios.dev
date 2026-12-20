---
name: impl-issue
description: Implements the issues from GitHub
argument-hint: [issue-number]
---

# Task

Implement the issue $ARGUMENTS.

# Implementation

1. Read the issue description and all related issues
   - Do not proceed if issue has "review" label on it.
2. Understand the requirements
3. Write tests
4. Implement the task
5. run `npm run copyright`
6. Create a Commits
7. Create pull request

# Test

- Write the test first so that I can review it.

# Comments

Add comments to all code you write for the frontend do TSDoc.

# Git

- Commit consistently as you make changes.
- Create a PR against the repository's default branch (usually `main`).
- Link the issue to the PR (use `closes #<issue-number>` in the PR body). DO NOT ADD YOURSELF AS CO AUTHOR

# Additional Information

- The venv is at the project root .venv/bin/activate
