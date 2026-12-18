# CLI Reference

## `mio-ui` (from [Ravomi/Mio](https://github.com/Ravomi/Mio))

- `mio-ui new [DIR] [--template <NAME>] [--display <mono1|rgb565>]` — Scaffold a standalone `#![no_std]` Mio UI project (interactive wizard if args omitted)
- `mio-ui check [--json]` — Verify built-in CJK glyph coverage, font licenses, and static page/strip RAM budgets
- `mio-ui replay <TEMPLATE>` — Run headless 6-frame pixel and business-logic regression
- `mio-ui preview` — Launch a native desktop preview window

## `mio` (from [Ravomi/RavomIO](https://github.com/Ravomi/RavomIO))

- `mio doctor [--json]` — Check Rust toolchain, `riscv32imc-unknown-none-elf`, and `espflash`
- `mio new [DIR] [--board esp32-c3-devkitm-1] [--ui]` — Create a new ESP32-C3 serial or shared-UI firmware project
- `mio b` / `mio build [--release] [--catcat] [--json]` — Build firmware
- `mio f` / `mio flash [--release] [-p <PORT>]` — Build and flash firmware
- `mio r` / `mio run [--release] [-p <PORT>] [--catcat]` — Build, flash, and monitor serial output
- `mio m` / `mio monitor [-b 115200] [-p <PORT>]` — Monitor serial port
- `mio c` / `mio clean` — Run `cargo clean`
- `mio preview` — Launch desktop preview for `--ui` projects
- `mio sim [--speed <N>]` — Run virtual clock simulator for `--ui` projects
