# Installation

## Prerequisites

- Rust `stable`, `cargo`, and `rustup`
- Target triples depending on your board:
  - ESP32-C3 / QEMU RV32: `rustup target add riscv32imc-unknown-none-elf`
  - STM32C532 (Cortex-M33): `rustup target add thumbv8m.main-none-eabi`
- For flashing ESP32-C3 with RavomIO: `cargo install espflash --locked`

## Verify with `mio doctor`

Inside the `RavomIO` repository:

```sh
cargo build --locked
./target/debug/mio doctor
./target/debug/mio doctor --json
```
