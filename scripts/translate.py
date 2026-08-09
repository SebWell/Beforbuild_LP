#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Pipeline de traduction beforbuild.com (en/es/it/de/nl).

Le FR (source de vérité) vit dans content_data.py. Ce script :
  1. --dump-src --lang X  écrit scripts/_dump_<lang>/ (chemin -> texte FR) pour
     que la traduction soit remplie dans scripts/<lang>/<unite>.json.
  2. --lang X              lit scripts/<lang>/<unite>.json (chemin -> texte traduit),
     valide la complétude (mêmes chemins que le FR, aucune valeur vide/inconnue),
     puis écrit les lignes D1 lang='X' (DELETE WHERE lang + INSERT), sans jamais
     toucher au FR. Les prix restent FR (EUR). legal/company restent FR (verbatim).

Usage :
  python3 scripts/translate.py --dump-src --lang en
  python3 scripts/translate.py --lang en          # -> D1 distante (PROD)
  D1_LOCAL=1 python3 scripts/translate.py --lang en   # -> D1 locale
"""
from __future__ import annotations

import argparse
import json
import os
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))

from d1_client import execute, execute_file, sql_str  # noqa: E402
from content_data import MODULES, HOME, SETTINGS, LANDINGS  # noqa: E402

REMOTE = os.environ.get("D1_LOCAL") != "1"
LANGS = ["en", "es", "it", "de", "nl"]
LANG_DIR = ROOT / "scripts"
DUMP_DIR = ROOT / "scripts" / "_dump"

# Clés de feuille non traduisibles (URLs, icônes, nombres, booléens, noms propres).
PROTECTED_LEAF = {
    "href", "src", "icon", "num", "key", "highlighted",
    "captions_src", "captions_lang", "captions_label",
    "price_monthly", "price_annual",
    "name", "mailto_subject", "cta_subject",
    "subject", "theme_color", "slug", "path",
}

# Racines jamais traduites (légal, entité légale).
SKIP_PREFIX = ("legal", "company")


def j(obj) -> str:
    return sql_str(json.dumps(obj, ensure_ascii=False))


# ── Flatten / rebuild génériques ──────────────────────────────────────────────
def flatten(obj, prefix="", out=None):
    """Chemins des feuilles string traduisibles d'un objet imbriqué."""
    if out is None:
        out = {}
    if isinstance(obj, dict):
        for k, v in obj.items():
            flatten(v, f"{prefix}.{k}" if prefix else k, out)
    elif isinstance(obj, list):
        for i, v in enumerate(obj):
            flatten(v, f"{prefix}.{i}", out)
    elif isinstance(obj, str):
        key = prefix.split(".")[-1]
        first = prefix.split(".")[0]
        if key in PROTECTED_LEAF or first in SKIP_PREFIX:
            return
        out[prefix] = obj
    return out


def rebuild(obj, trans, prefix=""):
    """Reconstruit l'objet en remplaçant chaque feuille string par sa traduction."""
    if isinstance(obj, dict):
        return {k: rebuild(v, trans, f"{prefix}.{k}" if prefix else k) for k, v in obj.items()}
    if isinstance(obj, list):
        return [rebuild(v, trans, f"{prefix}.{i}") for i, v in enumerate(obj)]
    if isinstance(obj, str):
        key = prefix.split(".")[-1]
        first = prefix.split(".")[0]
        if key in PROTECTED_LEAF or first in SKIP_PREFIX:
            return obj
        if prefix not in trans:
            raise ValueError(f"Traduction manquante pour {prefix}")
        return trans[prefix]
    return obj


# ── Unités de contenu ─────────────────────────────────────────────────────────
def home_translatable():
    return flatten(HOME)


def settings_translatable():
    # nav (labels + cta) + footer ; légal/company exclus (verbatim FR).
    out = {}
    for i, (href, label) in enumerate(SETTINGS["nav"]["links"]):
        out[f"nav.links.{i}.1"] = label
    out["nav.cta"] = SETTINGS["nav"]["cta"]
    out["footer.text"] = SETTINGS["footer"]["text"]
    out["footer.rights"] = SETTINGS["footer"]["rights"]
    return out


def rebuild_settings(trans):
    nav = dict(SETTINGS["nav"])
    nav["links"] = [
        [href, trans.get(f"nav.links.{i}.1", label)]
        for i, (href, label) in enumerate(SETTINGS["nav"]["links"])
    ]
    nav["cta"] = trans.get("nav.cta", SETTINGS["nav"]["cta"])
    footer = {
        "text": trans.get("footer.text", SETTINGS["footer"]["text"]),
        "rights": trans.get("footer.rights", SETTINGS["footer"]["rights"]),
    }
    return {"nav": nav, "footer": footer}


def module_translatable(m):
    return flatten(m)


def landing_translatable(l):
    return flatten(l)


UNITS = ["modules", "home", "settings", "landings"]


def unit_paths(lang):
    base = LANG_DIR / lang
    return {u: base / ("modules" if u == "modules" else f"{u}.json") for u in UNITS}


# ── Dump source (à traduire) ──────────────────────────────────────────────────
def dump_src(lang):
    dest = DUMP_DIR / lang
    dest.mkdir(parents=True, exist_ok=True)
    (dest / "modules").mkdir(exist_ok=True)
    for m in MODULES:
        p = dest / "modules" / f"{m['slug']}.json"
        p.write_text(
            json.dumps({k: {"fr": v} for k, v in module_translatable(m).items()}, ensure_ascii=False, indent=2),
            encoding="utf-8",
        )
    (dest / "home.json").write_text(
        json.dumps({k: {"fr": v} for k, v in home_translatable().items()}, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    (dest / "settings.json").write_text(
        json.dumps({k: {"fr": v} for k, v in settings_translatable().items()}, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    (dest / "landings").mkdir(exist_ok=True)
    for l in LANDINGS:
        p = dest / "landings" / f"{l['slug']}.json"
        p.write_text(
            json.dumps({k: {"fr": v} for k, v in landing_translatable(l).items()}, ensure_ascii=False, indent=2),
            encoding="utf-8",
        )
    print(f"Dump source écrit dans scripts/_dump/{lang}/")


# ── Build + seed d'une langue ─────────────────────────────────────────────────
def validate(lang):
    """Vérifie que scripts/<lang>/ contient toutes les traductions (et rien d'autre)."""
    expected = {
        **{f"modules.{m['slug']}.{k}": v for m in MODULES for k, v in module_translatable(m).items()},
        **{f"home.{k}": v for k, v in home_translatable().items()},
        **{f"settings.{k}": v for k, v in settings_translatable().items()},
        **{f"landings.{l['slug']}.{k}": v for l in LANDINGS for k, v in landing_translatable(l).items()},
    }
    trans = {}
    for m in MODULES:
        f = LANG_DIR / lang / "modules" / f"{m['slug']}.json"
        if not f.exists():
            raise SystemExit(f"Manque scripts/{lang}/modules/{m['slug']}.json")
        for k, v in flatten(json.loads(f.read_text(encoding="utf-8"))).items():
            trans[f"modules.{m['slug']}.{k}"] = v
    for unit in ("home", "settings"):
        f = LANG_DIR / lang / f"{unit}.json"
        if not f.exists():
            raise SystemExit(f"Manque scripts/{lang}/{unit}.json")
        for k, v in flatten(json.loads(f.read_text(encoding="utf-8"))).items():
            trans[f"{unit}.{k}"] = v
    for l in LANDINGS:
        f = LANG_DIR / lang / "landings" / f"{l['slug']}.json"
        if not f.exists():
            raise SystemExit(f"Manque scripts/{lang}/landings/{l['slug']}.json")
        for k, v in flatten(json.loads(f.read_text(encoding="utf-8"))).items():
            trans[f"landings.{l['slug']}.{k}"] = v

    missing = [k for k in expected if not trans.get(k, "").strip()]
    unknown = [k for k in trans if k not in expected]
    if missing:
        raise SystemExit(f"[{lang}] Traductions manquantes/vides ({len(missing)}) :\n  " + "\n  ".join(sorted(missing)[:40]))
    if unknown:
        raise SystemExit(f"[{lang}] Chemins inconnus : {sorted(unknown)[:20]}")
    return trans


def build_sql(lang):
    trans = validate(lang)
    lines = []

    lines.append(f"DELETE FROM products WHERE lang = {sql_str(lang)};")
    for order, m in enumerate(MODULES):
        rebuilt = rebuild(m, {k.removeprefix(f"modules.{m['slug']}."): v for k, v in trans.items() if k.startswith(f"modules.{m['slug']}.")})
        features = [[f["icon"], f["title"], f["desc"]] for f in rebuilt["features"]]
        lines.append(
            "INSERT INTO products (slug, path, status, sort_order, lang, name, subtitle, title, meta_desc, "
            "h1, \"desc\", features_section_title, features_section_desc, features, why_title, why_paragraphs, "
            "faq_title, faqs, cta_title, cta_desc, cta_subject, card_icon, card_subtitle, card_features, card_benefit) VALUES ("
            f"{sql_str(rebuilt['slug'])}, {sql_str('/modules/' + rebuilt['slug'] + '.html')}, 'published', {order}, {sql_str(lang)}, "
            f"{sql_str(rebuilt['name'])}, {sql_str(rebuilt['subtitle'])}, {sql_str(rebuilt['title'])}, {sql_str(rebuilt['meta'])}, "
            f"{sql_str(rebuilt['h1'])}, {sql_str(rebuilt['desc'])}, "
            f"{sql_str(rebuilt['features_section']['title'])}, {sql_str(rebuilt['features_section']['desc'])}, "
            f"{j(features)}, {sql_str(rebuilt['why']['title'])}, {j(rebuilt['why']['paragraphs'])}, "
            f"{sql_str(rebuilt['faq_title'])}, {j(rebuilt['faqs'])}, "
            f"{sql_str(rebuilt['cta']['title'])}, {sql_str(rebuilt['cta']['desc'])}, {sql_str(rebuilt['cta']['subject'])}, "
            f"{sql_str(rebuilt['card']['icon'])}, {sql_str(rebuilt['card']['subtitle'])}, {j(rebuilt['card']['features'])}, {sql_str(rebuilt['card']['benefit'])});"
        )

    home_trans = {k.removeprefix("home."): v for k, v in trans.items() if k.startswith("home.")}
    rebuilt_home = rebuild(HOME, home_trans)
    lines.append(f"DELETE FROM home_sections WHERE section_key = 'home' AND lang = {sql_str(lang)};")
    lines.append(
        "INSERT INTO home_sections (section_key, status, payload_json, lang) "
        f"VALUES ('home', 'published', {j(rebuilt_home)}, {sql_str(lang)});"
    )

    settings_trans = {k.removeprefix("settings."): v for k, v in trans.items() if k.startswith("settings.")}
    rebuilt_settings = rebuild_settings(settings_trans)
    lines.append(f"DELETE FROM settings WHERE lang = {sql_str(lang)};")
    for key, payload in rebuilt_settings.items():
        lines.append(
            "INSERT INTO settings (key, payload_json, lang) "
            f"VALUES ({sql_str(key)}, {j(payload)}, {sql_str(lang)});"
        )

    lines.append(f"DELETE FROM landings WHERE lang = {sql_str(lang)};")
    for order, l in enumerate(LANDINGS):
        rebuilt = rebuild(l, {k.removeprefix(f"landings.{l['slug']}."): v for k, v in trans.items() if k.startswith(f"landings.{l['slug']}.")})
        pains = [[p["icon"], p["title"], p["desc"]] for p in rebuilt["pains"]]
        highlights = [[h["icon"], h["title"], h["desc"]] for h in rebuilt["highlights"]]
        lines.append(
            "INSERT INTO landings (slug, path, status, sort_order, lang, title, meta_desc, h1, lead, "
            "\"desc\", pains_title, pains, modules_title, modules_desc, highlights_title, highlights, "
            "faq_title, faqs, cta_title, cta_desc) VALUES ("
            f"{sql_str(rebuilt['slug'])}, {sql_str('/' + rebuilt['slug'])}, 'published', {order}, {sql_str(lang)}, "
            f"{sql_str(rebuilt['title'])}, {sql_str(rebuilt['meta'])}, {sql_str(rebuilt['h1'])}, {sql_str(rebuilt['lead'])}, "
            f"{sql_str(rebuilt['desc'])}, {sql_str(rebuilt['pains_title'])}, {j(pains)}, "
            f"{sql_str(rebuilt['modules_title'])}, {sql_str(rebuilt['modules_desc'])}, "
            f"{sql_str(rebuilt['highlights_title'])}, {j(highlights)}, "
            f"{sql_str(rebuilt['faq_title'])}, {j(rebuilt['faqs'])}, "
            f"{sql_str(rebuilt['cta_title'])}, {sql_str(rebuilt['cta_desc'])});"
        )

    return lines


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dump-src", action="store_true", help="écrit le dump source pour une langue")
    ap.add_argument("--lang", required=True, help="langue cible (en/es/it/de/nl)")
    ap.add_argument("--no-exec", action="store_true", help="écrit le SQL sans exécuter")
    args = ap.parse_args()

    if args.lang not in LANGS:
        raise SystemExit(f"Langue invalide : {args.lang} (attendue : {', '.join(LANGS)})")

    if args.dump_src:
        dump_src(args.lang)
        return

    sql_path = ROOT / "scripts" / f"_translate_{args.lang}.sql"
    sql_path.write_text("\n".join(build_sql(args.lang)), encoding="utf-8")
    print(f"Wrote {sql_path.relative_to(ROOT)} ({'local' if not REMOTE else 'remote'})")
    if not args.no_exec:
        execute_file(sql_path, remote=REMOTE)
        c = execute(
            f"SELECT (SELECT COUNT(*) FROM products WHERE lang='{args.lang}') p, "
            f"(SELECT COUNT(*) FROM landings WHERE lang='{args.lang}') l, "
            f"(SELECT COUNT(*) FROM home_sections WHERE lang='{args.lang}') h, "
            f"(SELECT COUNT(*) FROM settings WHERE lang='{args.lang}') s",
            remote=REMOTE,
        )[0]
        print(f"OK [{args.lang}]: {c['p']} produits, {c['l']} landings, {c['h']} home, {c['s']} settings")


if __name__ == "__main__":
    main()
