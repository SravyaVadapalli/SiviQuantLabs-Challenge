/**
 * parser.js
 * --------------------------------------
 * Mathematical description of the box.
 * No Three.js code should be written here.
 */

// Box dimensions (world units)
export const BOX = {
    width: 2,
    height: 2,
    depth: 2
};

// Panel names
export const PANEL = {
    FRONT: "front",
    LEFT: "left",
    RIGHT: "right",
    BACK: "back",
    TOP: "top",
    BOTTOM: "bottom"
};

// Fold angles (radians)
export const FOLD = {
    OPEN: 0,

    LEFT: Math.PI / 2,

    RIGHT: -Math.PI / 2,

    TOP: -Math.PI / 2,

    BOTTOM: Math.PI / 2,

    BACK: Math.PI
};

// Colors (development only)
export const COLORS = {

    front: 0xffffff,

    left: 0x2196f3,

    right: 0x4caf50,

    back: 0xff9800,

    top: 0x9c27b0,

    bottom: 0xf44336

};

// Animation
export const ANIMATION = {

    SPEED: 2.5

};