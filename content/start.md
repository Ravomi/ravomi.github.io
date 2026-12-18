# Mio UI Engine

**[Mio](https://github.com/Ravomi/Mio)** (`crates/mio-embedded`) is an independent `#![no_std]`, zero-heap Rust UI engine for bare-metal MCUs, Linux `/dev/fb0`, and desktop simulation.

## Key Capabilities

- **Tiny stack-only framebuffers**:
  - `MonoPageBuffer` (`Mono1`, 128 B stack buffer for 128×64 SSD1306 / SH1106 / CH1116 OLEDs)
  - `StripBuffer<Rgb565>` (2,272 B stack buffer for 4-line strips on 284×240 ST7789 SPI TFTs)
- **Zero-heap `Animator<SLOTS, DIRTY>`**: Fixed-capacity animation slots with `Linear`, `EaseIn`, `EaseOut`, `EaseInOut`, `CubicBezier`, and Q16 fixed-point `FixedTransition` / `FixedEasing` for no-FPU MCUs. Dirty-rect tracking returns idle screens to `0 B/frame` bus traffic.
- **27 embedded widgets & 298 vector icons**: Immediate-mode widgets in `mio-embedded` plus per-icon dead-code-strippable slices in `cpui-icons`.
- **CJK & proportional fonts**: Offline `cpui-fontconv` tool converts TTF/OTF/TTC to `1 / 2 / 4 / 8 bpp` `#![no_std]` `PackedFont` data, with `Frame::record` / `replay` for single-layout strip rendering.

## Quick Start with `mio-ui`

```sh
cargo build --locked -p mio-ui
MIO_UI="$PWD/target/debug/mio-ui"

cd "$(mktemp -d)"
"$MIO_UI" new panel --template dashboard --display rgb565
cd panel
"$MIO_UI" check --json
"$MIO_UI" replay dashboard
"$MIO_UI" preview
```
