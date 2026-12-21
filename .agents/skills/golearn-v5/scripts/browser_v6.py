"""Exercise offline V6 in a temporary Chrome profile. Read code from the local editors."""
from pathlib import Path
from tempfile import TemporaryDirectory
import json
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[4]
URI = (ROOT/"v5/dist/index.html").as_uri()
UNITS = {d["id"]:d for p in (ROOT/"phases/knowledge").glob("[0-9]*.json")
         for d in json.loads(p.read_text("utf8"))}


def check(page, folder):
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.set_default_timeout(5000)

    def open_route(r):
        page.goto(URI+"#"+r, wait_until="commit")
        page.wait_for_function("r=>document.querySelector('.v6')?.dataset.route===r",arg=r.removeprefix("project-"))

    def click(label):
        page.get_by_role("button",name=label,exact=True).evaluate("b=>b.click()")

    def artifact(name):
        tab=page.get_by_role("button",name=name,exact=True)
        if tab.count():
            tab.click()
        return page.get_by_role("textbox",name=name,exact=True).evaluate("e=>e.cmTile.root.view.state.doc.toString()")

    for mode, count in [("course",152),("projects",36),("book",132)]:
        open_route(mode)
        links=page.locator(".course-row").evaluate_all("els=>els.map(a=>a.hash.slice(1))")
        assert len(set(links))==count, mode
        if mode=="course":
            routes=links
            page.locator(".study-guide summary").click()
        if mode=="book":
            routes.extend(k for k in links if k.startswith("review-"))
        for w in [320,390,1366]:
            page.set_viewport_size({"width":w,"height":820})
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"),(mode,w)

    for r in routes:
        open_route(r)
        buttons=page.locator(".rail nav button")
        assert buttons.count()==(3 if r.startswith("review-") else 4),r
        if r in UNITS:
            d=UNITS[r]
            assert page.locator("h1").inner_text()==d["title"]
            click("Xem từng bước")
            assert page.locator("figure.diagram li").count()==1
            click("Bước tiếp")
        elif r.startswith("project-"):
            assert page.locator(".vlinks a").count(),r
        for i in range(buttons.count()):
            buttons.nth(i).evaluate("b=>b.click()")
            assert buttons.nth(i).get_attribute("aria-current")=="step"
            if r in UNITS:
                if i==1:
                    assert artifact("probe.go")==d["programs"][0]
                    page.locator("main details summary").filter(has_text="Đối chiếu sau").evaluate("b=>b.click()")
                    assert d["trace"] in page.locator("main").inner_text(),r
                    if "extension" in d:
                        name=r+"_test.go"
                        assert artifact(name).encode("utf8")== (ROOT/"phases/knowledge/labs"/name).read_bytes(), name
                if i==2:
                    page.locator("main details summary").filter(has_text="Khi kết quả").evaluate("b=>b.click()")
                    assert d["debug"] in page.locator("main").inner_text(),r
                    assert artifact("practice.go")==d["programs"][0]
                    test=artifact("practice_test.go")
                    assert "TestPractice" in test
                    (folder/(r+"_test.go")).write_text(test,"utf8")
                if i==3:
                    assert d["caseText"] in page.locator("main").inner_text(),r
                    reveal=page.locator("main details summary").filter(has_text="Đối chiếu lập luận")
                    assert not reveal.count(),r
                    page.get_by_label("Ghi dự đoán và lý do").fill("Dự đoán thử")
                    reveal.evaluate("b=>b.click()")
                    assert d["feedback"] in page.locator("main").inner_text(),r
                    for key,expected in (("wrong","Cần xem lại"),("right","Đúng.")):
                        page.locator(".answer").filter(has_text=d[key]).first.evaluate("b=>b.click()")
                        click("Chắc chắn")
                        click("Kiểm tra")
                        assert expected in page.locator("section [role=status]").inner_text(),r
                        click("Thử lại")
            elif r.startswith("project-") and i==1:
                assert page.locator("main pre").count()
            elif r.startswith("review-") and i==1:
                assert page.locator("main section").count()==3
            for w in [320,390,1366]:
                page.set_viewport_size({"width":w,"height":820})
                if not page.evaluate("document.documentElement.scrollWidth<=innerWidth"):
                    errors.append((r,i,w))
    assert not errors,errors
    print(len(routes),"routes passed at 3 widths, including knowledge quiz retries")


if __name__=="__main__":
    with sync_playwright() as pw, TemporaryDirectory() as tmp:
        browser=pw.chromium.launch(channel="chrome")
        try:
            check(browser.new_page(),Path(tmp))
        finally:
            browser.close()
