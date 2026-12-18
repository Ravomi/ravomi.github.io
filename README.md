# Ravomi website

GitHub Pages website for **Ravomi** ([Mio](https://github.com/Ravomi/Mio) & [RavomIO](https://github.com/Ravomi/RavomIO)), hosted at `https://ravomi.github.io/`.

Edit the homepage in `index.html`, shared styles in `style.css`, and documentation in `content/`. Regenerate `docs/*.html` before pushing:

```sh
python3 -m pip install Markdown==3.11
python3 build-docs.py
python3 -m http.server
```
