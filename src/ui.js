import { createFlatBox, resetBox } from "./boxBuilder.js";
import { foldBox, resetAnimation } from "./foldAnimation.js";

export function initUI() {

    document
        .getElementById("generateBtn")
        .addEventListener("click", () => {

            createFlatBox();

        });

    document
        .getElementById("foldBtn")
        .addEventListener("click", () => {

            foldBox();

        });

    document
        .getElementById("resetBtn")
        .addEventListener("click", () => {

            resetBox();
            resetAnimation();

        });

}