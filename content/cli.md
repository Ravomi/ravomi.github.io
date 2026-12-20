# CLI Reference

## `mio-ui` (from [Ravomi/Mio](https://github.com/Ravomi/Mio))

- `mio-ui new` / `mio-ui n [DIR] [--template <dashboard|blank>] [--display <mono1|rgb565>]` — Scaffold a standalone `#![no_std]` Mio UI project (launches an interactive wizard when `DIR` is omitted in a terminal)
- `mio-ui check [--json]` — Statically verify built-in CJK glyph coverage (with `file:line:column` diagnostics), font licenses, and page/strip RAM budgets
- `mio-ui replay [CASE] [--json]` — Run headless 6-frame deterministic input and pixel-baseline regression without a window system
- `mio-ui preview` — Launch a native desktop preview window (`winit` + `softbuffer`)

## `mio` (from [Ravomi/RavomIO](https://github.com/Ravomi/RavomIO))

- `mio doctor [--json]` — Check host Rust toolchain, `riscv32imc-unknown-none-elf`, and `espflash` without modifying the system
- `mio new` / `mio n [DIR] [--board esp32-c3-devkitm-1] [--ui]` — Create an ESP32-C3 serial or shared-UI firmware project (guided wizard with `Esc` step-back if `DIR` is omitted)
- `mio init` / `mio i [--board esp32-c3-devkitm-1]` — Initialize a serial firmware project in an empty directory
- `mio preview` — Open the desktop UI preview without touching hardware or flashers
- `mio sim [--speed <1..100>]` — Run controlled virtual-clock simulation (pause, single-step, reset)
- `mio b` / `mio build [--release] [--catcat] [--json]` — Cross-compile firmware and report the artifact path
- `mio f` / `mio flash [--release] [--catcat] [-p <PORT>]` — Build and flash firmware to the target device
- `mio r` / `mio run [--release] [--catcat] [-p <PORT>] [--timings] [--json]` — Build, flash, and monitor serial output (with optional stage-by-stage timing up to first output)
- `mio m` / `mio monitor [-b 115200] [-p <PORT>]` — Open serial monitor without rebuilding or reflashing
- `mio c` / `mio clean` — Clean Cargo build artifacts while preserving project sources
