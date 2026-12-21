"""Smoke-test the built offline V5 app in an isolated Chrome profile."""
from pathlib import Path
from playwright.sync_api import sync_playwright

GUIDE = Path(__file__).resolve().parents[4] / "v5" / "dist" / "index.html"


def check(page):
    failures = []
    page.on("pageerror", lambda error: failures.append(str(error)))
    page.set_default_timeout(4000)
    page.goto(GUIDE.as_uri() + "#make")
    picker = page.get_by_role("combobox", name="Chọn bài")
    picker.wait_for()
    routes = picker.locator("option").evaluate_all("opts => opts.map(o => o.value)")
    assert len(set(routes)) == len(routes) and {"input", "make"} <= set(routes), routes

    def open_lesson(route):
        page.goto(GUIDE.as_uri() + "#" + route)
        page.wait_for_function(
            "() => document.querySelector('.lessonSelect')?.value === location.hash.slice(1)"
        )
        page.locator("main h1").wait_for()
        page.evaluate("document.fonts.ready.then(() => true)")

    def notes():
        page.get_by_role("button", name="Ghi chú", exact=True).click()
        return page.get_by_role("dialog").locator("textarea")

    for route in routes:
        open_lesson(route)
        field = notes()
        assert field.input_value() == "", f"{route}: inherited notes"
        field.fill("V5-check-" + route)
        page.keyboard.press("Escape")
        for width in (1366, 390, 320):
            page.set_viewport_size({"width": width, "height": 820})
            steps = page.locator("nav button")
            count = steps.count()
            assert count > 0, route
            for i in range(count):
                menu = page.get_by_role("button", name="Mục lục")
                if menu.is_visible():
                    menu.click()
                steps.nth(i).click()
                assert steps.nth(i).evaluate("b => b.classList.contains('active')"), (route, i)
                assert page.locator("main h1").inner_text().strip()
                if page.evaluate("document.documentElement.scrollWidth > innerWidth"):
                    failures.append(f"{route} step {i + 1}: horizontal overflow at {width}px")
        print(f"{route}: {count} steps at 3 widths")
    for route in routes:
        open_lesson(route)
        assert notes().input_value() == "V5-check-" + route, f"{route}: note lost"
        page.keyboard.press("Escape")
    assert not failures, failures
    print("V5 navigation, page width and isolated notes passed.")


if __name__ == "__main__":
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel="chrome", headless=True)
        try:
            check(browser.new_page())
        finally:
            browser.close()
