export {}

const buttonZoomIn = document.getElementById("button-zoom-in") as HTMLElement;
const buttonZoomOut = document.getElementById("button-zoom-out") as HTMLElement;
const buttonTransformReset = document.getElementById("button-transform-reset") as HTMLElement;
const spanZoomAmount = document.getElementById("span-zoom") as HTMLElement;
const canvas = document.getElementById("canvas-image") as HTMLElement;

let zoom = 100;

function applyTransform() {
    canvas.style.scale = `${zoom/100}`
}

function zoomIn(percent: number) {
    if (zoom >= 300) return

    zoom += percent;
    applyTransform();
    spanZoomAmount.textContent = `${Math.round(zoom)}%`
}
function zoomOut(percent: number) {
    if (zoom <= 5) return

    zoom -= percent;
    applyTransform();
    spanZoomAmount.textContent = `${Math.round(zoom)}%`
}
export function resetZoom() {
    zoom = 100;
    applyTransform();
    spanZoomAmount.textContent = `${Math.round(zoom)}%`
}

buttonZoomIn.addEventListener('click', () => {
    zoomIn(5)
})
buttonZoomOut.addEventListener('click', () => {
    zoomOut(5)
})
buttonTransformReset.addEventListener('click', () => {
    resetZoom()
})

function onScrollDown(dist: number) {
    zoomOut(Math.abs(dist) / 20)
}
function onScrollUp(dist: number) {
    zoomIn(Math.abs(dist) / 20)
}


window.addEventListener('wheel', (e) => {
    if (e.deltaY > 0) onScrollDown(e.deltaY);
    else if (e.deltaY < 0) onScrollUp(e.deltaY);
}, { passive: true });

window.addEventListener('keydown', (e) => {
    switch (e.key.toLowerCase()) {
        case "r":
            resetZoom();
            break;
        case "+":
        case "=":
            zoomIn(5);
            break;
        case "-":
        case "_":
            zoomOut(5);
            break;
    }
})