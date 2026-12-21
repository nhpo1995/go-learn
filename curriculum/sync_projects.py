"""Regenerate project handouts from the standalone V4 guide (Python 3.10+)."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
guide = (ROOT / "go-lab-roadmap-v4.html").read_text(encoding="utf8")
data, _ = json.JSONDecoder().raw_decode(guide.split("const DATA = ", 1)[1])
stages = data["stages"]
target = ROOT / "phases" / "projects"
target.mkdir(exist_ok=True)


def mockup(screen):
    lines = [screen["head"]]
    for panel in screen["panels"]:
        lines.append("── " + panel["title"])
        for row in panel["rows"]:
            cells = [c.lstrip("!~") for c in row]
            if cells[0].startswith("bar:"):
                cells[0] = cells[0][4:] + "%"
            lines.append("    ".join(cells).rstrip())
    if screen["foot"]:
        lines.append(screen["foot"])
    return "\n".join(lines)


for index, stage in enumerate(stages):
    parts = [
        f"# {index:02} · {stage['project']}",
        stage["goal"], stage["scope"],
        "[Lộ trình](../../curriculum/roadmap.md) · [Đối chiếu sách](coverage.md) · "
        "[Đánh giá](../../curriculum/assessment-rubric.md)",
    ]
    if index == 0:
        parts.append("Bài 1.3 dùng [lab Makefile hiện có](../phase-01-go-foundation/labs/README.md). "
                     "Giữ kết quả 1.1–1.2 và điểm dừng trong [hồ sơ](../../LEARNING_PROGRESS.md).")
    if index == 4:
        parts.append("Bắt đầu với [cây mẫu Phase 01](../phase-01-go-foundation/project/README.md).")
    for j, v in enumerate(stage["versions"]):
        parts.extend([f"## V{v['ver']} · {v['title']}",
                      f"[Xem mockup tương tác](../../go-lab-roadmap-v4.html#stage-{index}-v{j})"
                      f" · Dự kiến {v['minutes']} phút thực hành, chia nhiều lượt.",
                      "### Đọc và giải thích", v["book"]])
        links = [data["docs"][key] for key in v["docs"]]
        parts.append(" · ".join(f"[{name}]({url})" for name, url in links))
        for screen in v["screens"]:
            parts.append(f"**{screen['name']}**\n\n```text\n{mockup(screen)}\n```")
        for key, title in [("lab", "Mini lab"), ("build", "Tự triển khai"),
                           ("ui", "Giao diện và đầu ra"), ("tests", "Nghiệm thu")]:
            assert v[key], (index, j, key)
            parts.extend(["### " + title, "\n".join("- " + item for item in v[key])])
    parts.extend(["## Bàn giao từng phiên bản",
                  "Lưu đường dẫn bài làm, dự đoán, lệnh chạy, kết quả mong đợi và thực tế từng ca, "
                  "một biến thể tự thử, mức hỗ trợ và phần còn chờ. Chạy `go fmt ./...`, `go vet ./...` "
                  "và `go test ./...` khi có test. Mockup chỉ minh họa, không phải log đã chạy."])
    (target / (stage["slug"] + ".md")).write_text("\n\n".join(parts) + "\n", encoding="utf8")
