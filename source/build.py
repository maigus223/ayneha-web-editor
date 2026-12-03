#!/usr/bin/env python3
"""Assemble AYNEHA Editor en un seul fichier HTML autonome.

Sorties :
  dist/web/      -> à déposer sur ayneha.org (index.html + PWA hors ligne)
  dist/android/  -> index.html à copier dans app/src/main/assets/ du projet Android
"""
import base64, json, os, shutil
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
SRC, VEN, DIST = (os.path.join(HERE, d) for d in ("src", "vendor", "dist"))
VERSION = "1.1.0"
NIGHT, ORANGE = (11, 31, 58), (255, 102, 0)


def read(p, mode="r"):
    with open(p, mode, **({} if "b" in mode else {"encoding": "utf-8"})) as f:
        return f.read()


WEB_NAME, ANDROID_NAME = "AYNEHA Web Editor", "AYNEHA Editor"
WEB_REPO, ANDROID_REPO = "https://github.com/maigus223/ayneha-web-editor", "https://github.com/maigus223/ayneha-editor"


def assemble(pwa):
    font_b64 = base64.b64encode(read(os.path.join(VEN, "ayneha_pro.ttf"), "rb")).decode()
    html = read(os.path.join(SRC, "template.html"))
    parts = {
        "{{FONT_B64}}": font_b64,
        "{{QUILL_CSS}}": read(os.path.join(VEN, "quill.snow.css")),
        "{{APP_CSS}}": read(os.path.join(SRC, "app.css")),
        "{{QUILL_JS}}": read(os.path.join(VEN, "quill.js")).replace("</script", "<\\/script"),
        "{{H2I_JS}}": read(os.path.join(VEN, "html-to-image.js")).replace("</script", "<\\/script"),
        "{{CONFIG_JS}}": read(os.path.join(SRC, "config.js"))
            .replace('displayName: "AYNEHA Editor"', 'displayName: "%s"' % (WEB_NAME if pwa else ANDROID_NAME))
            .replace('sourceCode: "https://github.com/maigus223/ayneha-editor"', 'sourceCode: "%s"' % (WEB_REPO if pwa else ANDROID_REPO)),
        "{{SCRIPT_JS}}": read(os.path.join(SRC, "ayneha-script.js")),
        "{{APP_JS}}": read(os.path.join(SRC, "app.js")),
    }
    for k, v in parts.items():
        html = html.replace(k, v)
    pwa_tags = ('<link rel="manifest" href="manifest.json">\n'
                '<link rel="icon" type="image/png" sizes="192x192" href="icons/icon-192.png">\n'
                '<link rel="apple-touch-icon" href="icons/icon-192.png">') if pwa else ""
    name = WEB_NAME if pwa else ANDROID_NAME
    html = html.replace("<title>AYNEHA Editor</title>", "<title>%s</title>" % name)
    html = html.replace('<b id="app-name">AYNEHA Editor</b>', '<b id="app-name">%s</b>' % name)
    html = html.replace('content="AYNEHA Editor - ', 'content="%s - ' % name)
    return html.replace("<!--PWA-->", pwa_tags)


def icon(size, maskable=False, round_=False, foreground_only=False):
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    if not foreground_only:
        if round_:
            d.ellipse([0, 0, size - 1, size - 1], fill=NIGHT)
        elif maskable:
            d.rectangle([0, 0, size, size], fill=NIGHT)
        else:
            d.rounded_rectangle([0, 0, size - 1, size - 1], radius=int(size * 0.22), fill=NIGHT)
    # anneau orange + glyphe H
    scale = 0.40 if (maskable or foreground_only) else 0.50
    r = size * scale / 2 + size * 0.07
    c = size / 2
    d.ellipse([c - r, c - r, c + r, c + r], outline=ORANGE, width=max(2, int(size * 0.035)))
    font = ImageFont.truetype(os.path.join(VEN, "ayneha_pro.ttf"), int(size * scale))
    ch = ""
    bb = d.textbbox((0, 0), ch, font=font)
    w, h = bb[2] - bb[0], bb[3] - bb[1]
    d.text((c - w / 2 - bb[0], c - h / 2 - bb[1]), ch, font=font, fill=(255, 255, 255))
    return img


def main():
    if os.path.isdir(DIST):
        shutil.rmtree(DIST)
    web, andr = os.path.join(DIST, "web"), os.path.join(DIST, "android")
    os.makedirs(os.path.join(web, "icons")); os.makedirs(andr)
    with open(os.path.join(web, "index.html"), "w", encoding="utf-8") as f:
        f.write(assemble(True))
    with open(os.path.join(andr, "index.html"), "w", encoding="utf-8") as f:
        f.write(assemble(False))

    icon(192).save(os.path.join(web, "icons", "icon-192.png"))
    icon(512).save(os.path.join(web, "icons", "icon-512.png"))
    icon(512, maskable=True).save(os.path.join(web, "icons", "icon-512-maskable.png"))

    manifest = {
        "name": WEB_NAME, "short_name": WEB_NAME,
        "description": "Éditeur de texte en écriture AYNEHA, hors ligne.",
        "version": VERSION, "start_url": "./index.html", "scope": "./",
        "display": "standalone", "background_color": "#06132A", "theme_color": "#0B1F3A",
        "lang": "fr", "dir": "ltr",
        "icons": [
            {"src": "icons/icon-192.png", "sizes": "192x192", "type": "image/png"},
            {"src": "icons/icon-512.png", "sizes": "512x512", "type": "image/png"},
            {"src": "icons/icon-512-maskable.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"},
        ],
    }
    with open(os.path.join(web, "manifest.json"), "w", encoding="utf-8") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=2)
    # Règle du projet : version.txt identique au numéro de manifest.json
    with open(os.path.join(web, "version.txt"), "w") as f:
        f.write(VERSION)
    sw = read(os.path.join(SRC, "sw.js")).replace("__VERSION__", VERSION)
    with open(os.path.join(web, "sw.js"), "w", encoding="utf-8") as f:
        f.write(sw)
    with open(os.path.join(web, "README.md"), "w", encoding="utf-8") as f:
        f.write("# %s\n\nÉditeur de texte en écriture AYNEHA (songhay), hors ligne, sans compte, sans traceur.\n\n"
                "- Utiliser l'éditeur : https://maigus223.github.io/ayneha-web-editor/\n"
                "- Version %s - By MAIGUS - https://ayneha.org\n"
                "- Code source : dossier `source/` (src = code de l'éditeur, vendor = Quill, html-to-image et police AYNEHA, build.py = assemble le fichier index.html)\n\n"
                "## Licence / License\n"
                "- **Code** : GNU GPL v3.0 ou ultérieure (voir [LICENSE](LICENSE)). / Code: GNU GPL v3.0 or later.\n"
                "- **Police Ayneha Pro** : SIL Open Font License 1.1 (voir [OFL.txt](OFL.txt)). / Font: SIL OFL 1.1.\n"
                "- **Bibliothèques incluses** : Quill (BSD-3-Clause, voir [LICENSE-quill.txt](LICENSE-quill.txt)), html-to-image (MIT, voir [LICENSE-html-to-image.txt](LICENSE-html-to-image.txt)). / Included libraries: Quill (BSD-3-Clause), html-to-image (MIT).\n"
                "- **Nom « AYNEHA », logos et identité visuelle** : non couverts par la GPL. / The AYNEHA name, logos and visual identity are not covered by the GPL.\n\n"
                "**Concepteur et créateur : Mahamadou Issiaka MAIGA (MAIGUS)**\n"
                "Contact : gwokmt2q@duck.com\n" % (WEB_NAME, VERSION))
    for f in ("LICENSE", "OFL.txt"):
        shutil.copy(os.path.join(HERE, "legal", f), os.path.join(web, f))
    for lic in ("LICENSE-quill.txt", "LICENSE-html-to-image.txt"):
        shutil.copy(os.path.join(VEN, lic), os.path.join(web, lic))

    # Icônes Android
    res = os.path.join(DIST, "android-res")
    for q, s in {"mdpi": 48, "hdpi": 72, "xhdpi": 96, "xxhdpi": 144, "xxxhdpi": 192}.items():
        os.makedirs(os.path.join(res, "mipmap-" + q))
        icon(s).save(os.path.join(res, "mipmap-" + q, "ic_launcher.png"))
        icon(s, round_=True).save(os.path.join(res, "mipmap-" + q, "ic_launcher_round.png"))
    os.makedirs(os.path.join(res, "drawable-nodpi"))
    icon(432, foreground_only=True).save(os.path.join(res, "drawable-nodpi", "ic_launcher_foreground.png"))
    # Copie directe dans le projet Android voisin
    app = os.path.join(HERE, "..", "android", "app", "src", "main")
    if os.path.isdir(app):
        os.makedirs(os.path.join(app, "assets"), exist_ok=True)
        shutil.copy(os.path.join(andr, "index.html"), os.path.join(app, "assets", "index.html"))
        for d in os.listdir(res):
            dst = os.path.join(app, "res", d)
            os.makedirs(dst, exist_ok=True)
            for f in os.listdir(os.path.join(res, d)):
                shutil.copy(os.path.join(res, d, f), os.path.join(dst, f))
    print("OK", os.path.getsize(os.path.join(web, "index.html")) // 1024, "Ko")


if __name__ == "__main__":
    main()
