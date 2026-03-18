export const ansi = {
    moveUp: (n) => `\x1B[${n}A`,
    clearLine: `\x1B[2K`,
    moveToCol0: `\r`,
    hideCursor: `\x1B[?25l`,
    showCursor: `\x1B[?25h`,
    red: (s) => `\x1B[31m${s}\x1B[0m`,
    green: (s) => `\x1B[32m${s}\x1B[0m`,
    yellow: (s) => `\x1B[33m${s}\x1B[0m`,
    cyan: (s) => `\x1B[36m${s}\x1B[0m`,
    bold: (s) => `\x1B[1m${s}\x1B[0m`,
    dim: (s) => `\x1B[2m${s}\x1B[0m`,
    italic: (s) => `\x1B[3m${s}\x1B[0m`,
};
