*This project has been created as part of the 42 curriculum by afons, marudlof, mcomin, pcaplat, pswirgie.*

# ft_transcendence

> TODO: one-line pitch of the application.

## Table of contents

- [Description](#description)
- [Instructions](#instructions)
- [Team Information](#team-information)
- [Project Management](#project-management)
- [Technical Stack](#technical-stack)
- [Database Schema](#database-schema)
- [Features List](#features-list)
- [Modules](#modules)
- [Individual Contributions](#individual-contributions)
- [Resources](#resources)
- [Known limitations](#known-limitations)
- [License](#license)

## Description

**Project name:** TODO

TODO: describe the goal of the project and give a brief overview of the application (what it is, who it is for, what problem it solves).

### Key features

- Secure sign up and log in (email + hashed and salted password).
- Multiple users connected and active at the same time, with real-time updates.
- Privacy Policy and Terms of Service pages, linked from the footer.
- TODO: add the main features of the application.

## Instructions

### Prerequisites

| Tool | Version |
|------|---------|
| Docker | TODO (e.g. 24+) |
| Docker Compose | TODO (e.g. v2+) |
| Make | TODO |
| Google Chrome | latest stable |

### Configuration

All credentials are stored in a local `.env` file, which is ignored by Git. Copy the example file and fill in the values:

```sh
cp .env.example .env
```

| Variable | Description |
|----------|-------------|
| TODO | TODO |

### Run the project

The whole application starts with a single command:

```sh
git clone git@github.com:Vusk42/ft_transcendence.git
cd ft_transcendence
cp .env.example .env   # then edit .env
make                   # TODO
```

Then open **https://localhost:TODO** in Google Chrome.

> [!NOTE]
> The application uses a self-signed certificate in development. Chrome will show a warning the first time; accept it to continue.

### Useful commands

| Command | Effect |
|---------|--------|
| `make` | TODO: build and start all containers |
| `make down` | TODO: stop the containers |
| `make clean` | TODO: remove containers and volumes |

## Team Information

| Login | Role(s) | Responsibilities |
|-------|---------|------------------|
| marudlof | TODO (e.g. Tech Lead + Developer) | TODO |
| pcaplat | TODO (e.g. Product Owner + Developer) | TODO |
| pswirgie | TODO (e.g. Project Manager + Developer) | TODO |
| afons | Developer | TODO |
| mcomin | Developer | TODO |

Role definitions used by the team:

- **Product Owner (PO)**: defines the product vision, maintains the backlog, prioritizes and validates features.
- **Project Manager (PM)**: organizes meetings, tracks progress and deadlines, manages blockers.
- **Tech Lead**: defines the architecture and the stack, ensures code quality, reviews critical changes.
- **Developers** (everyone): implement features, review code, test and document their work.

## Project Management

- **Work organization**: TODO (task distribution, meeting frequency, sprints…).
- **Task tracking**: [GitHub Issues](https://github.com/Vusk42/ft_transcendence/issues) TODO (+ GitHub Projects / Trello…).
- **Code review**: every change goes through a Pull Request on `dev` with at least one approval. See [CONTRIBUTING.md](CONTRIBUTING.md) for the branch, commit and Pull Request conventions.
- **Communication**: TODO (Discord, Slack…).

## Technical Stack

| Layer | Technology | Why |
|-------|------------|-----|
| Frontend | TODO | TODO |
| Styling | TODO (e.g. Tailwind CSS) | TODO |
| Backend | TODO | TODO |
| Database | TODO | TODO |
| Real-time | TODO (e.g. WebSockets) | TODO |
| Reverse proxy / HTTPS | TODO (e.g. Nginx) | TODO |
| Containerization | Docker / Docker Compose | single-command deployment |

TODO: justify the major technical choices.

### Architecture

TODO: diagram or short description of the services and how they communicate.

## Database Schema

TODO: complete the diagram and describe each table.

```
┌──────────────────────────────┐
│             user             │
├──────────────────────────────┤
│ PK  id             int       │
│     email          string    │
│     password_hash  string    │
│     username       string    │
│     created_at     datetime  │
└──────────────────────────────┘
```

| Table | Key fields | Relations |
|-------|------------|-----------|
| `user` | `id`, `email`, `password_hash`, `username` | TODO |
| TODO | TODO | TODO |

## Features List

| Feature | Description | Member(s) |
|---------|-------------|-----------|
| Authentication | Sign up and log in with email and password | TODO |
| Privacy Policy & Terms of Service | Legal pages accessible from the footer | TODO |
| TODO | TODO | TODO |

## Modules

| Module | Type | Points | Member(s) |
|--------|------|--------|-----------|
| TODO | Major | 2 | TODO |
| TODO | Minor | 1 | TODO |
| **Total** | | **TODO / 14** | |

For each module:

### TODO: module name (Major / Minor)

- **Why**: TODO
- **How it was implemented**: TODO
- **Member(s)**: TODO

## Individual Contributions

### marudlof

- **Contributions**: TODO (features, modules, components).
- **Challenges**: TODO and how they were overcome.

### TODO: login2

- **Contributions**: TODO
- **Challenges**: TODO

### TODO: login3

- **Contributions**: TODO
- **Challenges**: TODO

### TODO: login4

- **Contributions**: TODO
- **Challenges**: TODO

## Resources

### References

- [Conventional Commits](https://www.conventionalcommits.org/en/)
- [Docker documentation](https://docs.docker.com/)
- [MDN Web Docs](https://developer.mozilla.org/)
- [OWASP Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)
- TODO: documentation of the frameworks and libraries used.

### Use of AI

TODO: describe honestly which AI tools were used, for which tasks (e.g. documentation drafting, debugging, learning a library) and on which parts of the project. Every AI-generated output was reviewed, tested and understood by the team before being used.

## Known limitations

- TODO

## License

TODO
