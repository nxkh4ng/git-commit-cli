import readline from "node:readline/promises";
import { ansi } from "./ansi.js";
import { color } from "./color.js";

export async function text({ message, placeholder = "", validate }) {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
    });

    rl.on("SIGINT", () => {
        process.stdout.write(`\n${ansi.fg(color.error, "✕ Cancelled!")}\n`);
        rl.close();
        process.exit(0);
    });

    const hint = placeholder ? `${ansi.fg(color.dim, `${placeholder}`)}` : "";
    let errorMsg = "";

    while (true) {
        if (errorMsg) {
            process.stdout.write(`${ansi.fg(color.error, `✕ ${errorMsg}`)}\n`);
        }

        const question =
            hint.length > 0
                ? `${ansi.fg(color.warning, `? ${message}`)} ${hint} `
                : `${ansi.fg(color.warning, `? ${message}`)} `;

        let value;
        try {
            value = (await rl.question(question)).trimEnd();
        } catch (error) {
            if (error.code === "ABORT_ERR") {
                process.stdout.write(
                    `\n${ansi.fg(color.error, "✕ Cancelled!")}\n`,
                );
                rl.close();
                process.exit(0);
            }
            throw error;
        }

        const clearLines = errorMsg ? 2 : 1;
        process.stdout.write(ansi.moveUp(clearLines));
        for (let i = 0; i < clearLines; i++) {
            process.stdout.write(ansi.moveToCol0 + ansi.clearLine + "\n");
        }
        process.stdout.write(ansi.moveUp(clearLines));

        const result = validate?.(value);
        if (result) {
            errorMsg = result;
            continue;
        }

        const display =
            value.length === 0 ? `${ansi.fg(color.dim, "skipped")}` : value;
        process.stdout.write(
            `${ansi.fg(color.success, `✓ ${message}`)} ${display}\n`,
        );
        rl.close();
        return value;
    }
}
