#!/usr/bin/env python3
"""
Generate a professional 4-page A4 brochure PDF for Matrix Engineers Ltd.
using ReportLab.
"""

import os
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm, cm, inch
from reportlab.lib.colors import Color, HexColor, white, black
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_JUSTIFY, TA_RIGHT
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle,
    Image, Frame, PageTemplate, BaseDocTemplate, FrameBreak,
    NextPageTemplate, PageBreak, KeepTogether
)
from reportlab.pdfgen import canvas
from reportlab.graphics.shapes import Drawing, Rect, Line, Circle, String
from reportlab.graphics import renderPDF
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

# ── Constants ──────────────────────────────────────────────────────
PAGE_W, PAGE_H = A4  # 595.28 x 841.89 points
OUTPUT = "/home/z/my-project/public/matrix-engineers-brochure.pdf"
IMG_DIR = "/home/z/my-project/public"

# Colors
CYAN        = HexColor("#00D4FF")
DARK_BG     = HexColor("#0B1A2E")
DARK_BG2    = HexColor("#0F2440")
DARK_CARD   = HexColor("#132D4F")
ACCENT_DARK = HexColor("#0077AA")
LIGHT_GRAY  = HexColor("#E8ECF0")
MID_GRAY    = HexColor("#6B7B8D")
TEXT_DARK    = HexColor("#1A1A2E")
TEXT_BODY    = HexColor("#2C3E50")
WHITE        = HexColor("#FFFFFF")
ORANGE_ACC   = HexColor("#FF8C42")
GREEN_ACC    = HexColor("#2ECC71")

MARGIN = 40


# ── Helper: draw a rounded rect on canvas ──────────────────────────
def rounded_rect(c, x, y, w, h, r, fill_color=None, stroke_color=None, stroke_width=0):
    """Draw a rounded rectangle on the canvas."""
    c.saveState()
    if fill_color:
        c.setFillColor(fill_color)
    if stroke_color:
        c.setStrokeColor(stroke_color)
        c.setLineWidth(stroke_width)
    p = c.beginPath()
    p.roundRect(x, y, w, h, r)
    if fill_color and stroke_color:
        c.drawPath(p, fill=1, stroke=1)
    elif fill_color:
        c.drawPath(p, fill=1, stroke=0)
    elif stroke_color:
        c.drawPath(p, fill=0, stroke=1)
    c.restoreState()


def draw_hexagon(c, cx, cy, size, fill_color=None, stroke_color=None):
    """Draw a hexagon centered at (cx, cy)."""
    import math
    c.saveState()
    if fill_color:
        c.setFillColor(fill_color)
    if stroke_color:
        c.setStrokeColor(stroke_color)
        c.setLineWidth(0.5)
    p = c.beginPath()
    for i in range(6):
        angle = math.radians(60 * i - 30)
        px = cx + size * math.cos(angle)
        py = cy + size * math.sin(angle)
        if i == 0:
            p.moveTo(px, py)
        else:
            p.lineTo(px, py)
    p.close()
    if fill_color and stroke_color:
        c.drawPath(p, fill=1, stroke=1)
    elif fill_color:
        c.drawPath(p, fill=1, stroke=0)
    else:
        c.drawPath(p, fill=0, stroke=1)
    c.restoreState()


def safe_image(path, x, y, w, h):
    """Return an Image flowable if the file exists, else None."""
    if os.path.isfile(path):
        try:
            return Image(path, width=w, height=h)
        except Exception:
            return None
    return None


# ══════════════════════════════════════════════════════════════════
# PAGE 1 — COVER
# ══════════════════════════════════════════════════════════════════
def draw_cover(c, doc):
    w, h = PAGE_W, PAGE_H

    # ── Dark background ──
    c.setFillColor(DARK_BG)
    c.rect(0, 0, w, h, fill=1, stroke=0)

    # ── Decorative gradient-like overlay at top ──
    for i in range(80):
        alpha = 0.12 * (1 - i / 80)
        c.setFillColor(Color(0, 0.83, 1, alpha))
        c.rect(0, h - i * 4, w, 4, fill=1, stroke=0)

    # ── Decorative hexagons (scattered) ──
    hex_positions = [(80, 700), (500, 650), (50, 400), (520, 350),
                     (150, 180), (450, 120), (300, 50)]
    for hx, hy in hex_positions:
        draw_hexagon(c, hx, hy, 18, fill_color=Color(0, 0.83, 1, 0.08),
                     stroke_color=Color(0, 0.83, 1, 0.15))

    # ── Thin cyan lines ──
    c.setStrokeColor(Color(0, 0.83, 1, 0.3))
    c.setLineWidth(0.5)
    c.line(40, h - 340, w - 40, h - 340)
    c.line(40, h - 680, w - 40, h - 680)

    # ── Logo: "MEL" in cyan box ──
    logo_x, logo_y = (w - 90) / 2, h - 120
    rounded_rect(c, logo_x, logo_y, 90, 50, 8, fill_color=CYAN)
    c.setFillColor(DARK_BG)
    c.setFont("Helvetica-Bold", 22)
    c.drawCentredString(logo_x + 45, logo_y + 17, "MEL")

    # ── Company name ──
    c.setFillColor(WHITE)
    c.setFont("Helvetica-Bold", 32)
    c.drawCentredString(w / 2, h - 220, "Matrix Engineers Ltd.")

    # ── Tagline ──
    c.setFillColor(CYAN)
    c.setFont("Helvetica-Oblique", 16)
    c.drawCentredString(w / 2, h - 260, '"Pursuing for Ethical Business"')

    # ── Decorative line under tagline ──
    line_w = 120
    c.setStrokeColor(CYAN)
    c.setLineWidth(2)
    c.line((w - line_w) / 2, h - 280, (w + line_w) / 2, h - 280)

    # ── Hero background image (if exists, semi-transparent) ──
    hero_path = os.path.join(IMG_DIR, "hero-bg.png")
    if os.path.isfile(hero_path):
        try:
            c.saveState()
            c.setFillAlpha(0.08)
            c.drawImage(hero_path, 0, h - 660, width=w, height=300,
                        preserveAspectRatio=True, mask='auto')
            c.restoreState()
        except Exception:
            pass

    # ── Focus areas (4 pillars) ──
    pillars = [
        ("Fire Safety", "🔥"),
        ("Electrical Safety", "⚡"),
        ("Structural Safety", "🏗"),
        ("Renewable Energy", "☀"),
    ]
    pillar_y = h - 380
    pillar_w = (w - 80 - 30) / 4
    for i, (label, icon) in enumerate(pillars):
        px = 40 + i * (pillar_w + 10)
        rounded_rect(c, px, pillar_y - 10, pillar_w, 55, 6,
                     fill_color=Color(0, 0.83, 1, 0.12),
                     stroke_color=Color(0, 0.83, 1, 0.35), stroke_width=1)
        c.setFillColor(CYAN)
        c.setFont("Helvetica-Bold", 10)
        c.drawCentredString(px + pillar_w / 2, pillar_y + 22, label)

    # ── Key stats section ──
    stats = [
        ("8+", "Years\nExperience"),
        ("500+", "Factories\nServed"),
        ("6", "Countries\nCovered"),
        ("8", "Service\nCategories"),
    ]
    stat_y = h - 530
    stat_w = (w - 80 - 30) / 4
    for i, (num, desc) in enumerate(stats):
        sx = 40 + i * (stat_w + 10)
        rounded_rect(c, sx, stat_y - 30, stat_w, 90, 8,
                     fill_color=DARK_CARD,
                     stroke_color=Color(0, 0.83, 1, 0.2), stroke_width=1)
        c.setFillColor(CYAN)
        c.setFont("Helvetica-Bold", 28)
        c.drawCentredString(sx + stat_w / 2, stat_y + 30, num)
        c.setFillColor(Color(0.9, 0.9, 0.9, 1))
        c.setFont("Helvetica", 9)
        lines = desc.split('\n')
        for j, line in enumerate(lines):
            c.drawCentredString(sx + stat_w / 2, stat_y + 5 - j * 12, line)

    # ── Bottom: company description excerpt ──
    c.setFillColor(Color(0.85, 0.85, 0.85, 1))
    c.setFont("Helvetica", 10)
    desc_text = (
        "A Bangladeshi-based company focused on safety culture, serving export-oriented "
        "apparel manufacturing factories, commercial facilities, industrial premises, "
        "residential units, hospitals and more."
    )
    text_obj = c.beginText(50, h - 620)
    text_obj.setFont("Helvetica", 10)
    text_obj.setFillColor(Color(0.8, 0.8, 0.8, 1))
    # Simple word-wrap
    words = desc_text.split()
    line = ""
    for word in words:
        test = line + " " + word if line else word
        if c.stringWidth(test, "Helvetica", 10) < w - 100:
            line = test
        else:
            text_obj.textLine(line)
            line = word
    if line:
        text_obj.textLine(line)
    c.drawText(text_obj)

    # ── Footer bar ──
    c.setFillColor(Color(0, 0.83, 1, 0.15))
    c.rect(0, 0, w, 40, fill=1, stroke=0)
    c.setFillColor(Color(0.7, 0.7, 0.7, 1))
    c.setFont("Helvetica", 8)
    c.drawCentredString(w / 2, 16, "www.matrixgroup.com.bd  |  matrix@matrixgroup.com.bd  |  +880 1711-487 756")

    # ── Page number ──
    c.setFillColor(Color(0.5, 0.5, 0.5, 1))
    c.setFont("Helvetica", 8)
    c.drawRightString(w - 30, 16, "Page 1 of 4")


# ══════════════════════════════════════════════════════════════════
# PAGE 2 — ABOUT US + CORE VALUES
# ══════════════════════════════════════════════════════════════════
def draw_about_page(c, doc):
    w, h = PAGE_W, PAGE_H

    # ── White background ──
    c.setFillColor(WHITE)
    c.rect(0, 0, w, h, fill=1, stroke=0)

    # ── Top dark header bar ──
    c.setFillColor(DARK_BG)
    c.rect(0, h - 100, w, 100, fill=1, stroke=0)

    # Cyan accent line at bottom of header
    c.setFillColor(CYAN)
    c.rect(0, h - 104, w, 4, fill=1, stroke=0)

    # ── Header text ──
    c.setFillColor(CYAN)
    c.setFont("Helvetica-Bold", 12)
    c.drawString(40, h - 45, "ABOUT US")
    c.setFillColor(WHITE)
    c.setFont("Helvetica-Bold", 24)
    c.drawString(40, h - 80, "Who We Are")

    # ── About Us text ──
    about_text = (
        "Matrix Engineers Ltd. is a Bangladeshi-based company focused on safety culture and "
        "serving in all premises including export-oriented apparel manufacturing factories, "
        "commercial facilities, industrial premises, residential units, hospitals etc. We have "
        "a good technical team who have been engaged in safety culture from the very beginning "
        "of the commercial safety practices in Bangladesh and Pakistan. Moreover, we have good "
        "working experience in the industry inspection in India, Myanmar, Pakistan, UAE & Malaysia."
    )

    about_y = h - 145
    c.setFillColor(TEXT_BODY)
    c.setFont("Helvetica", 11)
    text_obj = c.beginText(40, about_y)
    text_obj.setFont("Helvetica", 11)
    text_obj.setFillColor(TEXT_BODY)
    text_obj.setLeading(16)
    words = about_text.split()
    line = ""
    max_w = w - 80
    for word in words:
        test = line + " " + word if line else word
        if c.stringWidth(test, "Helvetica", 11) < max_w:
            line = test
        else:
            text_obj.textLine(line)
            line = word
    if line:
        text_obj.textLine(line)
    c.drawText(text_obj)

    # ── Management section ──
    mgmt_y = about_y - 90
    rounded_rect(c, 40, mgmt_y - 10, w - 80, 85, 8,
                 fill_color=Color(0, 0.83, 1, 0.06),
                 stroke_color=Color(0, 0.83, 1, 0.25), stroke_width=1)

    # Small cyan left bar
    c.setFillColor(CYAN)
    c.rect(40, mgmt_y - 10, 5, 85, fill=1, stroke=0)

    c.setFillColor(CYAN)
    c.setFont("Helvetica-Bold", 10)
    c.drawString(58, mgmt_y + 55, "LEADERSHIP")
    c.setFillColor(TEXT_DARK)
    c.setFont("Helvetica-Bold", 13)
    c.drawString(58, mgmt_y + 33, "Engr. Md. Mozammel Huque")
    c.setFillColor(MID_GRAY)
    c.setFont("Helvetica", 10)
    c.drawString(58, mgmt_y + 16, "Managing Director")
    c.setFont("Helvetica", 9)
    c.drawString(58, mgmt_y, "Graduated from a reputed public university with extensive experience in electrical & safety engineering.")

    # ── Core Values section ──
    cv_y = mgmt_y - 60
    c.setFillColor(DARK_BG)
    c.setFont("Helvetica-Bold", 12)
    c.drawString(40, cv_y, "OUR CORE VALUES")
    c.setFillColor(CYAN)
    c.rect(40, cv_y - 5, 50, 2, fill=1, stroke=0)

    core_values = [
        ("Safety First",
         "Safety is the most important part in any kind of industry and facility irrespective of working types.",
         CYAN),
        ("Ethical Business",
         "We focus on the practice of safety in workstations and in the whole facility, pursuing ethical business.",
         ORANGE_ACC),
        ("Innovation",
         "Focusing exclusively on high quality and cost-effective products and implementation of superior services.",
         GREEN_ACC),
        ("Expert Team",
         "Young qualified professionals from renowned universities with vast experience in safety technology.",
         HexColor("#9B59B6")),
    ]

    card_y = cv_y - 40
    card_h = 120
    card_w = (w - 80 - 20) / 2
    for i, (title, desc, color) in enumerate(core_values):
        col = i % 2
        row = i // 2
        cx = 40 + col * (card_w + 20)
        cy = card_y - row * (card_h + 15)

        # Card background
        rounded_rect(c, cx, cy, card_w, card_h, 8,
                     fill_color=Color(0.96, 0.97, 0.98, 1),
                     stroke_color=Color(0, 0.83, 1, 0.15), stroke_width=1)

        # Color top bar
        c.setFillColor(color)
        c.rect(cx + 1, cy + card_h - 6, card_w - 2, 5, fill=1, stroke=0)

        # Number badge
        c.setFillColor(color)
        c.setFont("Helvetica-Bold", 20)
        c.drawString(cx + 15, cy + card_h - 40, f"0{i+1}")

        # Title
        c.setFillColor(TEXT_DARK)
        c.setFont("Helvetica-Bold", 12)
        c.drawString(cx + 15, cy + card_h - 60, title)

        # Description (word wrapped)
        c.setFillColor(MID_GRAY)
        c.setFont("Helvetica", 9)
        desc_words = desc.split()
        dline = ""
        dline_y = cy + card_h - 78
        for dword in desc_words:
            test = dline + " " + dword if dline else dword
            if c.stringWidth(test, "Helvetica", 9) < card_w - 30:
                dline = test
            else:
                c.drawString(cx + 15, dline_y, dline)
                dline_y -= 12
                dline = dword
        if dline:
            c.drawString(cx + 15, dline_y, dline)

    # ── International Experience section ──
    intl_y = card_y - 2 * (card_h + 15) - 50
    c.setFillColor(DARK_BG)
    c.setFont("Helvetica-Bold", 12)
    c.drawString(40, intl_y, "INTERNATIONAL PRESENCE")
    c.setFillColor(CYAN)
    c.rect(40, intl_y - 5, 60, 2, fill=1, stroke=0)

    countries = ["Bangladesh", "India", "Myanmar", "Pakistan", "UAE", "Malaysia"]
    country_y = intl_y - 30
    country_w = (w - 80 - 50) / 6
    for i, country in enumerate(countries):
        cx = 40 + i * (country_w + 10)
        rounded_rect(c, cx, country_y, country_w, 45, 6,
                     fill_color=DARK_BG,
                     stroke_color=Color(0, 0.83, 1, 0.3), stroke_width=1)
        c.setFillColor(CYAN)
        c.setFont("Helvetica-Bold", 9)
        c.drawCentredString(cx + country_w / 2, country_y + 16, country)

    # ── Footer ──
    c.setFillColor(Color(0, 0.83, 1, 0.15))
    c.rect(0, 0, w, 30, fill=1, stroke=0)
    c.setFillColor(Color(0.5, 0.5, 0.5, 1))
    c.setFont("Helvetica", 8)
    c.drawCentredString(w / 2, 10, "Matrix Engineers Ltd.  |  Pursuing for Ethical Business")
    c.drawRightString(w - 30, 10, "Page 2 of 4")


# ══════════════════════════════════════════════════════════════════
# PAGE 3 — SERVICES
# ══════════════════════════════════════════════════════════════════
def draw_services_page(c, doc):
    w, h = PAGE_W, PAGE_H

    # ── Dark background ──
    c.setFillColor(DARK_BG)
    c.rect(0, 0, w, h, fill=1, stroke=0)

    # ── Top header area ──
    c.setFillColor(DARK_BG2)
    c.rect(0, h - 80, w, 80, fill=1, stroke=0)
    c.setFillColor(CYAN)
    c.rect(0, h - 83, w, 3, fill=1, stroke=0)

    c.setFillColor(CYAN)
    c.setFont("Helvetica-Bold", 10)
    c.drawString(40, h - 35, "OUR SERVICES")
    c.setFillColor(WHITE)
    c.setFont("Helvetica-Bold", 22)
    c.drawString(40, h - 65, "What We Offer")

    # ── Services data ──
    services = [
        ("Electrical Safety Solution", "LPS, Earthing/Grounding, Substation Equipment, SLD, Electrical Layout, Annual Maintenance", "⚡", ACCENT_DARK),
        ("Fire Safety Solution", "Fire Pump Maintenance, NFPA 25, Fire Detection & Alarm, Sprinkler Systems, Extinguisher Service, Evacuation Plan", "🔥", HexColor("#E74C3C")),
        ("Building Safety Solution", "Structural Assessment, Load Analysis, Building Code Compliance, Seismic Evaluation, Foundation Inspection, Retrofit", "🏗", HexColor("#2ECC71")),
        ("Sub-Station Safety Audit", "HT/LT Panel, Transformer Inspection, PFI & Metering, Switchgear, Busbar Trunking (BBT), Safety Devices", "🔌", ORANGE_ACC),
        ("Safety Training", "Electrical Safety Training, Fire Drills, Emergency Response, PPE Usage, Lock-Out Tag-Out, Compliance Awareness", "🎓", HexColor("#9B59B6")),
        ("Electro-Mechanical Design", "Design & Drawing, Project Consultancy, Estimation & Planning, SLD & ELD Solutions, CAD Drafting, Documentation", "📐", CYAN),
        ("Renewable Energy & Mgmt", "Solar Power Systems, Energy Audit, Waste Energy Recovery, Energy Management, Green Solutions, Cost Optimization", "☀", HexColor("#F39C12")),
        ("Turnkey Project Install", "Supply & Installation, Testing & Commissioning, Project Mgmt, Maintenance Contracts, 24/7 Support, QA", "🔧", HexColor("#1ABC9C")),
    ]

    # ── Draw service cards in 2-column grid ──
    card_w = (w - 80 - 15) / 2
    card_h = 80
    start_y = h - 105

    for i, (title, desc, icon, color) in enumerate(services):
        col = i % 2
        row = i // 2
        cx = 40 + col * (card_w + 15)
        cy = start_y - row * (card_h + 10) - card_h

        # Card background
        rounded_rect(c, cx, cy, card_w, card_h, 6,
                     fill_color=DARK_CARD,
                     stroke_color=Color(0, 0.83, 1, 0.15), stroke_width=0.5)

        # Left color accent bar
        c.setFillColor(color)
        c.rect(cx, cy + 5, 4, card_h - 10, fill=1, stroke=0)

        # Title
        c.setFillColor(WHITE)
        c.setFont("Helvetica-Bold", 10)
        c.drawString(cx + 14, cy + card_h - 22, title)

        # Service number
        c.setFillColor(color)
        c.setFont("Helvetica-Bold", 16)
        c.drawRightString(cx + card_w - 12, cy + card_h - 25, f"0{i+1}")

        # Thin separator line
        c.setStrokeColor(Color(0, 0.83, 1, 0.15))
        c.setLineWidth(0.5)
        c.line(cx + 14, cy + card_h - 30, cx + card_w - 12, cy + card_h - 30)

        # Description (word wrapped)
        c.setFillColor(Color(0.7, 0.75, 0.8, 1))
        c.setFont("Helvetica", 8)
        desc_words = desc.split(', ')
        dline = ""
        dline_y = cy + card_h - 45
        for item in desc_words:
            test = dline + ", " + item if dline else item
            if c.stringWidth(test, "Helvetica", 8) < card_w - 28:
                dline = test
            else:
                c.drawString(cx + 14, dline_y, dline)
                dline_y -= 11
                dline = item
        if dline:
            c.drawString(cx + 14, dline_y, dline)

    # ── Standards section at bottom ──
    std_y = start_y - 4 * (card_h + 10) - card_h - 30
    c.setFillColor(CYAN)
    c.setFont("Helvetica-Bold", 10)
    c.drawString(40, std_y, "COMPLIANCE STANDARDS")
    c.setFillColor(Color(0, 0.83, 1, 0.3))
    c.rect(40, std_y - 4, 90, 2, fill=1, stroke=0)

    standards = ["NFPA", "BNBC", "IEC", "IEEE", "ISO 9001", "Accord/Alliance", "BGMEA"]
    std_x = 40
    std_y2 = std_y - 22
    for std in standards:
        std_width = c.stringWidth(std, "Helvetica-Bold", 8) + 16
        rounded_rect(c, std_x, std_y2, std_width, 22, 4,
                     fill_color=Color(0, 0.83, 1, 0.12),
                     stroke_color=Color(0, 0.83, 1, 0.3), stroke_width=0.5)
        c.setFillColor(CYAN)
        c.setFont("Helvetica-Bold", 8)
        c.drawString(std_x + 8, std_y2 + 7, std)
        std_x += std_width + 8

    # ── Footer ──
    c.setFillColor(Color(0, 0.83, 1, 0.1))
    c.rect(0, 0, w, 30, fill=1, stroke=0)
    c.setFillColor(Color(0.5, 0.5, 0.5, 1))
    c.setFont("Helvetica", 8)
    c.drawCentredString(w / 2, 10, "Matrix Engineers Ltd.  |  Pursuing for Ethical Business")
    c.drawRightString(w - 30, 10, "Page 3 of 4")


# ══════════════════════════════════════════════════════════════════
# PAGE 4 — CONTACT + INDUSTRIES + STANDARDS
# ══════════════════════════════════════════════════════════════════
def draw_contact_page(c, doc):
    w, h = PAGE_W, PAGE_H

    # ── White background ──
    c.setFillColor(WHITE)
    c.rect(0, 0, w, h, fill=1, stroke=0)

    # ── Top dark header ──
    c.setFillColor(DARK_BG)
    c.rect(0, h - 100, w, 100, fill=1, stroke=0)
    c.setFillColor(CYAN)
    c.rect(0, h - 104, w, 4, fill=1, stroke=0)

    c.setFillColor(CYAN)
    c.setFont("Helvetica-Bold", 12)
    c.drawString(40, h - 45, "GET IN TOUCH")
    c.setFillColor(WHITE)
    c.setFont("Helvetica-Bold", 24)
    c.drawString(40, h - 80, "Contact Us")

    # ── Contact details card ──
    contact_y = h - 150
    rounded_rect(c, 40, contact_y - 10, w - 80, 220, 10,
                 fill_color=Color(0.97, 0.98, 0.99, 1),
                 stroke_color=Color(0, 0.83, 1, 0.2), stroke_width=1)

    # Left cyan bar
    c.setFillColor(CYAN)
    c.rect(40, contact_y - 10, 5, 220, fill=1, stroke=0)

    contact_items = [
        ("Address", "Level-2, House-424, Road-06, Avenue-04,\nDOHS Mirpur, Dhaka-1216, Bangladesh"),
        ("Phone", "+880 1711-487 756\n+880 1766-678 112"),
        ("Email", "matrix@matrixgroup.com.bd"),
        ("Office Hours", "Sat-Thu: 9:00 AM - 6:00 PM\nFriday: Closed"),
    ]

    item_y = contact_y + 185
    for label, value in contact_items:
        c.setFillColor(CYAN)
        c.setFont("Helvetica-Bold", 10)
        c.drawString(62, item_y, label)
        c.setFillColor(TEXT_BODY)
        c.setFont("Helvetica", 10)
        lines = value.split('\n')
        for j, line in enumerate(lines):
            c.drawString(62, item_y - 18 - j * 14, line)
        item_y -= 18 + len(lines) * 14 + 10

    # ── Industries Served ──
    ind_y = contact_y - 70
    c.setFillColor(DARK_BG)
    c.setFont("Helvetica-Bold", 12)
    c.drawString(40, ind_y, "INDUSTRIES WE SERVE")
    c.setFillColor(CYAN)
    c.rect(40, ind_y - 5, 85, 2, fill=1, stroke=0)

    industries = [
        "Apparel Manufacturing",
        "Commercial Facilities",
        "Industrial Premises",
        "Residential Units",
        "Hospitals",
        "Educational Institutions",
    ]

    ind_card_y = ind_y - 35
    ind_w = (w - 80 - 20) / 3
    for i, ind in enumerate(industries):
        col = i % 3
        row = i // 3
        ix = 40 + col * (ind_w + 10)
        iy = ind_card_y - row * 45

        rounded_rect(c, ix, iy, ind_w, 38, 6,
                     fill_color=DARK_BG,
                     stroke_color=Color(0, 0.83, 1, 0.25), stroke_width=0.5)
        c.setFillColor(CYAN)
        c.setFont("Helvetica-Bold", 9)
        c.drawCentredString(ix + ind_w / 2, iy + 13, ind)

    # ── Why Choose Us section ──
    why_y = ind_card_y - 2 * 45 - 40
    c.setFillColor(DARK_BG)
    c.setFont("Helvetica-Bold", 12)
    c.drawString(40, why_y, "WHY CHOOSE US")
    c.setFillColor(CYAN)
    c.rect(40, why_y - 5, 70, 2, fill=1, stroke=0)

    reasons = [
        "8+ years of dedicated safety engineering experience",
        "500+ factories served across multiple industries",
        "International presence in 6 countries",
        "Compliance with NFPA, BNBC, IEC, IEEE & ISO standards",
        "Expert team from renowned universities",
        "24/7 support and maintenance contracts available",
    ]

    reason_y = why_y - 28
    for i, reason in enumerate(reasons):
        # Cyan bullet
        c.setFillColor(CYAN)
        c.circle(52, reason_y + 3, 3, fill=1, stroke=0)
        # Check mark style
        c.setFillColor(WHITE)
        c.setFont("Helvetica-Bold", 5)
        c.drawCentredString(52, reason_y + 1, "✓")
        # Text
        c.setFillColor(TEXT_BODY)
        c.setFont("Helvetica", 10)
        c.drawString(62, reason_y, reason)
        reason_y -= 20

    # ── Bottom CTA banner ──
    cta_y = reason_y - 30
    rounded_rect(c, 40, cta_y, w - 80, 60, 8,
                 fill_color=DARK_BG,
                 stroke_color=CYAN, stroke_width=1.5)

    c.setFillColor(CYAN)
    c.setFont("Helvetica-Bold", 14)
    c.drawCentredString(w / 2, cta_y + 35, "Ready to Make Your Workplace Safer?")
    c.setFillColor(WHITE)
    c.setFont("Helvetica", 11)
    c.drawCentredString(w / 2, cta_y + 14, "Contact Matrix Engineers Ltd. today for a free consultation!")

    # ── Footer ──
    c.setFillColor(DARK_BG)
    c.rect(0, 0, w, 50, fill=1, stroke=0)
    c.setFillColor(CYAN)
    c.rect(0, 50, w, 2, fill=1, stroke=0)

    # Logo in footer
    rounded_rect(c, 40, 10, 36, 22, 4, fill_color=CYAN)
    c.setFillColor(DARK_BG)
    c.setFont("Helvetica-Bold", 10)
    c.drawCentredString(58, 16, "MEL")

    c.setFillColor(WHITE)
    c.setFont("Helvetica-Bold", 9)
    c.drawString(86, 22, "Matrix Engineers Ltd.")
    c.setFillColor(Color(0.7, 0.7, 0.7, 1))
    c.setFont("Helvetica", 8)
    c.drawString(86, 10, "Pursuing for Ethical Business")

    c.drawRightString(w - 40, 22, "Page 4 of 4")
    c.drawRightString(w - 40, 10, "www.matrixgroup.com.bd")


# ══════════════════════════════════════════════════════════════════
# MAIN — Build the PDF
# ══════════════════════════════════════════════════════════════════
def build_pdf():
    c = canvas.Canvas(OUTPUT, pagesize=A4)
    c.setTitle("Matrix Engineers Ltd. — Company Brochure")
    c.setAuthor("Matrix Engineers Ltd.")
    c.setSubject("Company Brochure — Fire Safety, Electrical Safety, Structural Safety, Renewable Energy")

    # Page 1 — Cover
    draw_cover(c, None)
    c.showPage()

    # Page 2 — About Us + Core Values
    draw_about_page(c, None)
    c.showPage()

    # Page 3 — Services
    draw_services_page(c, None)
    c.showPage()

    # Page 4 — Contact
    draw_contact_page(c, None)
    c.showPage()

    c.save()
    print(f"PDF generated successfully: {OUTPUT}")
    print(f"File size: {os.path.getsize(OUTPUT):,} bytes")


if __name__ == "__main__":
    build_pdf()
