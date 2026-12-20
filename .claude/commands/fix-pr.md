---
name: fix-pr
description: Addresses PR review comments, CI failures, and requested changes
argument-hint: [PR-number]
---

# Task

Address all feedback on PR #$ARGUMENTS — including review comments, CI/CD check failures, and "changes requested" reviews.

# Gather Info

1. Run `gh pr view $ARGUMENTS` to get the PR status, branch, and base branch.
   - **Do not proceed** if the PR is merged or closed.
   - **Do not proceed** if there is a review still in "PENDING" state.
2. Check out the PR branch: `gh pr checkout $ARGUMENTS`.
3. Gather all feedback:
   - `gh pr checks $ARGUMENTS` — identify any failing CI checks.
   - `gh api repos/{owner}/{repo}/pulls/$ARGUMENTS/reviews` — read all reviews.
   - `gh api repos/{owner}/{repo}/pulls/$ARGUMENTS/comments` — read inline review comments.

# Implementation

1. Analyze all gathered feedback and group by theme (code changes, test fixes, style, CI).
2. For backend changes, write or update tests **first** so I can review them before the implementation.
3. Implement the requested changes.
4. Run `npm run copyright` to ensure copyright headers are present.
5. Run `npm run typecheck` to verify there are no type errors.

# Tests

- Write tests for all backend code.
- Do not write tests for frontend code.
- Write the tests first so that I can review them.

# Comments

- Add comments to all code you write for the frontend do TSDoc.

# Git

- Commit consistently as you make changes — don't batch everything into one commit.
- After committing, **ask me before pushing**. Do not push automatically.

# Additional Information

- The Python venv is at the project root: `.venv/bin/activate`
