export {}



const toastElement = document.getElementById("toast") as HTMLElement;
const toastHeaderElement = document.getElementById("h1-toast") as HTMLElement;
const toastParagraphElement = document.getElementById("p-toast") as HTMLElement;
const toastDurationElement = document.getElementById("div-toast-duration") as HTMLElement;

// How long a toast stays, in milliseconds
const baseToastDuration = 5000;
// -1 means no toast
let currentToastDuration = -1;

function parseError(code: string): [string, string] {
    let h = "";
    let p = "";

    if (code.startsWith("e_read")) {
        h = "Failed to read file";
        p = code.replace("e_read: ", "");
    } 
    else if (code.startsWith("e_magic")) {
        h = "Invalid magic";
        p = "The file doesn't start with the required magic bytes. Likely not a valid tuassiff file."
    }
    else if (code.startsWith("e_eof")) {
        h = "Unexpected EoF";
        p = "File ended before whole header could be read."
    }
    else if (code.startsWith("e_header")) {
        h = "Invalid header";
        p = "Failed to parse the width or height header as u32."
    }
    else if (code.startsWith("e_pixels")) {
        h = "Invalid pixel data";
        p = "Count of pixels provided doesn't match expected from width and height."
    }
    else if (code.startsWith("e_unknown")) {
        h = "Unknown error";
        p = "Something went wrong. Sorry."
    }

    return [h,p]
}

export function spawnToast(text: string) {
    const [h1, p] = parseError(text);

    toastHeaderElement.textContent = h1;
    toastParagraphElement.textContent = p;

    toastElement.style.display = 'block';
    currentToastDuration = baseToastDuration;
    
    const step = 16;

    const intervalId = setInterval(() => {
        currentToastDuration -= step;

        if (currentToastDuration <= 0) {
            clearInterval(intervalId);
            toastDurationElement.style.width = `${currentToastDuration/baseToastDuration * 100}%`
            toastElement.style.display = 'none';
            return;
        }

        toastDurationElement.style.width = `${currentToastDuration/baseToastDuration * 100}%`;
    }, step)

    return () => clearInterval(intervalId);
}