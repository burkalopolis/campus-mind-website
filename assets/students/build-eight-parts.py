#!/usr/bin/env python3
"""Regenerate the PDF from eight-parts.html (needs Playwright with Chromium).
Usage: python3 assets/students/build-eight-parts.py"""
from pathlib import Path
from playwright.sync_api import sync_playwright
D = Path(__file__).resolve().parent
with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_page()
    g.goto((D / "eight-parts.html").as_uri()); g.evaluate("document.fonts.ready")
    g.pdf(path=str(D / "campus-mind-eight-parts.pdf"), prefer_css_page_size=True, print_background=True, tagged=True)
    b.close()
print("Wrote campus-mind-eight-parts.pdf")
