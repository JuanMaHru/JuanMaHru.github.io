#!/usr/bin/env python3
"""Genera las páginas de cada vista a partir de tools/template.html.
Uso: python3 tools/build.py
Las vistas (qué proyectos, habilidades y textos muestra cada una) se definen en js/views.js.
Acá solo se define lo que debe estar en el HTML estático: título, descripción, URL y robots."""
import pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
BASE = "https://juanmahru.github.io/"
VIEWS = {
  "todo": dict(file="index.html", url=BASE, label=("v.todo","Todo"), robots="index, follow",
    title="Juan Manuel Hruby · Game Designer Portfolio (NOHRU)",
    ogtitle="Juan Manuel Hruby · Game Designer Portfolio",
    desc="Game Designer portfolio of Juan Manuel Hruby (NOHRU), Buenos Aires. Systems design, level design and game feel across 10 projects in Unity, Unreal Engine 5, Ren'Py and web. Portfolio de game design.",
    ogdesc="Portfolio de Juan Manuel Hruby (NOHRU): game design de sistemas, niveles y game feel. 10 proyectos, estudios en UADE y contacto.",
    jsonld=True),
  "programacion": dict(file="programacion.html", url=BASE+"programacion.html", label=("v.prog","Programación"), robots="index, follow",
    title="Juan Manuel Hruby · Programación de videojuegos y web (NOHRU)",
    ogtitle="Juan Manuel Hruby · Programación de videojuegos y web",
    desc="Portfolio de programación de Juan Manuel Hruby (NOHRU), Buenos Aires: C#, Unity, gameplay, sistemas y desarrollo web. Estudiante de Desarrollo de Videojuegos en UADE.",
    ogdesc="Proyectos de programación de Juan Manuel Hruby (NOHRU): gameplay, sistemas y desarrollo web. Materias de programación cursadas en UADE."),
  "software": dict(file="cv-software.html", url=BASE+"cv-software.html", label=("v.soft","Software"), robots="index, follow",
    title="Juan Manuel Hruby · Desarrollador de software · Sistemas y web (NOHRU)",
    ogtitle="Juan Manuel Hruby · Desarrollador de software · Sistemas y web",
    desc="Desarrollador de software · Sistemas y web. Juan Manuel Hruby (NOHRU), Buenos Aires: estudiante de Desarrollo de Videojuegos en UADE, 9 proyectos con código propio, varios jugables en el navegador. Software developer, systems and web.",
    ogdesc="Juan Manuel Hruby (NOHRU), Buenos Aires. Desarrollo de software y sistemas a medida: 9 proyectos con código propio, jugables en el navegador."),
  "game-design": dict(file="game-design.html", url=BASE+"game-design.html", label=("v.gd","Game design"), robots="index, follow",
    title="Juan Manuel Hruby · Game Design: sistemas, niveles y game feel (NOHRU)",
    ogtitle="Juan Manuel Hruby · Game Design",
    desc="Game design portfolio of Juan Manuel Hruby (NOHRU), Buenos Aires: systems design, level design, narrative and game feel across 10 projects.",
    ogdesc="Portfolio de game design de Juan Manuel Hruby (NOHRU): sistemas, niveles, narrativa y game feel."),
  "arte": dict(file="arte.html", url=BASE+"arte.html", label=("v.arte","Arte"), robots="index, follow",
    title="Juan Manuel Hruby · Arte 3D, animación y dibujo (NOHRU)",
    ogtitle="Juan Manuel Hruby · Arte",
    desc="Art portfolio of Juan Manuel Hruby (NOHRU), Buenos Aires: 3D modeling and animation in Blender, animation in After Effects, drawing in Photoshop and Illustrator, design in Canva.",
    ogdesc="Portfolio de arte de Juan Manuel Hruby (NOHRU): modelado y animación 3D, dibujo y diseño."),
}
import time
tpl = (ROOT/"tools/template.html").read_text(encoding="utf-8").replace("__V__", time.strftime("%Y%m%d%H%M"))
jsonld = (ROOT/"tools/jsonld-index.html").read_text(encoding="utf-8").strip()
def esc(x): return x.replace("&","&amp;").replace('"',"&quot;")
for key, v in VIEWS.items():
    bar = ['<nav class="viewbar mono" aria-label="Vistas / Views">']
    for k, w in VIEWS.items():
        if not w["label"]: continue
        href = "./" if k == "todo" else w["file"]
        cur = ' aria-current="page"' if k == key else ""
        bar.append(f'<a href="{href}"{cur} data-i18n="{w["label"][0]}">{w["label"][1]}</a>')
    bar.append("</nav>")
    html = tpl
    for a, b in {"{{TITLE}}":esc(v["title"]), "{{OGTITLE}}":esc(v["ogtitle"]), "{{DESC}}":esc(v["desc"]), "{{OGDESC}}":esc(v["ogdesc"]),
                 "{{URL}}":v["url"], "{{ROBOTS}}":v["robots"], "{{VIEW}}":key, "{{VIEWBAR}}":"".join(bar),
                 "{{JSONLD}}": jsonld if v.get("jsonld") else ""}.items():
        html = html.replace(a, b)
    if key == "software":
        html = html.replace("og-nohru.jpg", "og-software.jpg").replace("NOHRU · Juan Manuel Hruby, Game Designer", "NOHRU · Juan Manuel Hruby, Desarrollador de software")
    assert "{{" not in html
    (ROOT/v["file"]).write_text(html, encoding="utf-8")
    print("escribió", v["file"])
