#!/usr/bin/env python3
"""Assemble index.html from the three source files in src/.

    python3 build.py

src/head.html  the page: styles and markup (French, with the English text in data-en attributes)
src/pre.js     language choice and loading of three.js and of the character model
src/game.js    the game itself
"""
from pathlib import Path

root = Path(__file__).resolve().parent
src = root / "src"
out = (
    (src / "head.html").read_text(encoding="utf8")
    + '<script type="module">\n'
    + (src / "pre.js").read_text(encoding="utf8")
    + "{\n"
    + (src / "game.js").read_text(encoding="utf8")
    + "}\n</script>\n</body>\n</html>\n"
)
(root / "index.html").write_text(out, encoding="utf8")
print("index.html:", len(out), "characters")
