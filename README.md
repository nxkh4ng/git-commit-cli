# Git Commit CLI
A minimal interactive CLI for writing consistent Git commit messages following the Conventional Commits standard.

## Demo

![Demo](./assets/demo.gif)

## Features

- Interactive prompts for type, scope, subject, body, and footer
- Follows [Conventional Commits](https://www.conventionalcommits.org/) standard
- Validates subject length (2–72 characters)

## Requirements

- [Git](https://git-scm.com/install/)
- [Node.js](https://nodejs.org) `v17` or **higher**.

## Installation

```bash
git clone https://github.com/nxkh4ng/git-commit-cli.git
cd git-commit-cli
```

Link globally with your package manager:

```bash
# npm
npm link

# pnpm
pnpm link
```

> [!TIP]
> Verify the link worked by running `which commit`.

> [!IMPORTANT]
> **For pnpm users:**\
> If you get an `ERR_PNPM_NO_GLOBAL_BIN_DIR` error,\
> Run `pnpm setup`, restart your terminal and run `pnpm link --global` again.

## Usage

Stage your changes first, then run:

```bash
commit
```

## Uninstall

```bash
# npm
npm remove -g git-commit-cli

# pnpm
pnpm remove -g git-commit-cli
```

## License

[ISC](./LICENSE)
