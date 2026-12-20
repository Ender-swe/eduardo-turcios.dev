---
name: create-issue
description: Create epic and feature issues for this project
argument-hint: [project-requirements]
---

# Task

Create a issues drafts based on these requirement $ARGUMENTS.
Ask me questions to clarify the product requirements, technical requirements, engineering principles, and hard constraints.

# Creating the issues

IMPORTANT DO NOT ADD ANY CODE SNIPPITS!

1. Once you understand the requirement break up the problem into multiple issues. Add the type 'feature' to each issue using the `gh type` command. To add blocking use the `gh relate` command. When you name the issues it should not have any `issue 1-<name>` it should just be `<name>`.

2. Create one issue that summorize the overall plan and give it the 'epic`type using the`gh type`command. Make this the parent to all the issue you just created using the`gh relate` command.

3. Add the review label to all of these issues

# How to use the gh type command

Usage: gh type <command> [args]

Commands:
--types List available issue types for this org
--list List all open issues grouped by type
--update <issue_number> <type> Set the type of an issue

Examples:
gh type --types
gh type --list
gh type --update 42 bug
gh type --update 42 feature

# How to use the gh relate command

Usage:
gh relate <issue> blocks <other-issue>
gh relate <issue> blocked-by <other-issue>
gh relate <issue> parent <parent-issue>

Relations:
blocks Issue <issue> blocks <other-issue>
blocked-by Issue <issue> is blocked by <other-issue>
parent Issue <issue> becomes a sub-issue of <parent-issue>

Examples:
gh relate 42 blocks 55
gh relate 42 blocked-by 30
gh relate 42 parent 10
