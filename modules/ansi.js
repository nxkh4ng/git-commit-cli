function hexToRgb(hex) {
    const n = parseInt(hex.replace("#", ""), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export const ansi = {
    moveUp: (n) => `\x1B[${n}A`,
    clearLine: `\x1B[2K`,
    moveToCol0: `\r`,
    hideCursor: `\x1B[?25l`,
    showCursor: `\x1B[?25h`,
    red: (s) => `\x1B[31m${s}\x1B[0m`,
    fg: (hex, text) => {
        const [r, g, b] = hexToRgb(hex);
        return `\x1B[38;2;${r};${g};${b}m${text}\x1B[0m`;
    },
    bg: (hex, text) => {
        const [r, g, b] = hexToRgb(hex);
        return `\x1B[1m\x1B[38;2;${r};${g};${b}m${text}\x1B[0m`;
    },
};
