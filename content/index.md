# Ravomi Documentation

Ravomi builds two open-source embedded Rust projects under Apache-2.0:

- **[Mio](https://github.com/Ravomi/Mio)** — Zero-heap, `#![no_std]` Rust UI engine (`mio-embedded`) and standalone host CLI (`mio-ui`).
- **[RavomIO](https://github.com/Ravomi/RavomIO)** — Embedded Rust CLI workbench (`mio`) for ESP32-C3 and shared desktop/device UI workflows.

## Where to start

- [Mio UI Engine](start.html) — `mio-embedded` architecture, `Mono1` / `Rgb565` buffers, `Animator`, `PackedFont`, and `mio-ui` quick start
- [RavomIO CLI](new-project.html) — Creating ESP32-C3 & CATCAT projects with `mio new`
- [Installation](installation.html) — Rust targets, `espflash`, and toolchain checks
- [Preview, Sim & Deploy](simulation-and-deploy.html) — Sharing `src/model.rs` and `src/view.rs` between desktop and hardware
- [CLI Reference](cli.html) — Full command list for `mio-ui` and `mio`
- [Contributing](contribute.html) — How to report board results and contribute
