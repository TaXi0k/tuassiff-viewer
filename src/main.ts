export {}

import { resetZoom } from "./zoom";
import { resetPan } from "./pan";
import { invoke } from "@tauri-apps/api/core";
import { spawnToast } from "./error_toats";

let imageOpened = false;

let canvasAspectRatio: number | null = null;

function formatBytes(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`;
    const units = ["KiB", "MiB", "GiB"]
    
    let v = bytes;
    let i = -1;
    while (v >= 1024 && i < units.length - 1) {
        v /= 1024;
        i++;
    }
    const decimals = v < 10 ? 2 : v < 100 ? 1 : 0;
    return `${v.toFixed(decimals)} ${units[i]}`;
}

function fitCanvasToViewport() {
    if (canvasAspectRatio === null) {
        return;
    }

    const canvas = document.getElementById("canvas-image") as HTMLCanvasElement;
    const container = document.getElementById("canvas-container");
    if (!container) {
        throw new Error("Canvas container not found");
    }

    const { width, height } = container.getBoundingClientRect();
    if (width / canvasAspectRatio <= height) {
        canvas.style.width = "100%";
        canvas.style.height = "auto";
    } else {
        canvas.style.width = "auto";
        canvas.style.height = "100%";
    }
}

window.addEventListener("resize", fitCanvasToViewport);

async function copyToClipboard(text: string) {
    await navigator.clipboard.writeText(text)
}

// Bitwise flags of ImagePayload
const FLAG_IMAGE = 0b0000_0001;

async function open_startup_file() {

    let offset = 0

    try {
        const buf: ArrayBuffer = await invoke('open_startup_image');
    
        const data_view = new DataView(buf);

        const flags = data_view.getUint8(offset); offset += 1;
        if (!(flags & FLAG_IMAGE)) return;

        const width = data_view.getUint32(offset, true); offset += 4;
        const height = data_view.getUint32(offset, true); offset += 4;
        const file_size = data_view.getBigUint64(offset, true); offset += 8;
        const path_length = data_view.getUint32(offset, true); offset += 4;
        const path_bytes = new Uint8Array(buf, offset, path_length);
        const path = new TextDecoder().decode(path_bytes);
        offset += path_length;
        
        const pixel_byte_count = width * height * 4;
        if (buf.byteLength !== offset + pixel_byte_count) {
            throw new Error(`Unexpected payload size: ${buf.byteLength}`);
        }
        const rgba = new Uint8ClampedArray(buf, offset, pixel_byte_count);

        const image_data = new ImageData(rgba, width, height);

        const canvas = document.getElementById("canvas-image") as HTMLCanvasElement;

        canvas.width = width;
        canvas.height = height;

        canvas.getContext("2d")?.putImageData(image_data, 0, 0);

        (document.getElementById("span-resolution") as HTMLElement).textContent = `${width} x ${height}`;
        (document.getElementById("span-filesize") as HTMLElement).textContent = formatBytes(Number(file_size));
        (document.getElementById("span-file-path") as HTMLElement).textContent = path;
        (document.getElementById("span-file-path") as HTMLElement).addEventListener('click', () => {
            if (path.length > 0) {
                copyToClipboard(path)
            }
        })

        canvasAspectRatio = width / height;
        canvas.style.aspectRatio = `${canvasAspectRatio}`;
        fitCanvasToViewport();
        resetZoom();
        resetPan();
        imageOpened = true;
    } 
    
    catch (e) {
        if (String(e) !== "e_nofile") spawnToast(String(e))
    }
}

async function open_file() {

    let offset = 0

    try {
        const buf: ArrayBuffer = await invoke('open_image');
    
        const data_view = new DataView(buf);

        const flags = data_view.getUint8(offset); offset += 1;
        if (!(flags & FLAG_IMAGE)) return;

        const width = data_view.getUint32(offset, true); offset += 4;
        const height = data_view.getUint32(offset, true); offset += 4;
        const file_size = data_view.getBigUint64(offset, true); offset += 8;
        const path_length = data_view.getUint32(offset, true); offset += 4;
        const path_bytes = new Uint8Array(buf, offset, path_length);
        const path = new TextDecoder().decode(path_bytes);
        offset += path_length;
        
        const pixel_byte_count = width * height * 4;
        if (buf.byteLength !== offset + pixel_byte_count) {
            throw new Error(`Unexpected payload size: ${buf.byteLength}`);
        }
        const rgba = new Uint8ClampedArray(buf, offset, pixel_byte_count);

        const image_data = new ImageData(rgba, width, height);

        const canvas = document.getElementById("canvas-image") as HTMLCanvasElement;

        canvas.width = width;
        canvas.height = height;

        canvas.getContext("2d")?.putImageData(image_data, 0, 0);

        (document.getElementById("span-resolution") as HTMLElement).textContent = `${width} x ${height}`;
        (document.getElementById("span-filesize") as HTMLElement).textContent = formatBytes(Number(file_size));
        (document.getElementById("span-file-path") as HTMLElement).textContent = path;
        (document.getElementById("span-file-path") as HTMLElement).addEventListener('click', () => {
            if (path.length > 0) {
                copyToClipboard(path)
            }
        })

        canvasAspectRatio = width / height;
        canvas.style.aspectRatio = `${canvasAspectRatio}`;
        fitCanvasToViewport();
        resetZoom();
        resetPan();
        imageOpened = true;
    } 
    
    catch (e) {
        if (String(e) !== "e_nofile") spawnToast(String(e))
    }
}

document.getElementById("button-open-file")?.addEventListener("click", () => {
    open_file()
})

window.addEventListener('keydown', (e) => {
    if (!imageOpened && ["o", "enter", " ", "insert"].includes(e.key.toLowerCase())) open_file 
})


window.addEventListener('DOMContentLoaded', () => {
    open_startup_file()
})
