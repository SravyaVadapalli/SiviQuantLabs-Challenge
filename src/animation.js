import { pivots } from "./boxBuilder";
import { setAnimationCallback } from "./scene";

let folding = false;
let reset = false;

const SPEED = 1.5;

export function foldBox() {
    folding = true;
    reset = false;
}

export function resetAnimation() {
    folding = false;
    reset = true;
}

function animate(delta) {

    if (folding) {

        // LEFT
        if (pivots.left.rotation.z < Math.PI / 2)
            pivots.left.rotation.z += SPEED * delta;

        // RIGHT
        if (pivots.right.rotation.z > -Math.PI / 2)
            pivots.right.rotation.z -= SPEED * delta;

        // TOP
        if (pivots.top.rotation.x > -Math.PI / 2)
            pivots.top.rotation.x -= SPEED * delta;

        // BOTTOM
        if (pivots.bottom.rotation.x < Math.PI / 2)
            pivots.bottom.rotation.x += SPEED * delta;

        // BACK
        if (pivots.back.rotation.z > -Math.PI / 2)
            pivots.back.rotation.z -= SPEED * delta;
    }

    if (reset) {

        Object.values(pivots).forEach((pivot) => {

            pivot.rotation.x += (0 - pivot.rotation.x) * 0.15;
            pivot.rotation.y += (0 - pivot.rotation.y) * 0.15;
            pivot.rotation.z += (0 - pivot.rotation.z) * 0.15;

        });

    }

}

setAnimationCallback(animate);