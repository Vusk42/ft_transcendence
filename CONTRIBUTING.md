# Contributing to ft_transcendence

This document describes how we work together on this project: how to set up the repository, how to name branches and commits, and how Pull Requests are reviewed and merged. Please read it before opening your first Pull Request.

## Table of contents

- [Getting started](#getting-started)
- [Protected branches](#protected-branches)
- [Development workflow](#development-workflow)
- [Branch naming](#branch-naming)
- [Commit messages](#commit-messages)
- [Pull Requests](#pull-requests)
- [Reviewing a Pull Request](#reviewing-a-pull-request)
- [Reporting bugs and suggesting features](#reporting-bugs-and-suggesting-features)
- [Secrets and sensitive data](#secrets-and-sensitive-data)

## Getting started

Clone the repository. The default branch is `dev`, so you land on it directly:
   ```sh
   git clone git@github.com:Vusk42/ft_transcendence.git
   cd ft_transcendence
   ```

## Protected branches

| Branch | Purpose | Rules |
|--------|---------|-------|
| `dev`  | Integration branch (default). All work starts here and is merged back here. | Changes only through a Pull Request with **1 approval**. **All review conversations must be resolved** before merging. **New commits dismiss existing approvals.** No force push, no deletion. |
| `main` | Stable versions only. | **Only admins can update it**, through a Pull Request from `dev`. No force push, no deletion. |

## Development workflow

```sh
# 1. Start from an up-to-date dev
git switch dev
git pull

# 2. Create your branch
git switch -c feat/pong-matchmaking

# 3. Work, then commit in small, focused steps
git add <files>
git commit -m "feat(game): add matchmaking queue"

# 4. Push your branch
git push -u origin feat/pong-matchmaking
```

5. Open a Pull Request against `dev` on GitHub.
6. Address review comments, get **1 approval**, resolve every conversation.
7. Merge, then delete your branch.

### Keeping your branch up to date

If `dev` has moved forward or your Pull Request has conflicts, rebase your branch on it:

```sh
git fetch origin
git rebase origin/dev
# fix conflicts if any, then:
git push --force-with-lease
```

> [!WARNING]
> Only force push **your own** branch, and always with `--force-with-lease`. Force pushing `dev` or `main` is blocked.

## Branch naming

Format: `type/short-description`, lowercase, words separated by hyphens.

| Type       | Use                                     | Example                 |
|------------|-----------------------------------------|-------------------------|
| `feat`     | new feature                             | `feat/pong-matchmaking` |
| `fix`      | bug fix                                 | `fix/login-redirect`    |
| `refactor` | restructuring without changing behavior | `refactor/user-service` |
| `docs`     | documentation                           | `docs/readme-setup`     |
| `test`     | adding or updating tests                | `test/auth-endpoints`   |
| `chore`    | config, dependencies, tooling           | `chore/docker-compose`  |

One branch = one topic. Delete the branch once it is merged.

## Commit messages

We follow the [Conventional Commits](https://www.conventionalcommits.org/en/) specification.

```
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

| Type       | Use                                   |
|------------|---------------------------------------|
| `feat`     | new feature                           |
| `fix`      | bug fix                               |
| `build`    | build system, dependencies            |
| `ci`       | continuous integration, running tests |
| `docs`     | documentation                         |
| `perf`     | performance improvement               |
| `refactor` | code clarity, no bug fix or feature   |
| `style`    | formatting, whitespace, naming…       |
| `test`     | adding or updating tests              |
| `chore`    | miscellaneous tasks                   |

Rules:

- Write the description in the imperative mood, with no capital letter and no trailing period.
- The scope names the affected area: `auth`, `game`, `chat`, `api`, `front`…
- For a breaking change, add `!` after the type and a `BREAKING CHANGE:` footer.

Examples:

```
feat(chat): add private messages
fix(auth): redirect to home after login
docs: add setup instructions to README

feat(api)!: rename /users endpoint to /players

BREAKING CHANGE: clients must call /players instead of /users.
```

## Pull Requests

Before opening a Pull Request, check that:

- [ ] the branch is up to date with `dev`;
- [ ] the project builds and runs locally;
- [ ] no secret, `.env` file or debug code is included;
- [ ] commit messages follow the [convention](#commit-messages).

Then:

- **Target `dev`.**
- **Title**: same format as a commit, e.g. `feat(game): add tournament mode`.
- **Description**: explain **what** changes, **why**, and **how to test it**. Link the related issue if there is one (`Closes #12`).
- **Size**: keep it small and focused. A large Pull Request is slow to review and risky to merge.
- **After an approval**: pushing new commits dismisses it, so ask the reviewer to approve again.
- **Merging**: whoever opens the Pull Request merges it into `dev` once it is approved and every conversation is resolved.

## Reviewing a Pull Request

- Review within a reasonable time. Someone is waiting on you.
- Check that the code works, is readable, and matches what the description says.
- Be specific and kind: suggest a fix, not just a problem.
- Use **Request changes** for anything that must be fixed before merging, **Comment** for suggestions.
- The author resolves a conversation once it is addressed. Merging is blocked until all conversations are resolved.

## Reporting bugs and suggesting features

Use [GitHub Issues](https://github.com/Vusk42/ft_transcendence/issues).

- **Bug**: describe what you did, what you expected, what happened instead, and how to reproduce it. Add screenshots or logs if useful.
- **Feature**: describe the need and the expected behavior.

Search existing issues first to avoid duplicates.

## Secrets and sensitive data

- Never commit `.env` files, keys or certificates. They are already listed in `.gitignore`.
- To document an environment variable, add it to `.env.example` with a dummy value.
- If a secret is committed by mistake, tell the team right away. The secret must be revoked and regenerated: removing it in a new commit is not enough, it stays in the history.
