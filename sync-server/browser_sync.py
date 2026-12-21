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
    expect(old.get_by_role("button",name="Chạy trên máy này")).to_be_disabled()
    old.get_by_role("textbox",name="practice.go").fill("draft V6")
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
    expect(page.get_by_role("textbox",name="practice.go")).to_have_text("draft V6")
    editor=page.get_by_role("textbox",name="practice.go")
    editor.fill("package main\nfunc main() { println(42) }")
    expect(editor.locator(".cm-line span").first).to_be_visible()
    button=page.get_by_role("button",name="Chạy trên máy này")
    button.click()
    expect(page.get_by_role("heading",name="Chạy thành công")).to_be_visible(timeout=65000)
    expect(page.locator(".practice-editor pre")).to_have_text("42")
    editor.fill("package main\nfunc main() { missing() }")
    button.click()
    expect(page.locator(".practice-editor pre")).to_contain_text("practice.go:2")
    editor.fill("package main\nfunc main() {\n ret")
    editor.press("Control+End")
    page.get_by_role("button",name="Gợi ý code").click()
    expect(page.get_by_role("option",name="return",exact=True)).to_be_visible()
    editor.press("Escape")
    page.get_by_role("textbox",name="practice.go").fill("bản mới")
    page.locator("nav button").last.click()
    page.get_by_text("Tôi đã học · Lên lịch ôn").click()
    expect(page.locator(".reviewplan")).to_contain_text("Ôn lần 1")
    page.get_by_text("Đồng bộ ngay").click()
    expect(page.locator(".syncbar")).to_contain_text("Đã đồng bộ",timeout=30000)
    listing=browser.new_context().new_page()
    for route, target in [("course","k1-5"),("book","chapter-k1-5")]:
        listing.goto(URL+"#"+route)
        expect(listing.locator(f'.course-row[href="#{target}"] [aria-label="Đã học"]')).to_have_count(1)
        expect(listing.locator('.course-row [aria-label="Đã học"]')).to_have_count(1)
    listing.context.close()
    fresh=browser.new_context().new_page()
    fresh.goto(URL)
    expect(fresh.locator(".resume a")).to_have_attribute("href","#k1-5")
    fresh.locator(".resume a").click()
    expect(fresh.locator(".reviewplan")).to_contain_text("Ôn lần 1")
    for tab in [fresh,page]:
        tab.locator("nav button").nth(2).click()
        expect(tab.get_by_role("textbox",name="practice.go")).to_have_text("bản mới")
    fresh.get_by_role("textbox",name="practice.go").fill("máy B")
    fresh.get_by_text("Đồng bộ ngay").click()
    expect(fresh.locator(".syncbar")).to_contain_text("Đã đồng bộ",timeout=30000)
    page.get_by_role("textbox",name="practice.go").fill("máy A")
    page.get_by_text("Đồng bộ ngay").click()
    expect(page.locator(".conflict")).to_contain_text("máy B")
    expect(page.locator(".conflict")).to_contain_text("máy A")
    page.get_by_text("Giữ bản 2").click()
    expect(page.locator(".conflict")).to_have_count(0)
    expect(page.get_by_role("textbox",name="practice.go")).to_have_text("máy A")
    page.route("**/api/edit",lambda r:r.abort())
    page.get_by_role("textbox",name="practice.go").fill("offline draft")
    page.get_by_text("Đồng bộ ngay").click()
    expect(page.locator(".syncbar")).to_contain_text("Chưa kết nối")
    page.unroute("**/api/edit")
    page.reload()
    expect(page.get_by_role("textbox",name="practice.go")).to_have_text("offline draft")
    for width in [320,390,1366]:
        page.set_viewport_size({"width":width,"height":760})
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    old.goto(OFFLINE+"#k1-5")
    expect(old.get_by_role("textbox",name="practice.go")).to_have_text("draft V6")
    page.get_by_role("textbox",name="practice.go").fill("last edit before close")
    page.wait_for_timeout(100)
    page.close()
    fresh.wait_for_timeout(1400)
    fresh.reload()
    expect(fresh.get_by_role("textbox",name="practice.go")).to_have_text("last edit before close")
    fresh.get_by_role("textbox",name="practice.go").fill("saved after debounce")
    expect(fresh.locator(".syncbar")).to_contain_text("Đã lưu trên máy",timeout=36000)
    check=browser.new_context().new_page()
    check.goto(URL+"#k1-5")
    expect(check.get_by_role("textbox",name="practice.go")).to_have_text("saved after debounce")
    assert not errors,errors
    print("V5/V6 migration, original data, resume, review, conflict resolution and offline retry passed")

def check_local_labs(browser):
    page=browser.new_context().new_page()
    page.goto(URL+"#project-hello-1.0")
    page.locator(".rail nav button").nth(2).click()
    editor=page.get_by_role("textbox",name="main.go",exact=True)
    editor.fill('package main\nimport ("os"; "io"; "fmt")\nfunc main(){ b,_:=io.ReadAll(os.Stdin); fmt.Print(prefix(),os.Args[1],string(b)) }')
    page.get_by_text("Quản lý file",exact=True).click()
    page.get_by_label("Tên file").fill("helper.go")
    page.get_by_role("button",name="Thêm file").click()
    page.get_by_role("textbox",name="helper.go").fill('package main\nfunc prefix() string {return "Go "}')
    page.get_by_text("Đầu vào và đối số CLI").click()
    page.get_by_label("stdin ·").fill(" Linh")
    page.get_by_label("Đối số ·").fill("chào")
    page.get_by_role("button",name="Chạy trên máy này").click()
    expect(page.locator(".practice-editor pre")).to_have_text("Go chào Linh",timeout=65000)
    page.goto(URL+"#k1-5")
    page.locator("nav button").nth(1).click()
    page.get_by_role("button",name="Chạy test",exact=True).click()
    expect(page.locator(".practice-editor pre")).to_contain_text("PASS",timeout=80000)
    page.goto(URL+"#make")
    page.locator("nav button").nth(2).click()
    page.get_by_role("button",name="make build",exact=True).click()
    expect(page.locator(".practice-editor pre")).to_contain_text("go build .",timeout=30000)
    page.locator("nav button").nth(3).click()
    makefile=page.get_by_role("textbox",name="Makefile")
    makefile.fill('build:\n\tgo build .\nclean:\n\tgo clean .\n')
    page.get_by_role("button",name="Build → clean → build").click()
    expect(page.locator(".practice-editor pre")).to_contain_text("make clean",timeout=65000)
    expect(page.get_by_role("heading", name="Chạy thành công")).to_be_visible()
    page.context.close()
    print("Local CLI with multiple files, stdin, arguments, extension tests and Make passed")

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
                check_local_labs(browser)
            finally:
                browser.close()
    finally:
        if proc.poll() is None:
            try:
                urlopen(URL+"end-test",timeout=2).close()
            except OSError:
                pass
            assert proc.wait(timeout=10)==0
