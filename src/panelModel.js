/**
 * panelModel.js
 * -----------------------------------------
 * Mathematical model of the box.
 * No Three.js code belongs here.
 */

import { BOX, PANEL } from "./parser";

const W = BOX.width;
const H = BOX.height;

export const PANEL_MODEL = {

    [PANEL.FRONT]: {
        name: PANEL.FRONT,

        width: W,
        height: H,

        parent: null,

        hinge: null,

        offset: {
            x: 0,
            y: 0,
            z: 0
        }
    },

    [PANEL.LEFT]: {
        name: PANEL.LEFT,

        width: W,
        height: H,

        parent: PANEL.FRONT,

        hinge: "left",

        offset: {
            x: -W,
            y: 0,
            z: 0
        }
    },

    [PANEL.RIGHT]: {
        name: PANEL.RIGHT,

        width: W,
        height: H,

        parent: PANEL.FRONT,

        hinge: "right",

        offset: {
            x: W,
            y: 0,
            z: 0
        }
    },

    [PANEL.BACK]: {
        name: PANEL.BACK,

        width: W,
        height: H,

        parent: PANEL.RIGHT,

        hinge: "right",

        offset: {
            x: W,
            y: 0,
            z: 0
        }
    },

    [PANEL.TOP]: {
        name: PANEL.TOP,

        width: W,
        height: H,

        parent: PANEL.FRONT,

        hinge: "top",

        offset: {
            x: 0,
            y: 0,
            z: H
        }
    },

    [PANEL.BOTTOM]: {
        name: PANEL.BOTTOM,

        width: W,
        height: H,

        parent: PANEL.FRONT,

        hinge: "bottom",

        offset: {
            x: 0,
            y: 0,
            z: -H
        }
    }

};