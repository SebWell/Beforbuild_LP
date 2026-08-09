#!/usr/bin/env python3
"""Wrangler D1 execute helper."""
from __future__ import annotations

import json
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DB = "beforbuild-content"


def _parse_wrangler_json(stdout: str):
    start = stdout.find("[")
    if start == -1:
        start = stdout.find("{")
    if start == -1:
        raise RuntimeError(f"No JSON in wrangler output:\n{stdout}")
    return json.loads(stdout[start:])


def execute(sql: str, *, remote: bool = True) -> list[dict]:
    cmd = [
        "bash",
        str(ROOT / "scripts/with-env.sh"),
        "npx",
        "wrangler",
        "d1",
        "execute",
        DB,
        "--command",
        sql,
        "--json",
    ]
    if remote:
        cmd.append("--remote")
    result = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True, check=True)
    payload = _parse_wrangler_json(result.stdout)
    if not payload or not payload[0].get("success"):
        raise RuntimeError(f"D1 error: {result.stdout}\n{result.stderr}")
    return payload[0].get("results") or []


def execute_file(path: Path, *, remote: bool = True) -> None:
    cmd = [
        "bash",
        str(ROOT / "scripts/with-env.sh"),
        "npx",
        "wrangler",
        "d1",
        "execute",
        DB,
        "--file",
        str(path),
    ]
    if remote:
        cmd.append("--remote")
    subprocess.run(cmd, cwd=ROOT, check=True)


def sql_str(value: str | None) -> str:
    if value is None:
        return "NULL"
    return "'" + value.replace("'", "''") + "'"


def sql_json(obj) -> str:
    return sql_str(json.dumps(obj, ensure_ascii=False))
