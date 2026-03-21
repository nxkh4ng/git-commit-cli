import readline from "node:readline";
import { ansi } from "./ansi.js";
import { color } from "./color.js";

export async function select({ message, choices }) {
    return new Promise((resolve) => {
        let selectedIndex = 0;
        let linesRendered = 0;

        readline.emitKeypressEvents(process.stdin);
        process.stdin.setRawMode(true);

        function render() {
            let output = "";

            if (linesRendered > 0) {
                output += ansi.moveUp(linesRendered);
            }

            // Question
            output += ansi.moveToCol0 + ansi.clearLine;
            output += `${ansi.fg(color.warning, `? ${message}`)}\n`;

            // Header
            output += ansi.moveToCol0 + ansi.clearLine;
            output += `${ansi.fg(color.success, `# ${choices[selectedIndex].hint}`)}\n`;

            // Choice list
            choices.forEach((choice, i) => {
                output += ansi.moveToCol0 + ansi.clearLine;
                if (i === selectedIndex) {
                    output += `${ansi.fg(color.info, `█ ${choice.label}`)}\n`;
                } else {
                    output += `  ${choice.label}\n`;
                }
            });

            process.stdout.write(output);
            linesRendered = choices.length + 2; // +1 question, +1 header
        }

        function done() {
            process.stdin.setRawMode(false);
            process.stdin.removeListener("keypress", onKeypress);

            let output = ansi.moveUp(linesRendered);
            output += ansi.moveToCol0 + ansi.clearLine;
            output +=
                `${ansi.fg(color.success, `✓ ${message}`)} ` +
                `${choices[selectedIndex].label}\n`;

            for (let i = 0; i < choices.length + 1; i++) {
                output += ansi.moveToCol0 + ansi.clearLine + "\n";
            }
            output += ansi.moveUp(choices.length + 1);

            process.stdout.write(output);
            resolve(choices[selectedIndex].value);
        }

        function onKeypress(_, key) {
            if (!key) return;

            if (key.name === "k" || key.name === "down") {
                selectedIndex =
                    (selectedIndex - 1 + choices.length) % choices.length;
                render();
            } else if (key.name === "j" || key.name === "up") {
                selectedIndex = (selectedIndex + 1) % choices.length;
                render();
            } else if (key.name === "return") {
                done();
            } else if (key.ctrl && key.name === "c") {
                process.stdin.setRawMode(false);
                process.stdout.write(`${ansi.fg(color.error, "✕ Cancelled!")}`);
                process.exit(0);
            }
        }

        process.stdin.on("keypress", onKeypress);

        process.stdout.write(ansi.hideCursor);
        render();
    }).finally(() => {
        process.stdout.write(ansi.showCursor);
    });
}
