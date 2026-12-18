# Contributing

Both **[Mio](https://github.com/Ravomi/Mio)** and **[RavomIO](https://github.com/Ravomi/RavomIO)** are open source under the Apache-2.0 License.

- Report bugs, board test results, or feature ideas via GitHub Issues on the respective repository.
- For **Mio**, run `cargo test --locked -p cpui-icons --all-features` and `cargo clippy --locked -p mio-embedded -p cpui-fontconv -p mio-ui --all-targets --all-features -- -D warnings` before opening a PR.
- For **RavomIO**, run `cargo test --workspace --locked` and `cargo clippy --workspace --all-targets --locked -- -D warnings`.
