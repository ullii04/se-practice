"""Local checks for the TSIS static portfolio. Run: python -m unittest discover -s tests -v"""
from __future__ import annotations

import json
import re
import unittest
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "site"
HTML = SITE / "index.html"
CSS = SITE / "assets" / "css" / "site.css"
JS = SITE / "assets" / "js" / "site.js"
TRIP_JS = SITE / "assets" / "js" / "trip-lens.js"
COPY = SITE / "assets" / "data" / "translations.js"


def read(path: Path) -> str:
    return path.read_text(encoding="utf-8") if path.is_file() else ""


def locale_copy():
    if not COPY.is_file():
        return {}
    source = read(COPY)
    prefix = "window.SITE_COPY = "
    if not source.startswith(prefix) or not source.rstrip().endswith(";"):
        raise AssertionError("translations.js must assign a JSON object to window.SITE_COPY")
    return json.loads(source[len(prefix):].rstrip()[:-1])


def relative_luminance(hex_color: str) -> float:
    rgb = [int(hex_color[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    linear = [channel / 12.92 if channel <= .04045 else ((channel + .055) / 1.055) ** 2.4 for channel in rgb]
    return sum(weight * channel for weight, channel in zip((.2126, .7152, .0722), linear))


def contrast_ratio(first: str, second: str) -> float:
    light, dark = sorted((relative_luminance(first), relative_luminance(second)), reverse=True)
    return (light + .05) / (dark + .05)


class Markup(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.tags = []
        self.ids = set()
        self.anchors = []
        self.images = []
        self.scripts = []
        self.forms = 0
        self.landmarks = set()
        self.copy_keys = set()
        self.aria_keys = set()
        self.locale_buttons = 0
        self.skip_link = False

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        self.tags.append((tag, a))
        if a.get("id"):
            self.ids.add(a["id"])
        if tag == "a":
            self.anchors.append(a)
            if a.get("href") == "#main-content":
                self.skip_link = True
        if tag == "img":
            self.images.append(a)
        if tag == "script":
            self.scripts.append(a)
        if tag == "form":
            self.forms += 1
        if tag in {"header", "main", "nav", "footer"}:
            self.landmarks.add(tag)
        if a.get("data-copy"):
            self.copy_keys.add(a["data-copy"])
        if a.get("data-aria"):
            self.aria_keys.add(a["data-aria"])
        if a.get("data-language"):
            self.locale_buttons += 1


class PortfolioTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.html = read(HTML)
        cls.css = read(CSS)
        cls.js = read(JS)
        cls.trip_js = read(TRIP_JS)
        cls.copy = locale_copy()
        cls.markup = Markup()
        cls.markup.feed(cls.html)

    def test_site_has_documented_entry_and_instructions(self):
        self.assertTrue(HTML.is_file())
        self.assertTrue((SITE / "README.md").is_file())
        self.assertTrue((SITE / "AGENTS.md").is_file())

    def test_document_declares_utf8_and_default_language(self):
        self.assertRegex(self.html, r'<meta\s+charset=["\']utf-8')
        self.assertRegex(self.html, r'<html[^>]+lang=["\']en["\']')

    def test_semantic_landmarks_and_sections_exist(self):
        self.assertTrue({"header", "main", "nav", "footer"}.issubset(self.markup.landmarks))
        self.assertTrue({"main-content", "about", "learning", "creative", "next", "contact"}.issubset(self.markup.ids))

    def test_three_complete_locale_dictionaries_have_matching_keys(self):
        self.assertEqual(set(self.copy), {"kk", "ru", "en"})
        keysets = [set(self.copy[locale]) for locale in ("kk", "ru", "en")]
        self.assertTrue(keysets[0])
        self.assertEqual(keysets[0], keysets[1])
        self.assertEqual(keysets[1], keysets[2])

    def test_locale_values_are_plain_text_for_safe_rendering(self):
        for locale, entries in self.copy.items():
            for key, value in entries.items():
                self.assertNotRegex(value, r"</?[A-Za-z][^>]*>", f"{locale}.{key} should be plain text")

    def test_kazakh_dictionary_contains_required_letters(self):
        joined = " ".join(str(value) for value in self.copy.get("kk", {}).values())
        for char in "әғқңөүұһі":
            self.assertIn(char, joined.lower())

    def test_russian_copy_does_not_assume_unprovided_gender(self):
        joined = " ".join(str(value) for value in self.copy["ru"].values())
        self.assertNotRegex(joined, r"\b(?:создавала|занималась|рада|сама)\b")

    def test_professional_direction_matches_author_statement_in_every_language(self):
        self.assertIn("ақпараттық жүйелер саласында жұмыс істе", self.copy["kk"]["careerDirection"].lower())
        self.assertIn("работать в сфере информационных систем", self.copy["ru"]["careerDirection"].lower())
        self.assertIn("work in Information Systems", self.copy["en"]["careerDirection"])

    def test_small_text_accent_meets_wcag_aa_contrast_on_paper_surfaces(self):
        accent_match = re.search(r"--terracotta-ink:\s*(#[0-9a-fA-F]{6})", self.css)
        self.assertIsNotNone(accent_match, "define a contrast-safe text accent")
        accent = accent_match.group(1)
        for background in ("#f3ecdf", "#fffaf0"):
            self.assertGreaterEqual(contrast_ratio(accent, background), 4.5, f"{accent} on {background}")

    def test_cinematic_text_palette_meets_wcag_aa_on_the_night_canvas(self):
        colors = {}
        for token in ("night", "cream", "cream-muted", "amber"):
            match = re.search(rf"--{re.escape(token)}:\s*(#[0-9a-fA-F]{{6}})", self.css)
            self.assertIsNotNone(match, f"define --{token}")
            colors[token] = match.group(1)
        for foreground in ("cream", "cream-muted", "amber"):
            self.assertGreaterEqual(contrast_ratio(colors[foreground], colors["night"]), 4.5,
                                    f"--{foreground} must have WCAG AA contrast on --night")

    def test_all_rendered_copy_keys_exist_in_each_locale(self):
        self.assertGreater(len(self.markup.copy_keys), 0)
        for key in self.markup.copy_keys:
            for locale in ("kk", "ru", "en"):
                self.assertIn(key, self.copy[locale], f"missing {locale}.{key}")

    def test_accessible_names_are_localized_in_every_locale(self):
        self.assertTrue({"homeAria", "navigationLabel", "languageLabel", "ideaLabel", "contactAria"}.issubset(self.markup.aria_keys))
        for key in self.markup.aria_keys:
            for locale in ("kk", "ru", "en"):
                self.assertIn(key, self.copy[locale], f"missing accessible name {locale}.{key}")

    def test_locale_controls_are_keyboard_native_buttons(self):
        self.assertGreaterEqual(self.markup.locale_buttons, 3)
        for tag, attrs in self.markup.tags:
            if attrs.get("data-language"):
                self.assertEqual(tag, "button")
                self.assertIn("aria-pressed", attrs)

    def test_navigation_links_point_to_existing_sections(self):
        targets = {a.get("href", "")[1:] for a in self.markup.anchors if a.get("href", "").startswith("#")}
        self.assertTrue({"about", "learning", "creative", "next", "contact"}.issubset(targets))
        self.assertTrue(targets.issubset(self.markup.ids | {"main-content", "top"}))

    def test_private_identifiers_and_unapproved_project_claims_are_absent_from_site(self):
        all_site_text = "\n".join(p.read_text(encoding="utf-8") for p in SITE.rglob("*") if p.is_file() and p.suffix.lower() in {".html", ".css", ".js", ".md", ".txt", ".json"})
        self.assertNotRegex(all_site_text, r"\b\d{2}[A-Za-z]\d{6}\b")
        self.assertNotRegex(all_site_text, r"\b\d{3}[- .]?\d{3}[- .]?\d{4}\b")
        copy = " ".join(str(v) for lang in self.copy.values() for v in lang.values()).lower()
        self.assertRegex(copy, r"(future|келешек|будущ|алдағы)")

    def test_no_contact_form_or_remote_submission_endpoint(self):
        self.assertEqual(self.markup.forms, 0)
        self.assertNotRegex(self.html + self.js, r"https?://[^\s\"']+/(submit|contact|api)\b")

    def test_accessibility_skip_link_and_image_alternative_text(self):
        self.assertTrue(self.markup.skip_link)
        self.assertTrue(all("alt" in image for image in self.markup.images))
        self.assertIn(":focus-visible", self.css)

    def test_local_assets_are_used_and_no_remote_runtime_dependencies(self):
        self.assertIn('src="assets/data/translations.js"', self.html)
        self.assertIn('src="assets/js/site.js"', self.html)
        self.assertRegex(self.html, r'href="assets/css/site\.css(?:\?[^\"]*)?"')
        self.assertNotRegex(self.html, r'<script[^>]+src=["\']https?://')
        self.assertNotRegex(self.css, r"@import\s+url\(['\"]?https?://")

    def test_mobile_breakpoint_and_reduced_motion_are_defined(self):
        self.assertRegex(self.css, r"@media\s*\([^)]*(?:max-width|min-width)")
        self.assertRegex(self.css, r"prefers-reduced-motion")

    def test_locale_switch_preserves_hash_and_updates_metadata(self):
        result = self.run_locale_harness()
        self.assertEqual(result["afterKazakh"]["lang"], "kk")
        self.assertEqual(result["afterKazakh"]["hash"], "#learning")
        self.assertEqual(result["afterKazakh"]["active"], "kk")
        self.assertEqual(result["afterKazakh"]["title"], self.copy["kk"]["pageTitle"])
        self.assertEqual(result["afterKazakh"]["description"], self.copy["kk"]["pageDescription"])
        self.assertEqual(result["afterKazakh"]["text"], self.copy["kk"]["heroLead"])
        self.assertEqual(result["afterKazakh"]["navigationLabel"], self.copy["kk"]["navigationLabel"])
        self.assertEqual(result["afterKazakh"]["languageLabel"], self.copy["kk"]["languageLabel"])
        self.assertEqual(result["afterKazakh"]["contactAria"], self.copy["kk"]["contactAria"])

    def test_supported_locale_lookup_has_safe_fallback(self):
        result = self.run_locale_harness()
        self.assertEqual(result["afterUnsupported"]["lang"], "en")
        self.assertEqual(result["afterUnsupported"]["title"], self.copy["en"]["pageTitle"])

    def test_trip_lens_uses_weighted_scores_and_stable_default_ranking(self):
        result = self.run_trip_lens_harness()
        self.assertTrue(result["implemented"], result.get("reason"))
        self.assertEqual([row["id"] for row in result["default"]["results"]], ["slow", "city", "nature"])
        self.assertAlmostEqual(result["default"]["results"][0]["score"], 4.0)

    def test_trip_lens_zero_weights_show_neutral_state(self):
        result = self.run_trip_lens_harness()
        self.assertTrue(result["implemented"], result.get("reason"))
        self.assertEqual(result["zero"]["state"], "neutral")
        self.assertTrue(all(row["rank"] is None for row in result["zero"]["results"]))

    def test_trip_lens_equal_scores_share_a_rank(self):
        result = self.run_trip_lens_harness()
        self.assertTrue(result["implemented"], result.get("reason"))
        self.assertEqual([row["rank"] for row in result["tie"]["results"]], [1, 1])

    def test_trip_lens_keeps_visual_and_screen_reader_card_order_in_sync(self):
        self.assertIn('const displayOrder = result.state === "neutral" ? options.map', self.trip_js)
        self.assertIn("result.results.map((row) => row.id)", self.trip_js)
        self.assertIn("if (card) list.append(card)", self.trip_js)
        self.assertIn('card.style.order = ""', self.trip_js)
        self.assertIn('data-trip-announcement aria-live="polite"', self.html)

    def test_trip_lens_markup_is_labeled_and_discloses_illustrative_data(self):
        controls = [(tag, attrs) for tag, attrs in self.markup.tags if attrs.get("data-trip-weight")]
        self.assertEqual(len(controls), 3)
        self.assertTrue(all(tag == "input" and attrs.get("type") == "range" for tag, attrs in controls))
        self.assertIn("tripIntro", self.copy["en"])
        self.assertIn("fictional", self.copy["en"]["tripIntro"].lower())
        self.assertIn("not machine learning", self.copy["en"]["tripIntro"].lower())

    def test_cinematic_layout_has_trip_lens_section_and_mobile_breakpoint(self):
        self.assertIn('id="trip-lens"', self.html)
        self.assertRegex(self.css, r"--night\s*:")
        self.assertIn("trip-lens", self.css)
        self.assertRegex(self.css, r"@media\s*\([^)]*max-width")

    def test_expanded_story_is_grounded_and_available_in_all_locales(self):
        required_keys = {
            "dataInterest", "learningByDoing", "creativeProcess", "tripIntro",
            "tripScoreExplanation", "tripFactorBudget", "tripFactorTime", "tripFactorDiscovery",
            "tripOptionCity", "tripOptionNature", "tripOptionSlow", "tripNeutralStatus",
            "tripTieStatus", "tripLeaderStatus"
        }
        for locale in ("kk", "ru", "en"):
            self.assertTrue(required_keys.issubset(self.copy[locale]), f"missing copy for {locale}")
        english = " ".join(self.copy["en"][key] for key in required_keys).lower()
        self.assertIn("machine-learning models", self.copy["en"]["dataInterest"].lower())
        self.assertIn("poster and social-media graphics", self.copy["en"]["creativeProcess"].lower())
        self.assertIn("frontend and backend", self.copy["en"]["learningByDoing"].lower())
        self.assertIn("fictional", self.copy["en"]["tripIntro"].lower())
        self.assertIn("not machine learning", self.copy["en"]["tripIntro"].lower())

    def test_personal_profile_includes_study_context_and_hobbies_in_all_locales(self):
        required = {
            "studyContext", "interestEyebrow", "interestTitle", "interestIntro",
            "interestCodingTitle", "interestCodingText", "interestLanguagesTitle",
            "interestLanguagesText", "interestMovementTitle", "interestMovementText",
            "interestCommunityTitle", "interestCommunityText"
        }
        expected_terms = {
            "kk": ("KBTU", "үшінші курста", "бағдарламалауды", "деректерді", "машиналық оқытуды", "тілдерді", "би билегенді", "тауға шығып", "адамдармен араласуды", "іскерлік іс-шараларға"),
            "ru": ("KBTU", "третьем курсе", "программирование", "данными", "машинное обучение", "языки", "танцевать", "ходить в горы", "общаться", "деловых мероприятиях"),
            "en": ("KBTU", "third-year", "programming", "data", "machine-learning", "languages", "dancing", "hiking", "socializing", "business events")
        }
        for locale, terms in expected_terms.items():
            self.assertTrue(required.issubset(self.copy[locale]), f"missing profile copy for {locale}")
            visible = " ".join(self.copy[locale][key] for key in required).casefold()
            for term in terms:
                self.assertIn(term.casefold(), visible, f"{locale} profile is missing {term}")
        self.assertIn('id="interests"', self.html)
        self.assertIn('href="#interests"', self.html)

    def run_locale_harness(self):
        import subprocess

        harness = ROOT / "tests" / "locale_harness.cjs"
        completed = subprocess.run(["node", str(harness)], cwd=ROOT, capture_output=True, text=True, check=True)
        return json.loads(completed.stdout)

    def run_trip_lens_harness(self):
        import subprocess

        harness = ROOT / "tests" / "trip_lens_harness.cjs"
        completed = subprocess.run(["node", str(harness)], cwd=ROOT, capture_output=True, text=True, check=True)
        return json.loads(completed.stdout)

    def test_public_github_contact_link_is_present(self):
        links = [a for a in self.markup.anchors if "github.com/ullii04" in a.get("href", "")]
        self.assertEqual(len(links), 1)
        self.assertTrue(links[0].get("aria-label") or links[0].get("data-copy"))


if __name__ == "__main__":
    unittest.main()
