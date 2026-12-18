# Preview, Sim & Deploy

## Mio (`mio-ui`)

- `mio-ui preview` opens a `winit` + `softbuffer` desktop window running the `#![no_std]` UI.
- `mio-ui replay <TEMPLATE>` runs headless 6-frame pixel & state regression against `tests/baseline.toml`.
- Feature flags on `mio-embedded`:
  - *(default)*: `#![no_std]` core
  - `embedded`: `embedded-hal` 1.0 drivers (`St7789`, `Ssd1306I2c`, `Ssd1306Spi`, `GpioKeypad`)
  - `linux-fb`: `/dev/fb0` dirty-rect output + `evdev` input
  - `os`: desktop `OsPal` / `OsFramebuffer`

## RavomIO (`mio`)

- `mio preview`: manual desktop interaction for shared `src/model.rs` + `src/view.rs` projects
- `mio sim --speed 2`: virtual clock simulation (pause, step, reset)
- `mio b --release --catcat`: cross-compile the CATCAT ST7789 284×240 firmware
- `mio r --release -p /dev/ttyACM0`: build, flash via `espflash`, and open serial monitor
