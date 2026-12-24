![Tuassiff Viewer](/assets/banner.svg)

**The only way to look at a Tuassiff image. Which is to say, the only way to look at a file nobody should be using.**

The official viewer for [**tuassiff**](https://crates.io/crates/tuassiff/) - the Totally Unoptimized and Super Slow Image File Format.

---

Maintainers: [@TaXi0k](https://github.com/TaXi0k)

## What is this?

A tiny desktop app that opens, displays and does almost nothing else with **tuassiff** files. Because an image format you can't look at is just a very expensive text file.

Built with [Tauri](https://tauri.app/) - so it's a webview rendering your raw pixels.

### What it does?

- **Opens `.tuassiff` files** - via file dialog or first command-line argument (double-click support, once installed).
- **Displays the image** - once you open a file you can also **VIEW IT**! Additionally you can **zoom**, **pan** and that's it.
- **Copies the image** - allows you to easily copy the image by simply right-clicking the canvas. The copied image is PNG so you can paste it in something that prefers images not to be uncompressed.
- **Light & dark themes** - switches automatically matching your OS - since I care about eyes of my dear users.
- **Copy path** - path of opened file is displayed at top of the window, you can easily copy it by just clicking.

### What it deliberately does **not** do?

No metadata panel - there is no metadata. No rotate - train your neck, you likely sit too much anyway. No print, no delete, no wallpapers, no AI upscale, no "edit in Paint". It's a viewer, it views.

## Usage

- **Open a file**: top-left **Open a file** button or launch with path provided:
    ```bash
    tuassiff-viewer <path/to/image.tuassiff> #extension doesn't really matter
    ```
- **Zoom**: mouse wheel and `+` / `-`, there are also dedicated zoom in and zoom out buttons.
- **Pan**: just hold left and drag.
- **Copy path**: click path in the top ribbon.
- **Copy image**: right-click -> *Copy image*.

## Installation

### From a release (easy)

Grab the installer for your platform from the [latest release](https://github.com/TaXi0k/tuassiff-viewer/releases/latest):
- **Windows**: `.msi` / NSIS `.exe`
- **Linux**: `.deb` / `.AppImage` / `.rpm`
- **\*BSD**: nah
- **macOS**: no

Installing registers the `.tuassiff` file association so double-clicking a file opens it.

> These installers are **unsigned** — Windows SmartScreen and macOS Gatekeeper will warn you.

### Building from source (recommended)

#### Pre-requisites:

- Stable rust toolchain: `rustup toolchain install stable`, which requires `rustup` to be installed.
- Tauri CLI: `cargo install tauri-cli`
- Node.js
- On Linux: `GTK`/`WebKitGTK` dev packages

#### Process:

1. Clone the repo `git clone https://github.com/TaXi0k/tuassiff-viewer.git`
2. Enter: `cd tuassiff-viewer`
3. Build: `cargo tauri build`

## Built with
- [Tauri v2](https://tauri.app/) - the app shell, IPC, and webview
- [tuassiff](https://crates.io/crates/tuassiff/) - the format and decoding library
- [Ubuntu Font](https://design.ubuntu.com/font/) - main font of the app, licensed under UFL 1.0 (see `licenses/`)
- [JetBrains Mono Nerd Font](https://github.com/ryanoasis/nerd-fonts) - for the icons, licensed under OFL 1.1, patched by Nerd Fonts (see `licenses/`)

## License

This project is licensed under the [**Apache License Version 2.0**](https://www.apache.org/licenses/LICENSE-2.0).

Bundled fonts are licensed separately - see [licenses/](licenses/).