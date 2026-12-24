import { getCurrentWindow } from '@tauri-apps/api/window';
const appWindow = getCurrentWindow();

export {}

const minimizeButton = document.getElementById("button-minimize-window") as HTMLElement;
const maximizeButton = document.getElementById("button-maximize-window") as HTMLElement;
const closeButton = document.getElementById("button-close-window") as HTMLElement;

minimizeButton.addEventListener('click', () => {
    appWindow.minimize()
})
maximizeButton.addEventListener('click', () => {
    appWindow.maximize()
})
closeButton.addEventListener('click', () => {
    appWindow.close()
})