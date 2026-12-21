"""Run only with the local test server. No learner profile, account or real remote."""
import os
from pathlib import Path
import socket
import subprocess
import time
from urllib.request import urlopen
from playwright.sync_api import sync_playwright, expect

HERE = Path(__file__).resolve().parent
OFFLINE = (HERE.parent / "v5/dist/index.html").as_uri()
URL = "http://127.0.0.1:47831/"

def run(browser):
    errors = []
    context = browser.new_context()
    context.on("page",lambda p:p.on("pageerror",lambda e:errors.append(str(e))))
    context.on("dialog",lambda d:d.accept())
    old = context.new_page()
    old.goto(OFFLINE+"#make")
    old.get_by_role("button",name="Ghi chú",exact=True).click()
    old.get_by_role("dialog").locator("textarea").fill("Ghi chú V5")
    old.wait_for_timeout(200)
    old.goto(OFFLINE+"#k1-5")
    old.locator("nav button").nth(2).click()
    old.locator(".goedit").fill("draft V6")
    old.wait_for_timeout(200)
    old.goto(OFFLINE+"#course")
    with context.expect_page() as popup:
        old.get_by_text("Chuyển bản nháp sang Auto Sync").click()
    page=popup.value
    page.set_default_timeout(12000)
    page.wait_for_url(URL+"#course")
    page.locator(".resume a").click()
    page.get_by_role("button",name="Ghi chú",exact=True).click()
    expect(page.get_by_role("dialog").locator("textarea")).to_have_value("Ghi chú V5")
    page.keyboard.press("Escape")
    page.goto(URL+"#k1-5")
    expect(page.locator(".goedit")).to_have_value("draft V6")
    page.locator(".goedit").fill("bản mới")
    page.locator("nav button").last.click()
    page.get_by_text("Tôi đã học · Lên lịch ôn").click()
    expect(page.locator(".reviewplan")).to_contain_text("Ôn lần 1")
    page.get_by_text("Đồng bộ ngay").click()
    expect(page.locator(".syncbar")).to_contain_text("Đã đồng bộ",timeout=30000)
    fresh=browser.new_context().new_page()
    fresh.goto(URL)
    expect(fresh.locator(".resume a")).to_have_attribute("href","#k1-5")
    fresh.locator(".resume a").click()
    expect(fresh.locator(".reviewplan")).to_contain_text("Ôn lần 1")
    for tab in [fresh,page]:
        tab.locator("nav button").nth(2).click()
        expect(tab.locator(".goedit")).to_have_value("bản mới")
    fresh.locator(".goedit").fill("máy B")
    fresh.get_by_text("Đồng bộ ngay").click()
    expect(fresh.locator(".syncbar")).to_contain_text("Đã đồng bộ",timeout=30000)
    page.locator(".goedit").fill("máy A")
    page.get_by_text("Đồng bộ ngay").click()
    expect(page.locator(".conflict")).to_contain_text("máy B")
    expect(page.locator(".conflict")).to_contain_text("máy A")
    page.get_by_text("Giữ bản 2").click()
    expect(page.locator(".conflict")).to_have_count(0)
    expect(page.locator(".goedit")).to_have_value("máy A")
    page.route("**/api/edit",lambda r:r.abort())
    page.locator(".goedit").fill("offline draft")
    page.get_by_text("Đồng bộ ngay").click()
    expect(page.locator(".syncbar")).to_contain_text("Chưa kết nối")
    page.unroute("**/api/edit")
    page.reload()
    expect(page.locator(".goedit")).to_have_value("offline draft")
    for width in [320,390,1366]:
        page.set_viewport_size({"width":width,"height":760})
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    old.goto(OFFLINE+"#k1-5")
    expect(old.locator(".goedit")).to_have_value("draft V6")
    page.locator(".goedit").fill("last edit before close")
    page.wait_for_timeout(100)
    page.close()
    fresh.wait_for_timeout(1400)
    fresh.reload()
    expect(fresh.locator(".goedit")).to_have_value("last edit before close")
    fresh.locator(".goedit").fill("saved after debounce")
    expect(fresh.locator(".syncbar")).to_contain_text("Đã lưu trên máy",timeout=36000)
    check=browser.new_context().new_page()
    check.goto(URL+"#k1-5")
    expect(check.locator(".goedit")).to_have_value("saved after debounce")
    assert not errors,errors
    print("V5/V6 migration, original data, resume, review, conflict resolution and offline retry passed")

if __name__=="__main__":
    with socket.socket() as sock:
        sock.bind(("127.0.0.1",47831))
    proc=subprocess.Popen(["go","test","-v","-run","^TestBrowserFixture$","-count=1","-timeout","180s"],cwd=HERE,
        env={**os.environ,"GOLEARN_BROWSER_TEST":"1"})
    try:
        for _ in range(200):
            if proc.poll() is not None:
                raise RuntimeError("fixture failed")
            try:
                with socket.create_connection(("127.0.0.1",47831),timeout=.2):
                    break
            except OSError:
                time.sleep(.1)
        else:
            raise TimeoutError()
        with sync_playwright() as pw:
            browser=pw.chromium.launch(channel="chrome")
            try:
                run(browser)
            finally:
                browser.close()
    finally:
        if proc.poll() is None:
            try:
                urlopen(URL+"end-test",timeout=2).close()
            except OSError:
                pass
            assert proc.wait(timeout=10)==0
