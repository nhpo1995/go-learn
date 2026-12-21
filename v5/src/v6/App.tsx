import { useState, useEffect, useRef } from "react";
import {
  BookOpen,
  ArrowRight,
  Terminal,
  ArrowLeft,
  ChevronRight,
  NotebookPen,
  Download,
  Upload,
  Layers,
} from "lucide-react";
import { enabled, readLesson, saveLesson } from "../sync";
import { SyncBar, Resume, ReviewPlan } from "../SyncBar";
import {
  units,
  projects,
  path,
  book,
  chapter,
  active,
  project,
  unit,
  target,
  review,
  route,
  raw,
  href,
  entryTitle,
} from "./course";
import { Knowledge, Product, Synthesis } from "./Learn";
import { Field, CopyLine, type Data } from "../Lab";
import "./course.css";

const steps = unit
  ? ["Kiến thức", "Mini lab", "Tự code", "Quiz và ôn"]
  : project
    ? ["Bối cảnh", "Đề bài", "Nghiệm thu", "Review"]
    : ["Đối chiếu", "Bài tập sách", "Tổng kết"];
const key = "golearn:v6:" + route;
const isBook = location.hash === "#book";
const isProjects = location.hash === "#projects";
const byChapter = raw.startsWith("chapter-") || !!review;
const currentList = byChapter ? book.flatMap((c) => [...c.units, c]) : path;
const link = (id: string, reading: boolean) =>
  reading && id.startsWith("k") ? "#chapter-" + id : href(id);
const at = currentList.findIndex((x) => x.id === route);
const next = currentList[at + 1];
const kind = project ? "Project" : review ? "Ôn tập" : "Kiến thức";
const tabs = [
  ["course", "Theo stage"],
  ["book", "16 chương"],
  ["projects", "Project"],
];
function Index() {
  const [query, search] = useState("");
  const groups = isBook
    ? book.map((c) => ({ title: c.title, items: [...c.units, c] }))
    : [...new Set(projects.map((x) => x.stage))].map((n) => ({
        title: n + " · " + projects.find((x) => x.stage === n)!.project,
        items: path.filter((x) =>
          "stage" in x
            ? x.stage === n
            : !isProjects &&
              projects.some((p) => p.id === x.before && p.stage === n),
        ),
      }));
  const filter = (s: string) =>
    s.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase());
  const found = groups
    .map((g) => ({
      ...g,
      items: g.items.filter((x) =>
        filter(
          g.title +
            " " +
            x.title +
            " " +
            ("topics" in x
              ? x.topics.join(" ")
              : "version" in x
                ? x.version
                : ""),
        ),
      ),
    }))
    .filter((g) => g.items.length);
  return (
    <div className="course-index">
      <small>GO SYSTEMS & TOOLS ENGINEERING</small>
      <h1>Lộ trình tự học Go</h1>
      <p>
        {units.length} bài kiến thức · {book.length} bài ôn chương ·{" "}
        {projects.length} phiên bản dự án
      </p>
      <div className="resume">
        <Terminal />
        <Resume />
      </div>
      <details className="study-guide">
        <summary>Cách tự học không cần AI tutor</summary>
        <p>
          Chọn <a href="#course">Theo stage</a> để học đến đâu làm sản phẩm đến
          đó. Tra một chủ đề hoặc làm bài tổng kết trong{" "}
          <a href="#book">16 chương</a>. Dùng <a href="#projects">Project</a> để
          xem đề, mockup và nghiệm thu từng phiên bản.
        </p>
        <ol>
          <li>
            <b>Kiến thức.</b> Đọc cơ chế, che phần kết quả và dùng “Xem từng
            bước” để dự đoán bước tiếp theo.
          </li>
          <li>
            <b>Mini lab.</b> Tạo thư mục riêng cho từng bài. Ghi dự đoán rồi
            chạy <code>go run probe.go</code> trong PowerShell. Dán stdout và mở
            phần đối chiếu. Nếu có lab bổ sung, chạy riêng lệnh dưới file đó.
          </li>
          <li>
            <b>Tự code.</b> Sửa ví dụ, tải cả hai file thực hành rồi chạy lệnh
            test trên trang. Dùng đúng tên file vì thư mục có thể chứa hai hàm
            main. Khi test xanh, đổi thêm một đầu vào và giải thích kết quả.
          </li>
          <li>
            <b>Quiz và ôn.</b> Chọn độ tự tin, tự trả lời tình huống mới rồi đối
            chiếu lý do. Nếu sai, quay lại đúng bước gây nhầm và thử lại khi
            không nhìn mẫu.
          </li>
        </ol>
        <p>
          <b>Cuối buổi.</b> Ghi log thật. Khi dùng Auto Sync, kiểm tra trạng
          thái đồng bộ. Với bản offline, xuất JSON để sao lưu. Bản nháp lưu trên
          trình duyệt, không tự cập nhật hồ sơ học. Ôn lại sau 1, 3, 7, 14 và 30
          ngày, ưu tiên câu sai dù đã rất chắc.
        </p>
        <p>
          Ví dụ với bài 1.3, đọc <a href="#k1-5">quan hệ phụ thuộc Makefile</a>,
          trở lại <a href="#make">lab đang làm</a> rồi kiểm tra từng ca trong{" "}
          <a href="#project-hello-0.2">Hello CLI V0.2</a>.
        </p>
      </details>
      <div className="filterbar">
        <div className="actions">
          {tabs.map(([id, label]) => (
            <a
              key={id}
              href={"#" + id}
              aria-current={
                (
                  isBook
                    ? id === "book"
                    : isProjects
                      ? id === "projects"
                      : id === "course"
                )
                  ? "page"
                  : undefined
              }
            >
              {label}
            </a>
          ))}
        </div>
        <input
          type="search"
          aria-label="Tìm bài"
          placeholder="Tên bài, chủ đề, API…"
          value={query}
          onChange={(e) => search(e.target.value)}
        />
      </div>
      {!found.length && <p>Không tìm thấy bài khớp. Thử tên chủ đề khác.</p>}
      {found.map((g, i) => (
        <details
          className="group"
          key={g.title + query}
          open={!!query || i === 0}
        >
          <summary>
            {g.title} <small>{g.items.length} bài</small>
          </summary>
          {g.items.map((x) => (
            <a className="course-row" key={x.id} href={link(x.id, isBook)}>
              {"version" in x ? (
                <>
                  <span className="ptype">
                    <Terminal /> Project
                  </span>
                  <b>
                    {x.version} · {x.title}
                  </b>
                </>
              ) : "chapter" in x ? (
                <>
                  <span>
                    <Layers /> Ôn tập
                  </span>
                  <b>Bài tập và tổng kết chương {x.chapter}</b>
                </>
              ) : (
                <>
                  <span>
                    <BookOpen /> Ch. {x.id.slice(1).split("-")[0]}
                  </span>
                  {x.title}
                </>
              )}
              <ChevronRight />
            </a>
          ))}
        </details>
      ))}
    </div>
  );
}
function Page({ init, offline }: { init: Data; offline: boolean }) {
  const [data, update] = useState(init),
    [failed, fail] = useState(offline);
  const file = useRef<HTMLInputElement>(null);
  const save = (k: string, v: string) => update((old) => ({ ...old, [k]: v }));
  const p = { data, save };
  const step = Number(data.step ?? 0);
  useEffect(() => {
    saveLesson(key, data).catch(() => fail(true));
  }, [data]);
  const jump = (i: number) => {
    save("step", String(i));
    window.scrollTo(0, 0);
  };
  function backup() {
    const a = document.createElement("a");
    a.download = "golearn-v6-" + route + ".json";
    a.href = URL.createObjectURL(
      new Blob([JSON.stringify({ key, data }, null, 2)], {
        type: "application/json",
      }),
    );
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  async function restore(f: File) {
    try {
      const x = JSON.parse(await f.text());
      if (
        x.key !== key ||
        !x.data ||
        typeof x.data !== "object" ||
        Array.isArray(x.data) ||
        Object.values(x.data).some((y) => typeof y !== "string") ||
        !steps.some((_, i) => String(i) === (x.data.step ?? "0"))
      )
        throw Error();
      if (confirm("Thay bản nháp bài này bằng dữ liệu trong file?"))
        update(x.data);
    } catch {
      alert("Cần JSON V6 xuất từ đúng bài này.");
    }
  }
  return (
    <div className="course-layout">
      <div className="rail">
        <a href="#course">
          <ArrowLeft /> Lộ trình
        </a>
        <small>
          {target
            ? "STAGE " + target.stage + " · " + target.project
            : "LEARNING GO · 2E"}
        </small>
        <h3>{entryTitle}</h3>
        <nav>
          {steps.map((s, i) => (
            <button
              key={s}
              className={step === i ? "active" : ""}
              aria-current={step === i ? "step" : undefined}
              onClick={() => jump(i)}
            >
              {i + 1}. {s}
            </button>
          ))}
        </nav>
        <div className="tools">
          <button onClick={backup}>
            <Download /> Xuất JSON
          </button>
          <button onClick={() => file.current?.click()}>
            <Upload /> Nhập JSON
          </button>
          <input
            hidden
            ref={file}
            type="file"
            accept=".json"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) restore(f);
              e.target.value = "";
            }}
          />
        </div>
        <p>
          {enabled
            ? "Auto Sync lưu bản nháp từng bài vào kho riêng."
            : "Bản nháp riêng từng bài trên trình duyệt này."}{" "}
          Hồ sơ học chính thức giữ nguyên.
        </p>
      </div>
      <main>
        <div className="meta">
          <span className="badge">
            {kind} {project?.version ?? "· Ch. " + chapter?.chapter}
          </span>
          {project ? project.minutes + " phút tổng" : "15–25 phút / lượt"}
          <select
            aria-label="Chế độ"
            value={data.mode ?? "Tự học"}
            onChange={(e) => {
              save("mode", e.target.value);
              jump(e.target.value === "Thử thách" ? (unit ? 2 : 1) : 0);
            }}
          >
            <option>Tự học</option>
            <option>Thử thách</option>
            <option>Cùng tutor</option>
          </select>
        </div>
        <h1>{entryTitle}</h1>
        {step !== 0 && <h2>{steps[step]}</h2>}
        {failed && (
          <p role="alert">
            Không lưu được trên trình duyệt. Hãy xuất JSON trước khi rời bài.
          </p>
        )}
        {data.mode === "Cùng tutor" && (
          <>
            <p>Chép lời nhắn nếu cần. Không có dữ liệu tự gửi.</p>
            <CopyLine
              text={
                entryTitle +
                " · " +
                steps[step] +
                ". Hãy giải thích từng ý, sau đó gợi ý để tôi tự thử. " +
                (data.notes ?? "")
              }
            />
          </>
        )}
        <div key={step}>
          {unit ? (
            <Knowledge {...p} step={step} />
          ) : project ? (
            <Product {...p} step={step} />
          ) : (
            <Synthesis {...p} step={step} />
          )}
        </div>
        <details>
          <summary>
            <NotebookPen /> Ghi chú cá nhân
          </summary>
          <Field {...p} id="notes" label="Ghi chú, câu hỏi và vị trí dừng" />
        </details>
        {step === steps.length - 1 && <ReviewPlan {...p} />}
        <footer>
          <button disabled={!step} onClick={() => jump(step - 1)}>
            <ArrowLeft />
            Trước
          </button>
          <button
            className="outline"
            aria-pressed={data["seen" + step] === "1"}
            onClick={() =>
              save("seen" + step, data["seen" + step] === "1" ? "" : "1")
            }
          >
            {data["seen" + step] === "1" ? "Đã xem" : "Đánh dấu đã xem"}
          </button>
          {step + 1 < steps.length ? (
            <button className="primary" onClick={() => jump(step + 1)}>
              Tiếp <ArrowRight />
            </button>
          ) : (
            <a href={next ? link(next.id, byChapter) : "#course"}>
              {next ? "Bài kế" : "Lộ trình"} →
            </a>
          )}
        </footer>
        {step === steps.length - 1 && next && <p>Tiếp theo · {next.title}</p>}
      </main>
    </div>
  );
}
export async function courseApp() {
  let init: Data = {},
    offline = false;
  document.title = "GoLearn V6 · " + entryTitle;
  if (active || review)
    try {
      init = (await readLesson(key)) ?? {};
    } catch {
      offline = true;
    }
  return (
    <div className="v6" data-route={route}>
      <SyncBar lesson={active || review ? key : undefined} />
      <header>
        <div className="top">
          <a href="#course" className="brand">
            <span>
              <Terminal />
            </span>
            GoLearn <small>V6.1</small>
          </a>
          <a href="#book">Kiến thức</a>
          <a href="#projects">Project</a>
        </div>
      </header>
      {active || review ? <Page init={init} offline={offline} /> : <Index />}
    </div>
  );
}
