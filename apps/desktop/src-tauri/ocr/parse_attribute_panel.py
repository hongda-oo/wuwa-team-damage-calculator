#!/usr/bin/env python3
"""
Prototype parser: takes raw Vision OCR output (text + bbox per line, as printed
by vision_ocr.swift) for the 属性详情 (Attribute Details) screen, and produces a
structured JSON record.

This is a throwaway prototype to nail down the parsing logic before porting it
into packages/roster-ocr's normalizeCharacterPanel (TypeScript). Run as:
  swift vision_ocr.swift samples/char_panel_1.png | python3 parse_attribute_panel.py
"""
import json
import re
import sys

LINE_RE = re.compile(
    r'^\[(?P<conf>[\d.]+)\]\s+"(?P<text>.*)"\s+bbox=\(x:(?P<x>[\d.]+)\s+y:(?P<y>[\d.]+)\s+w:(?P<w>[\d.]+)\s+h:(?P<h>[\d.]+)\)$'
)

STAT_LABELS = {
    "生命": "hp",
    "攻击": "atk",
    "防御": "def",
    "共鸣效率": "energyRegen",
    "暴击": "critRate",
    "暴击伤害": "critDmg",
}

# Loaded once we're allowed to vendor game-data; for now just enough to
# recognize a name in this one test screenshot.
KNOWN_CHARACTER_NAMES = {"清宵", "达妮娅", "莫宁"}

KNOWN_ELEMENTS = {"气动", "衍射", "导电", "热熔", "湮灭", "冷凝"}


def parse_lines(raw: str):
    observations = []
    for line in raw.splitlines():
        m = LINE_RE.match(line.strip())
        if not m:
            continue
        observations.append({
            "text": m.group("text"),
            "conf": float(m.group("conf")),
            "x": float(m.group("x")),
            "y": float(m.group("y")),
            "w": float(m.group("w")),
            "h": float(m.group("h")),
        })
    return observations


def row_center_y(obs):
    return obs["y"] + obs["h"] / 2


def build_character_panel(observations):
    result = {"characterName": None, "element": None, "level": None, "finalStats": {}}

    for obs in observations:
        text = obs["text"]
        if text in KNOWN_CHARACTER_NAMES:
            result["characterName"] = text
        elif text in KNOWN_ELEMENTS:
            result["element"] = text
        else:
            lv_match = re.match(r"Lv\s*(\d+)\s*/\s*(\d+)", text)
            if lv_match:
                result["level"] = int(lv_match.group(1))

    # Match each stat label to the number in the same row (closest y-center),
    # since Vision gives each text block as an independent observation with no
    # inherent link between a label and its value.
    label_obs = [o for o in observations if o["text"] in STAT_LABELS]
    value_obs = [o for o in observations if re.match(r"^[\d.]+%?$", o["text"])]

    for label in label_obs:
        key = STAT_LABELS[label["text"]]
        label_y = row_center_y(label)
        best = min(value_obs, key=lambda v: abs(row_center_y(v) - label_y), default=None)
        if best is not None and abs(row_center_y(best) - label_y) < 0.02:
            raw_val = best["text"].rstrip("%")
            result["finalStats"][key] = float(raw_val)

    return result


if __name__ == "__main__":
    raw = sys.stdin.read()
    observations = parse_lines(raw)
    panel = build_character_panel(observations)
    print(json.dumps(panel, ensure_ascii=False, indent=2))
