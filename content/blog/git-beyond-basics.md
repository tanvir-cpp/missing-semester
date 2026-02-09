---
title: "Git Beyond the Basics: Workflows Every Developer Should Know"
date: 2026-02-05
tags: ["git", "version-control", "collaboration"]
author: "Missing Semester Team"
readingTime: 10
description: "Move beyond git add/commit/push. Learn the advanced Git techniques that make you a more effective collaborator."
---

You know `git add`, `git commit`, and `git push`. But Git is an incredibly powerful tool with capabilities that most developers never explore. Let's change that.

## Understanding the Git Data Model

Before diving into commands, understanding Git's data model makes everything click:

- **Blobs** — file contents
- **Trees** — directories (pointers to blobs and other trees)
- **Commits** — snapshots (pointer to a tree + metadata)
- **References** — human-readable names for commits (branches, tags)

```
commit → tree → blob (file1.txt)
              → blob (file2.txt)
              → tree (src/) → blob (main.py)
```

## Interactive Rebase: Rewrite History

Interactive rebase (`git rebase -i`) is one of Git's most powerful features. Use it to:

```bash
# Rebase last 5 commits
git rebase -i HEAD~5
```

In the editor, you can:

- **pick** — keep the commit as-is
- **reword** — change the commit message
- **squash** — combine with the previous commit
- **fixup** — like squash but discard the message
- **drop** — remove the commit entirely

## Git Bisect: Find Bugs Fast

When a bug was introduced somewhere in history, `git bisect` uses binary search to find the exact commit:

```bash
git bisect start
git bisect bad          # Current commit is broken
git bisect good v1.0    # This version was working

# Git checks out a middle commit — test it
# Then mark it:
git bisect good  # or
git bisect bad

# Repeat until Git identifies the culprit
git bisect reset  # Return to your branch
```

## Stashing Like a Pro

```bash
# Stash with a message
git stash push -m "WIP: feature login"

# Stash specific files
git stash push -m "just the config" config.yaml

# List and apply
git stash list
git stash apply stash@{2}

# Create a branch from a stash
git stash branch new-feature stash@{0}
```

## Useful Git Config

Add these to your `~/.gitconfig`:

```ini
[alias]
  lg = log --graph --oneline --decorate --all
  st = status -sb
  unstage = reset HEAD --
  last = log -1 HEAD --stat

[core]
  autocrlf = input
  editor = code --wait

[pull]
  rebase = true

[init]
  defaultBranch = main
```

## Collaborative Workflows

### Trunk-Based Development

- Everyone works on `main`
- Short-lived feature branches (< 1 day)
- Feature flags for incomplete work

### GitHub Flow

- `main` is always deployable
- Feature branches with pull requests
- Review, approve, merge, deploy

> Master these Git techniques and you'll spend less time fighting version control and more time writing great code.
