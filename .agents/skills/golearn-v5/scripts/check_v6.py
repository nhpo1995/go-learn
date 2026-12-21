"""Audit GoLearn V6 source coverage and run trusted knowledge probes in a fresh directory."""
import argparse
import json
import os
import re
import subprocess
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from tempfile import TemporaryDirectory

ROOT = Path(__file__).resolve().parents[4]
PROJECTS = ROOT / "phases/projects"
KNOWLEDGE = ROOT / "phases/knowledge"


def read(p):
    return p.read_text(encoding="utf8")


def validate():
    versions = set()
    for file in PROJECTS.glob("[0-9]*.md"):
        slug = file.stem[3:]
        for version in re.findall(r"^## V(\d+\.\d+) ", read(file), re.M):
            versions.add(slug + "-" + version)
    assert len(versions) == 36
    chapters = read(PROJECTS / "coverage.md").split("## Ch. ")[1:]
    assert len(chapters) == 16
    reviews = json.loads(read(KNOWLEDGE / "reviews.json"))
    assert [r["chapter"] for r in reviews] == list(range(1,17))
    for r in reviews:
        assert len(r["items"]) == 3 and all(r["items"]) and r["question"] and r["reason"]
    ids, topics, labs = set(), [], []
    explanations = {field:set() for field in ("trace","debug","caseText","feedback")}
    for n, source in enumerate(chapters, 1):
        expected = re.findall(r"^- (.+)", source, re.M)
        assert expected[-2].endswith(" · Exercises") and expected[-1].endswith(" · Wrapping Up")
        actual = []
        for unit in json.loads(read(KNOWLEDGE / f"{n:02}.json")):
            key = unit["id"]
            assert key.startswith(f"k{n}-") and key not in ids, key
            ids.add(key)
            assert bool(unit.get("extension")) == (KNOWLEDGE/"labs"/(key+"_test.go")).exists(), key
            assert unit["before"] in versions and unit["topics"], key
            for field, seen in explanations.items():
                content = unit[field].strip()
                assert content and content not in seen and content != unit["body"], (key, field)
                seen.add(content)
            actual.extend(unit["topics"])
            for field in ("title", "practice", "body", "edge", "question", "right", "wrong", "why"):
                assert unit[field].strip(), (key, field)
            assert len(unit["flow"]) >= 3 and all(unit["flow"]), key
            assert unit["right"] != unit["wrong"], key
            for field in ("programs","expected"):
                assert len(unit[field]) == 2 and len(set(unit[field])) == 2, (key,field)
            for index, src in enumerate(unit["programs"]):
                labs.append((f"{key}-{index}", src, unit["expected"][index]))
        assert actual == expected[:-2], (n, "book topics missing, repeated or moved", set(actual)^set(expected[:-2]))
        topics.extend(actual)
    assert len(ids) == 116
    print(f"{len(ids)} units, {len(topics)} teaching topics, {len(chapters)} chapters, {len(versions)} projects")
    return labs


def book_check():
    import pymupdf
    pdf = next((ROOT / "pdf").glob("*Learning Go*2nd*.pdf"))
    with pymupdf.open(pdf) as doc:
        assert len(doc) == 494
        bookmarks = [f"{page-24} · {' '.join(name.split())}"
                     for level, name, page in doc.get_toc() if level > 1 and 25 <= page <= 462]
    expected = re.findall(r"^- (.+)",read(PROJECTS / "coverage.md"),re.M)
    assert bookmarks == expected, "Check edition, bookmark names and page numbers"
    print(f"{len(expected)} PDF headings including exercises and chapter reviews matched")


def native(labs):
    with TemporaryDirectory() as tmp:
        def run(case):
            name, src, expected = case
            f = Path(tmp) / (name+".go")
            f.write_text(src, encoding="utf8")
            result = subprocess.run(["go","run",f.name], cwd=tmp, env={**os.environ,"GOWORK":"off"},
                                    timeout=90,capture_output=True,encoding="utf8")
            if result.returncode or result.stdout.strip() != expected:
                return (name, expected, result.stdout, result.stderr)
        with ThreadPoolExecutor(max_workers=3) as pool:
            failures = [e for e in pool.map(run, labs) if e]
        for error in failures:
            print(error)
        assert not failures, len(failures)
        print(f"{len(labs)} Go examples passed")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--pdf",action="store_true",help="compare with Learning Go 2e bookmarks via pymupdf")
    parser.add_argument("--go",action="store_true",help="execute trusted probe code")
    args = parser.parse_args()
    cases = validate()
    if args.pdf:
        book_check()
    if args.go:
        native(cases)
        for src in sorted((KNOWLEDGE/"labs").glob("*_test.go")):
            subprocess.run(["go","test","-count=1","-timeout","45s",str(src)], check=True,env={**os.environ,"GOWORK":"off"})
