#!/usr/bin/env node
import { select } from "./modules/select.js";
import { text } from "./modules/text.js";
import { spawnSync } from "node:child_process";

const type = await select({
    message: "Type:",
    choices: [
        {
            value: "feat",
            label: "feat",
            hint: "A new feature",
        },
        {
            value: "fix",
            label: "fix",
            hint: "Fix a bug",
        },
        {
            value: "chore",
            label: "chore",
            hint: "Maintenance tasks",
        },
        {
            value: "refactor",
            label: "refactor",
            hint: "Code refactoring",
        },
        {
            value: "style",
            label: "style",
            hint: "Code style changes",
        },
        {
            value: "docs",
            label: "docs",
            hint: "Documentation only",
        },
        {
            value: "test",
            label: "test",
            hint: "Add or update tests",
        },
        {
            value: "build",
            label: "build",
            hint: "Build system or dependencies",
        },
        {
            value: "ci",
            label: "ci",
            hint: "CI/CD configuration changes",
        },
        {
            value: "perf",
            label: "perf",
            hint: "Performance improvement",
        },
        {
            value: "revert",
            label: "revert",
            hint: "Reverts a previous commit",
        },
    ],
});

const scope = await text({
    message: "Scope:",
    placeholder: "(optional)",
});

const subject = await text({
    message: "Subject:",
    validate: (value) => {
        if (!value) return "Subject is required";
        if (value.length < 2) {
            return "Subject must be at least 2 characters";
        }
        if (value.length > 72) {
            return "Subject currently over 72 characters";
        }
    },
});

const body = await text({
    message: "Body:",
    placeholder: "(optional)",
});

const footer = await text({
    message: "Footer:",
    placeholder: "(optional)",
});
const header = scope ? `${type}(${scope}): ${subject}` : `${type}: ${subject}`;

const args = ["commit", "-m", header];
if (body) args.push("-m", body);
if (footer) args.push("-m", footer);

spawnSync("git", args, { stdio: "inherit" });
