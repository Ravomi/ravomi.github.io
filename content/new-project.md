# RavomIO CLI

**[RavomIO](https://github.com/Ravomi/RavomIO)** is an embedded Rust CLI prototype (`mio`) targeting ESP32-C3 and shared desktop/device UI development.

## Create a Serial Firmware Project

```sh
cargo build --locked
MIO="$PWD/target/debug/mio"

cd "$(mktemp -d)"
"$MIO" new hello --board esp32-c3-devkitm-1
cd hello
"$MIO" b --release
"$MIO" r --release -p /dev/ttyACM0
```

`mio.toml` declares `board` and `monitor_baud`. Standard Cargo dependencies and `Cargo.toml` manage the firmware build.

## Create a Shared UI Project

```sh
cd "$(mktemp -d)"
"$MIO" new dashboard --ui
cd dashboard
"$MIO" preview
"$MIO" sim --speed 2
"$MIO" b --release --catcat
```

`src/model.rs` holds application state and `src/view.rs` defines the 284×240 RGB565 interface shared between the desktop window and the CATCAT ESP32-C3 + ST7789 firmware.
