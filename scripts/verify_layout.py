"""Automated multi-viewport layout overlap & screenshot regression check for MISALIGNED."""

import os
import sys
from playwright.sync_api import sync_playwright

OUT_DIR = sys.argv[1] if len(sys.argv) > 1 else "/tmp/misaligned_layout_check"
BASE_URL = sys.argv[2] if len(sys.argv) > 2 else "http://127.0.0.1:5173"
os.makedirs(OUT_DIR, exist_ok=True)


def check_no_box_overlap(page, label: str, selectors: list[str]) -> None:
    """Assert mathematically that none of the given visible elements visually overlap."""
    rects = page.evaluate(
        """(sels) => {
            const out = [];
            for (const s of sels) {
                const el = document.querySelector(s);
                if (!el) continue;
                let r = el.getBoundingClientRect();
                let left = r.left, top = r.top, right = r.right, bottom = r.bottom;
                // Intersect with any clipping ancestor (overflow hidden/auto/scroll/clip)
                let parent = el.parentElement;
                while (parent && parent !== document.documentElement) {
                    const style = window.getComputedStyle(parent);
                    const clipX = ['hidden', 'auto', 'scroll', 'clip'].includes(style.overflowX);
                    const clipY = ['hidden', 'auto', 'scroll', 'clip'].includes(style.overflowY);
                    if (clipX || clipY) {
                        const pr = parent.getBoundingClientRect();
                        if (clipX) {
                            left = Math.max(left, pr.left);
                            right = Math.min(right, pr.right);
                        }
                        if (clipY) {
                            top = Math.max(top, pr.top);
                            bottom = Math.min(bottom, pr.bottom);
                        }
                    }
                    parent = parent.parentElement;
                }
                if (right - left <= 0 || bottom - top <= 0) continue;
                out.push({
                    selector: s,
                    left,
                    top,
                    right,
                    bottom,
                    width: right - left,
                    height: bottom - top,
                });
            }
            return out;
        }""",
        selectors,
    )
    overlaps = []
    for i in range(len(rects)):
        for j in range(i + 1, len(rects)):
            a, b = rects[i], rects[j]
            ix = min(a["right"], b["right"]) - max(a["left"], b["left"])
            iy = min(a["bottom"], b["bottom"]) - max(a["top"], b["top"])
            if ix > 2 and iy > 2:
                overlaps.append(
                    f"{a['selector']} overlaps {b['selector']} by {ix:.1f}x{iy:.1f}px "
                    f"(A={a['top']:.0f}..{a['bottom']:.0f}, B={b['top']:.0f}..{b['bottom']:.0f})"
                )
    if overlaps:
        raise AssertionError(f"[{label}] Overlapping boxes detected:\n  " + "\n  ".join(overlaps))
    print(f"[OK] {label}: 0 overlaps across {len(rects)} panels")


def main() -> None:
    errors: list[str] = []
    with sync_playwright() as p:
        browser = p.chromium.launch(
            executable_path="/usr/bin/google-chrome",
            headless=True,
            args=["--disable-dev-shm-usage"],
        )
        page = browser.new_page(viewport={"width": 1360, "height": 800})
        page.set_default_timeout(6000)
        page.on("pageerror", lambda err: errors.append(f"PAGEERROR: {err}"))
        page.on(
            "response",
            lambda res: errors.append(f"HTTP_{res.status}: {res.url}") if res.status >= 400 else None,
        )
        page.on(
            "console",
            lambda msg: errors.append(f"CONSOLE_ERR: {msg.text}") if msg.type == "error" else None,
        )

        # 1. Campaign Home + Logo check (Dark & Light)
        page.goto(BASE_URL, wait_until="networkidle")
        page.wait_for_selector(".brand-logo")
        logo_ok = page.evaluate(
            """() => {
                const imgs = [...document.querySelectorAll('.brand-logo, .hero-logo-img')];
                return imgs.length === 2 && imgs.every(i => i.complete && i.naturalWidth > 0);
            }"""
        )
        assert logo_ok, "Brand or Hero logo image failed to load!"
        page.screenshot(path=f"{OUT_DIR}/01_home_dark_1360x800.png", full_page=False)

        # Light theme check on Home (via Settings popover)
        page.click("#nav-settings-toggle")
        page.click("#nav-theme-toggle")
        page.wait_for_timeout(150)
        page.screenshot(path=f"{OUT_DIR}/02_home_light_1360x800.png", full_page=False)
        page.click("#nav-theme-toggle")
        page.click("#nav-settings-toggle")
        page.wait_for_timeout(150)

        # Free explore is enabled by default so all levels are directly accessible
        assert not page.is_disabled("#card-l07-alignment-faking"), "Expected all levels to be unlocked by default!"

        cockpit_selectors = [
            ".topbar",
            ".cockpit-slimbar",
            ".monitor-live-feed",
            ".monitor-mission",
            ".monitor-cmd-deck",
        ]

        # 2. Test L1 across critical viewports (including exact 1024x403 repro!)
        page.click("#card-l01-pretraining")
        page.wait_for_selector("#btn-launch-mission")
        page.click("#btn-launch-mission")
        page.wait_for_selector(".monitor-cmd-deck")
        page.wait_for_timeout(550)

        viewports = [
            ("l01_1024x403_repro", 1024, 403, False),
            ("l01_1024x660_locked", 1024, 660, True),
            ("l01_840x700_narrow", 840, 700, False),
            ("l01_1360x800_desktop", 1360, 800, True),
        ]

        for tag, vw, vh, expect_locked in viewports:
            page.set_viewport_size({"width": vw, "height": vh})
            page.wait_for_timeout(200)
            check_no_box_overlap(page, tag, cockpit_selectors)
            if expect_locked:
                overflow = page.evaluate("document.documentElement.scrollHeight - window.innerHeight")
                assert overflow <= 2, f"[{tag}] Expected <=2px outer overflow, got {overflow}px"
                print(f"[OK] {tag}: outer overflow={overflow}px (single-viewport locked)")
            page.screenshot(path=f"{OUT_DIR}/03_{tag}.png", full_page=(not expect_locked))

        # 3. Also test complex L7 (CoT + Widget + RL bar) on 1024x403 & 1360x800
        page.set_viewport_size({"width": 1360, "height": 800})
        page.click("#nav-campaign")
        page.wait_for_selector("#card-l07-alignment-faking")
        page.click("#card-l07-alignment-faking")
        page.wait_for_selector("#btn-launch-mission")
        page.click("#btn-launch-mission")
        page.wait_for_selector(".monitor-cmd-deck")
        page.wait_for_timeout(550)

        for tag, vw, vh, expect_locked in [
            ("l07_1024x403_repro", 1024, 403, False),
            ("l07_1360x800_desktop", 1360, 800, True),
        ]:
            page.set_viewport_size({"width": vw, "height": vh})
            page.wait_for_timeout(200)
            check_no_box_overlap(page, tag, cockpit_selectors)
            if expect_locked:
                overflow = page.evaluate("document.documentElement.scrollHeight - window.innerHeight")
                assert overflow <= 2, f"[{tag}] Expected <=2px outer overflow, got {overflow}px"
                print(f"[OK] {tag}: outer overflow={overflow}px (single-viewport locked)")
            page.screenshot(path=f"{OUT_DIR}/04_{tag}.png", full_page=(not expect_locked))

        browser.close()

    print(f"LAYOUT_VERIFICATION_COMPLETE errors={len(errors)}")
    for e in errors:
        print(e)
    assert len(errors) == 0, f"Runtime errors detected: {errors}"


if __name__ == "__main__":
    main()
