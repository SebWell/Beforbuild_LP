#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Seed FR du contenu beforbuild.com vers D1 (beforbuild-content).

Reset destructif de products/home_sections/prices/settings pour lang='fr'.
Source : scripts/content_data.py (MODULES, HOME, PRICES, SETTINGS).
Les autres langues sont injectées par translate.py (jamais touchées ici).

Usage :
  python3 scripts/seed_content.py       # -> D1 distante (PROD)
  D1_LOCAL=1 python3 scripts/seed_content.py  # -> D1 locale
"""
from __future__ import annotations

import json
import os
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))

from d1_client import execute, execute_file, sql_str  # noqa: E402
from content_data import MODULES, HOME, PRICES, SETTINGS, LANDINGS  # noqa: E402

REMOTE = os.environ.get("D1_LOCAL") != "1"
LANG = "fr"


def j(obj) -> str:
    return sql_str(json.dumps(obj, ensure_ascii=False))


def module_row(m, order):
    features = [[f["icon"], f["title"], f["desc"]] for f in m["features"]]
    return (
        "INSERT INTO products (slug, path, status, sort_order, lang, name, subtitle, title, meta_desc, "
        "h1, \"desc\", features_section_title, features_section_desc, features, why_title, why_paragraphs, "
        "faq_title, faqs, cta_title, cta_desc, cta_subject, card_icon, card_subtitle, card_features, card_benefit) VALUES ("
        f"{sql_str(m['slug'])}, {sql_str('/modules/' + m['slug'] + '.html')}, 'published', {order}, {sql_str(LANG)}, "
        f"{sql_str(m['name'])}, {sql_str(m['subtitle'])}, {sql_str(m['title'])}, {sql_str(m['meta'])}, "
        f"{sql_str(m['h1'])}, {sql_str(m['desc'])}, "
        f"{sql_str(m['features_section']['title'])}, {sql_str(m['features_section']['desc'])}, "
        f"{j(features)}, {sql_str(m['why']['title'])}, {j(m['why']['paragraphs'])}, "
        f"{sql_str(m['faq_title'])}, {j(m['faqs'])}, "
        f"{sql_str(m['cta']['title'])}, {sql_str(m['cta']['desc'])}, {sql_str(m['cta']['subject'])}, "
        f"{sql_str(m['card']['icon'])}, {sql_str(m['card']['subtitle'])}, {j(m['card']['features'])}, {sql_str(m['card']['benefit'])});"
    )


def price_rows():
    out = ["DELETE FROM prices WHERE lang = 'fr';"]
    for key, (amount, display) in PRICES.items():
        out.append(
            "INSERT INTO prices (key, display, amount, lang) "
            f"VALUES ({sql_str(key)}, {sql_str(display)}, {amount}, {sql_str(LANG)});"
        )
    return out


def settings_rows():
    out = ["DELETE FROM settings WHERE lang = 'fr';"]
    for key, payload in SETTINGS.items():
        out.append(
            "INSERT INTO settings (key, payload_json, lang) "
            f"VALUES ({sql_str(key)}, {j(payload)}, {sql_str(LANG)});"
        )
    return out


def landing_row(l, order):
    pains = [[p["icon"], p["title"], p["desc"]] for p in l["pains"]]
    highlights = [[h["icon"], h["title"], h["desc"]] for h in l["highlights"]]
    return (
        "INSERT INTO landings (slug, path, status, sort_order, lang, title, meta_desc, h1, lead, "
        "\"desc\", pains_title, pains, modules_title, modules_desc, highlights_title, highlights, "
        "faq_title, faqs, cta_title, cta_desc) VALUES ("
        f"{sql_str(l['slug'])}, {sql_str('/' + l['slug'])}, 'published', {order}, {sql_str(LANG)}, "
        f"{sql_str(l['title'])}, {sql_str(l['meta'])}, {sql_str(l['h1'])}, {sql_str(l['lead'])}, "
        f"{sql_str(l['desc'])}, {sql_str(l['pains_title'])}, {j(pains)}, "
        f"{sql_str(l['modules_title'])}, {sql_str(l['modules_desc'])}, "
        f"{sql_str(l['highlights_title'])}, {j(highlights)}, "
        f"{sql_str(l['faq_title'])}, {j(l['faqs'])}, "
        f"{sql_str(l['cta_title'])}, {sql_str(l['cta_desc'])});"
    )


def main():
    lines = ["DELETE FROM products WHERE lang = 'fr';", "DELETE FROM landings WHERE lang = 'fr';"]
    lines.extend(price_rows())
    lines.extend(settings_rows())
    for i, m in enumerate(MODULES):
        lines.append(module_row(m, i))
    for i, l in enumerate(LANDINGS):
        lines.append(landing_row(l, i))

    sql_path = ROOT / "scripts" / "_seed_content.sql"
    sql_path.write_text("\n".join(lines), encoding="utf-8")
    execute_file(sql_path, remote=REMOTE)
    print(f"Wrote {sql_path.relative_to(ROOT)} ({'local' if not REMOTE else 'remote'})")

    # Home blob (séparément, volume JSON)
    home_path = ROOT / "scripts" / "_seed_home.sql"
    home_sql = [
        "DELETE FROM home_sections WHERE section_key = 'home' AND lang = 'fr';",
        "INSERT INTO home_sections (section_key, status, payload_json, lang) "
        f"VALUES ('home', 'published', {j(HOME)}, {sql_str(LANG)});",
    ]
    home_path.write_text("\n".join(home_sql), encoding="utf-8")
    execute_file(home_path, remote=REMOTE)
    print(f"Wrote {home_path.relative_to(ROOT)} ({'local' if not REMOTE else 'remote'})")

    c = execute(
        "SELECT (SELECT COUNT(*) FROM products WHERE lang='fr') p, "
        "(SELECT COUNT(*) FROM landings WHERE lang='fr') l, "
        "(SELECT COUNT(*) FROM home_sections WHERE lang='fr') h, "
        "(SELECT COUNT(*) FROM prices WHERE lang='fr') r, "
        "(SELECT COUNT(*) FROM settings WHERE lang='fr') s",
        remote=REMOTE,
    )[0]
    print(f"OK: {c['p']} produits, {c['l']} landings, {c['h']} home, {c['r']} prix, {c['s']} settings")


if __name__ == "__main__":
    main()
