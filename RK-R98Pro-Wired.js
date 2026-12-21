export function Name() {
    return "RK R98Pro Wired";
}

export function VendorId() {
    return 0x258a;
}

export function ProductId() {
    return 0x020c;
}

export function Publisher() {
    return "Community (Adapted from Lightning-13)";
}

export function Type() {
    return "hid";
}

export function Size() {
    return [19, 6];
}

export function DefaultPosition() {
    return [15, 23];
}

export function DefaultScale() {
    return 8.0;
}


// ============================================================
// RK R98 Pro - 98-key logical order
// ============================================================

const LED_ORDER = [
    // Row 0
    "ESC",
    "F1", "F2", "F3", "F4", "F5", "F6",
    "F7", "F8", "F9", "F10", "F11", "F12",
    "DELETE", "PRINT_SCREEN", "HOME", "PAGE_UP", "PAGE_DOWN",

    // Row 1
    "GRAVE",
    "1", "2", "3", "4", "5", "6", "7",
    "8", "9", "0", "MINUS", "EQUAL",
    "BACKSPACE",
    "NUM_LOCK", "NUM_SLASH", "NUM_ASTERISK", "NUM_MINUS",

    // Row 2
    "TAB",
    "Q", "W", "E", "R", "T", "Y", "U",
    "I", "O", "P", "LEFT_BRACKET",
    "RIGHT_BRACKET", "BACKSLASH",
    "NUM_7", "NUM_8", "NUM_9", "NUM_PLUS",

    // Row 3
    "CAPS_LOCK",
    "A", "S", "D", "F", "G", "H", "J",
    "K", "L", "SEMICOLON", "APOSTROPHE",
    "ENTER",
    "NUM_4", "NUM_5", "NUM_6",

    // Row 4
    "LEFT_SHIFT",
    "Z", "X", "C", "V", "B", "N", "M",
    "COMMA", "PERIOD", "SLASH",
    "RIGHT_SHIFT", "UP",
    "NUM_1", "NUM_2", "NUM_3", "NUM_ENTER",

    // Row 5
    "LEFT_CTRL", "LEFT_WIN", "LEFT_ALT",
    "SPACE",
    "RIGHT_ALT", "FN", "RIGHT_CTRL",
    "LEFT", "DOWN", "RIGHT",
    "NUM_0", "NUM_PERIOD"
];


// ============================================================
// SignalRGB Canvas Positions [X, Y] (19 columns x 6 rows)
// ============================================================

const LED_POSITIONS = [
    // Row 0: ESC, F1..F12, DELETE, PRTSC, HOME, PGUP, PGDN
    [0,0],
    [1,0], [2,0], [3,0], [4,0],
    [5,0], [6,0], [7,0], [8,0],
    [9,0], [10,0], [11,0], [12,0],
    [13,0], [15,0], [16,0], [17,0], [18,0],

    // Row 1: GRAVE, 1..0, -, =, BACKSPACE, NUMLOCK, /, *, -
    [0,1],
    [1,1], [2,1], [3,1], [4,1], [5,1], [6,1], [7,1],
    [8,1], [9,1], [10,1], [11,1], [12,1],
    [13,1],
    [15,1], [16,1], [17,1], [18,1],

    // Row 2: TAB, Q..P, [, ], \, NUM7, NUM8, NUM9, NUM+
    [0,2],
    [1,2], [2,2], [3,2], [4,2], [5,2], [6,2],
    [7,2], [8,2], [9,2], [10,2], [11,2], [12,2],
    [13,2],
    [15,2], [16,2], [17,2], [18,2],

    // Row 3: CAPS_LOCK, A..L, ;, ', ENTER, NUM4, NUM5, NUM6
    [0,3],
    [2,3], [3,3], [4,3], [5,3], [6,3], [7,3],
    [8,3], [9,3], [10,3], [11,3], [12,3],
    [13,3],
    [15,3], [16,3], [17,3],

    // Row 4: LEFT_SHIFT, Z..M, ,, ., /, RIGHT_SHIFT, UP, NUM1, NUM2, NUM3, NUM_ENTER
    [0,4],
    [2,4], [3,4], [4,4], [5,4], [6,4], [7,4],
    [8,4], [9,4], [10,4], [11,4],
    [12,4], [14,4],
    [15,4], [16,4], [17,4], [18,4],

    // Row 5: LCTRL, LWIN, LALT, SPACE, RALT, FN, RCTRL, LEFT, DOWN, RIGHT, NUM0, NUM.
    [0,5], [1,5], [2,5],
    [6,5],
    [10,5], [11,5], [12,5],
    [13,5], [14,5], [15,5],
    [16,5], [17,5]
];

export function LedNames() {
    return LED_ORDER;
}

export function LedPositions() {
    return LED_POSITIONS;
}


// ============================================================
// RK R98 Pro Wired Framebuffer Mapping (6-row column stride)
// ============================================================

const KEYMAP = {
    // Col 0
    ESC: 0,
    GRAVE: 1,
    TAB: 2,
    CAPS_LOCK: 3,
    LEFT_SHIFT: 4,
    LEFT_CTRL: 5,

    // Col 1
    F1: 12,
    "1": 7,
    Q: 8,
    A: 9,
    Z: 10,
    LEFT_WIN: 11,

    // Col 2
    F2: 18,
    "2": 13,
    W: 14,
    S: 15,
    X: 16,
    LEFT_ALT: 17,

    // Col 3
    F3: 24,
    "3": 19,
    E: 20,
    D: 21,
    C: 22,

    // Col 4
    F4: 30,
    "4": 25,
    R: 26,
    F: 27,
    V: 28,

    // Col 5
    F5: 36,
    "5": 31,
    T: 32,
    G: 33,
    B: 34,
    SPACE: 35,

    // Col 6
    F6: 42,
    "6": 37,
    Y: 38,
    H: 39,
    N: 40,

    // Col 7
    F7: 48,
    "7": 43,
    U: 44,
    J: 45,
    M: 46,

    // Col 8
    F8: 54,
    "8": 49,
    I: 50,
    K: 51,
    COMMA: 52,
    RIGHT_ALT: 53,

    // Col 9
    F9: 60,
    "9": 55,
    O: 56,
    L: 57,
    PERIOD: 58,
    FN: 59,

    // Col 10
    F10: 66,
    "0": 61,
    P: 62,
    SEMICOLON: 63,
    SLASH: 64,
    RIGHT_CTRL: 65,

    // Col 11
    F11: 72,
    MINUS: 67,
    LEFT_BRACKET: 68,
    APOSTROPHE: 69,

    // Col 12
    F12: 78,
    EQUAL: 73,
    RIGHT_BRACKET: 74,

    // Col 13
    DELETE: 84,
    BACKSPACE: 79,
    BACKSLASH: 80,
    ENTER: 81,
    RIGHT_SHIFT: 82,
    LEFT: 83,

    // Col 14
    UP: 88,
    DOWN: 89,

    // Col 15 (Top-right + Numpad Col 1)
    PRINT_SCREEN: 90,
    NUM_LOCK: 91,
    NUM_7: 92,
    NUM_4: 93,
    NUM_1: 94,
    RIGHT: 95,

    // Col 16 (Top-right + Numpad Col 2)
    HOME: 96,
    NUM_SLASH: 97,
    NUM_8: 98,
    NUM_5: 99,
    NUM_2: 100,
    NUM_0: 101,

    // Col 17 (Top-right + Numpad Col 3)
    PAGE_UP: 102,
    NUM_ASTERISK: 103,
    NUM_9: 104,
    NUM_6: 105,
    NUM_3: 106,
    NUM_PERIOD: 107,

    // Col 18 (Top-right + Numpad Col 4)
    PAGE_DOWN: 108,
    NUM_MINUS: 109,
    NUM_PLUS: 110,
    NUM_ENTER: 112
};


// ============================================================
// Wired HID Endpoint
// ============================================================

export function Validate(endpoint) {
    return (
        endpoint.interface === 1 &&
        endpoint.usage === 0x01 &&
        endpoint.usage_page === 0xFF02
    );
}


// ============================================================
// Wired Feature Report (520 bytes, Report ID 0x09)
// ============================================================

const REPORT_SIZE = 520;

const HEADER = [
    0x09,
    0x08,
    0x00,
    0x00,
    0x01,
    0x00,
    0x7A,
    0x01
];

function buildReport() {
    const report = new Array(REPORT_SIZE).fill(0);

    for (let i = 0; i < HEADER.length; i++) {
        report[i] = HEADER[i];
    }

    for (let i = 0; i < LED_ORDER.length; i++) {
        const key = LED_ORDER[i];
        const vendorIndex = KEYMAP[key];

        if (vendorIndex === undefined) {
            continue;
        }

        const position = LED_POSITIONS[i];

        const color = device.color(
            position[0],
            position[1]
        );

        const offset = 8 + (vendorIndex * 3);

        // GRB color channel order
        report[offset]     = color[1];
        report[offset + 1] = color[0];
        report[offset + 2] = color[2];
    }

    return report;
}


// ============================================================
// Initialize, Render, Shutdown
// ============================================================

export function Initialize() {
    device.log("RK R98Pro WIRED: initialized");
    device.log("VID=258a PID=020c");
    device.log("Mapped LEDs: " + LED_ORDER.length);
}

let lastFrameTime = 0;

export function Render() {
    const now = Date.now();

    if ((now - lastFrameTime) < 30) {
        return;
    }

    const report = buildReport();
    device.send_report(report, REPORT_SIZE);
    lastFrameTime = now;
}

export function Shutdown() {
    device.log("RK R98Pro WIRED: shutdown");
}
