export {}

const canvas = document.getElementById("canvas-image") as HTMLElement;
const canvasContainer = document.getElementById("canvas-container") as HTMLElement;
const buttonTransformReset = document.getElementById("button-transform-reset") as HTMLElement;

let panY = 0;
let panX = 0;
let isDragging = false;
let startX = 0;
let startY = 0;

function applyTransform() {
    canvas.style.translate = `${panX}px ${panY}px`;
}

canvas.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return

    isDragging = true;
    startX = e.clientX - panX;
    startY = e.clientY - panY;
    canvas.setPointerCapture(e.pointerId);
    canvas.style.cursor = 'grabbing';
});

canvas.addEventListener("pointermove", (e) => {
    if (!isDragging) return;

    panX = e.clientX - startX;
    panY = e.clientY - startY;
    applyTransform();
});

canvasContainer.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return

    isDragging = true;
    startX = e.clientX - panX;
    startY = e.clientY - panY;
    canvas.setPointerCapture(e.pointerId);
    canvas.style.cursor = 'grabbing';
});

canvasContainer.addEventListener("pointermove", (e) => {
    if (!isDragging) return;

    panX = e.clientX - startX;
    panY = e.clientY - startY;
    applyTransform();
});

function stopDragging(e: PointerEvent) {
    if (!isDragging) return;

    isDragging = false;
    if (canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
    }
    canvas.style.cursor = "grab";
}

export function resetPan() {
    panY = 0;
    panX = 0;
    isDragging = false;
    startX = 0;
    startY = 0;

    applyTransform();
}

canvas.addEventListener("pointerup", stopDragging);
canvas.addEventListener("pointercancel", stopDragging);
canvasContainer.addEventListener("pointerup", stopDragging);
canvasContainer.addEventListener("pointercancel", stopDragging);

buttonTransformReset.addEventListener('click', () => {
    resetPan()
})

window.addEventListener('keydown', (e) => {
    if (e.key === "r" || e.key === "R") {
        resetPan()
    }
})
