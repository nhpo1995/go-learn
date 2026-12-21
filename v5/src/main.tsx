import { PracticeEditor, emptyMain } from "./v6/PracticeEditor";
import { courseApp } from "./v6/App";
import { legacy } from "./v6/course";
import { current, groups } from "./catalog";
import { Project, Sources, projectIntro, projectSteps } from "./Project";
import {
  InputLesson,
  InputSources,
  inputSteps,
  inputIntro,
} from "./InputLesson";
import { Binary, Dependencies } from "./Visuals";
import { useState, useRef, useEffect, useSyncExternalStore } from "react";
import { createRoot } from "react-dom/client";
import {
  boot,
  enabled,
  flush,
  isStudied,
  subscribe,
  version,
  readLesson,
  receive,
  saveLesson,
} from "./sync";
import { SyncBar } from "./SyncBar";
import {
  BookOpen,
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Clock3,
  Download,
  Upload,
  NotebookPen,
  X,
  Menu,
  Check,
  Layers,
  FlaskConical,
  BookMarked,
  Terminal,
  Info,
  GraduationCap,
} from "lucide-react";
import { steps as makeSteps } from "./content";
import {
  Simulator,
  BuildLab,
  Clean,
  Quiz,
  Field,
  CopyLine,
  type Data,
} from "./Lab";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/500.css";
import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/be-vietnam-pro/700.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import "./style.css";
import "./input.css";
const input = current.route === "input";
const project = !!current.content;
const first = project || input ? 0 : 1;
const legacyKey = (route: string) =>
  "golearn:v5:" +
  (route === "input"
    ? "hello:input-1.0"
    : route === "make"
      ? "hello:1.3"
      : route);
const key = legacyKey(current.route);
const lesson = project
  ? current.project + " " + current.version + " · " + current.title
  : input
    ? "Hello CLI V1.0"
    : "Bài 1.3";
const steps = project ? projectSteps : input ? inputSteps : makeSteps;
document.title = project
  ? "GoLearn · " + lesson
  : input
    ? "GoLearn · Hello CLI V1.0 · Nhận đầu vào"
    : "GoLearn · 1.3 Makefile";
window.addEventListener("hashchange", async () => {
  if (enabled) await flush(true);
  location.reload();
});
const icons = [
  BookOpen,
  Layers,
  FlaskConical,
  Terminal,
  BookMarked,
  GraduationCap,
];
const intro = project
  ? projectIntro
  : input
    ? inputIntro
    : [
        "Hiểu vì sao một lệnh có thể kiểm tra, biên dịch rồi chạy chương trình theo đúng thứ tự.",
        "Chọn target, bật lỗi và quan sát cách Make xử lý các bước phụ thuộc.",
        "So sánh log trước và sau khi sửa lỗi Printf trên máy của bạn.",
        "Tự bổ sung bước dọn binary vào quy trình build.",
        "Phân biệt tính tương thích của mã nguồn với cách hoạt động của công cụ build.",
        "Đối chiếu dự đoán với kết quả. Ghi riêng những phần chưa thử.",
      ];
function Gopher() {
  return (
    <svg className="mascot" viewBox="0 0 180 125" aria-hidden="true">
      <ellipse cx="90" cy="114" rx="75" ry="6" fill="#cedeef" />
      <g
        stroke="#173455"
        strokeWidth="2.6"
        strokeLinejoin="round"
        fill="#65d5e9"
      >
        <circle cx="52" cy="29" r="13" />
        <circle cx="125" cy="29" r="13" />
        <circle cx="52" cy="29" r="6" fill="#539db6" />
        <circle cx="125" cy="29" r="6" fill="#539db6" />
        <path d="M44 94 Q32 9 90 12 Q146 10 135 94Z" />
        <g fill="white">
          <circle cx="70" cy="43" r="17" />
          <circle cx="108" cy="43" r="17" />
          <rect x="84" y="60" width="10" height="12" rx="3" />
        </g>
        <g fill="#173455">
          <circle cx="74" cy="47" r="5" />
          <circle cx="105" cy="47" r="5" />
        </g>
        <ellipse cx="89" cy="59" rx="12" ry="7" fill="#ffce9a" />
        <ellipse cx="89" cy="54" rx="7" ry="4" fill="#173455" />
        <path d="M26 63l60 13 7 36-58-10Z" fill="#fff" />
        <path d="M154 63L94 76l-4 36 55-10Z" fill="#fff" />
        <path d="M21 70l68 13 70-13-10 37-60 9-58-9Z" fill="#436cea" />
        <path d="M89 83v33" />
        <ellipse cx="31" cy="87" rx="8" ry="10" fill="#ffce9a" />
        <ellipse cx="149" cy="87" rx="8" ry="10" fill="#ffce9a" />
      </g>
    </svg>
  );
}
function App({ init, offline }: { init: Data; offline: boolean }) {
  const [data, D] = useState(init),
    [panel, P] = useState(""),
    [warning, W] = useState(offline);
  const file = useRef<HTMLInputElement>(null);
  const step = Number(data.page ?? first);
  const save = (k: string, v: string) => D((old) => ({ ...old, [k]: v }));
  useEffect(() => {
    saveLesson(key, data).catch(() => W(true));
  }, [data]);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") P("");
    };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);
  const go = (i: number) => {
    save("page", String(i));
    P("");
    window.scrollTo(0, 0);
  };
  const p = { data, save };
  useSyncExternalStore(subscribe, version);
  const count = steps.filter((_, i) => data["done" + i] === "1").length;
  const backup = () => {
    const url = URL.createObjectURL(
      new Blob([JSON.stringify({ key, data }, null, 2)], {
        type: "application/json",
      }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = project
      ? "golearn-" + current.route + ".json"
      : input
        ? "golearn-input-1.0.json"
        : "golearn-1.3-pilot.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  async function restore(f: File) {
    try {
      const x = JSON.parse(await f.text());
      if (
        x.key !== key ||
        !x.data ||
        Array.isArray(x.data) ||
        typeof x.data !== "object" ||
        !Object.values(x.data).every((y) => typeof y === "string") ||
        (x.data.page !== undefined &&
          !steps.some((_, i) => String(i) === x.data.page))
      )
        throw Error();
      if (confirm("Thay dữ liệu thử hiện tại bằng bản đã lưu?")) D(x.data);
    } catch {
      alert("Cần file JSON xuất từ " + lesson + " V5.");
    }
  }
  const mode = data.mode || "Tự học";
  return (
    <>
      <header>
        <div className="top">
          <button
            className="hamb"
            onClick={() => P("menu")}
            aria-label="Mục lục"
          >
            <Menu />
          </button>
          <div className="brand">
            <span>
              <Terminal size={21} strokeWidth={3} />
            </span>
            <a href="#course" title="Về lộ trình V6">
              GoLearn
            </a>
          </div>
          <div className="crumb">
            {current.project} <ChevronRight /> {current.version}
          </div>
          <select
            className="lessonSelect"
            aria-label="Chọn bài"
            value={current.route}
            onChange={(e) => (location.hash = e.target.value)}
          >
            {groups.map((g) => (
              <optgroup key={g.name} label={g.name}>
                {g.versions.map((x) => (
                  <option key={x.route} value={x.route}>
                    {(
                      x.route === current.route
                        ? data.studied
                        : isStudied(legacyKey(x.route))
                    )
                      ? "✅ "
                      : ""}
                    {x.version} · {x.title}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          <button
            aria-label="Ghi chú"
            className="navbtn"
            onClick={() => P("notes")}
          >
            <NotebookPen /> <span>Ghi chú</span>
          </button>
          <button
            aria-label="Dữ liệu"
            className="navbtn"
            onClick={() => P("data")}
          >
            <Download />
            <span>Dữ liệu</span>
          </button>
        </div>
      </header>
      {warning && (
        <div role="alert">
          Không lưu được trên trình duyệt. Xuất JSON trước khi đóng.
        </div>
      )}
      <div className="layout">
        {panel && <div className="overlay" onClick={() => P("")} />}
        <aside className={panel === "menu" ? "open" : ""}>
          <div className="chapter">
            <small>
              {project
                ? "STAGE " + current.stage
                : input
                  ? "STAGE 00"
                  : "CHƯƠNG 01"}
            </small>
            <h3>
              {project
                ? current.title
                : input
                  ? "Nhận đầu vào"
                  : "Môi trường Go"}
            </h3>
            <span className="muted">
              {project
                ? current.project + " · " + current.version
                : input
                  ? "Hello CLI · V1.0"
                  : "Hello CLI · V0.2"}
            </span>
          </div>
          <div className="progress">
            <span>Tiến độ thử</span>
            <b>
              {count} / {steps.length}
            </b>
          </div>
          <div className="meter">
            <div style={{ width: (count / steps.length) * 100 + "%" }} />
          </div>
          <nav>
            {steps.map((t, i) => {
              const Icon = data["done" + i] === "1" ? Check : icons[i];
              return (
                <button
                  key={t}
                  className={step === i ? "active" : ""}
                  onClick={() => go(i)}
                >
                  <Icon />
                  {t}
                </button>
              );
            })}
          </nav>
          <div className="sidefoot">
            <Gopher />
            <b>Learning Go · 2nd Edition</b>
            <p>
              Jon Bodner ·{" "}
              {project
                ? "Đọc theo phiên bản"
                : input
                  ? "Ch. 2, 4, 5, 9"
                  : "tr. 12–15"}
            </p>
            <button onClick={() => P("source")}>
              Tài liệu tham khảo <ArrowRight />
            </button>
          </div>
        </aside>
        <main>
          <div className="meta">
            <span className="badge">
              {project ? current.version : input ? "V1.0" : "BÀI 1.3"}
            </span>
            <Clock3 />
            15–25 phút / lượt
            <select
              aria-label="Chế độ"
              value={mode}
              onChange={(e) => {
                save("mode", e.target.value);
                go(e.target.value === "Thử thách" ? 3 : first);
              }}
            >
              <option>Tự học</option>
              <option>Thử thách</option>
              <option>Cùng tutor</option>
            </select>
          </div>
          <h1>
            {project
              ? step === 0
                ? current.title
                : steps[step]
              : input
                ? steps[step]
                : step <= 1
                  ? "Makefile và chuỗi build"
                  : steps[step]}
          </h1>
          <p className="lead">{intro[step]}</p>
          <p>
            <a href="#course">Lộ trình V6</a> ·{" "}
            <a
              href={
                "#project-" +
                (input ? "hello-1.0" : project ? current.route : "hello-0.2")
              }
            >
              Mở bài project riêng
            </a>
          </p>
          {mode === "Cùng tutor" && (
            <div className="note">
              Mở chat với tutor rồi gửi nội dung dưới đây. Website không tự gửi
              dữ liệu.
              <CopyLine
                text={
                  lesson +
                  " · " +
                  steps[step] +
                  ". Hãy hướng dẫn từng ý dựa trên hồ sơ. Chỉ gợi ý, để mình tự thử. " +
                  (data.notes || "")
                }
              />
            </div>
          )}
          {project ? (
            <Project {...p} step={step} />
          ) : input ? (
            <InputLesson {...p} step={step} go={go} />
          ) : (
            <>
              {" "}
              {step === 0 && (
                <>
                  <h2>Đọc một quy tắc</h2>
                  <p>
                    Maven có sẵn thứ tự các phase. Trong Makefile, bạn khai báo
                    bước nào cần bước nào. Ví dụ, để mọi lần build đều được kiểm
                    tra trước, hãy đọc quy tắc sau.
                  </p>
                  <CopyLine text={"build: vet\n\tgo build ."} />
                  <p>
                    <code>build</code> là đích (target). <code>vet</code> là
                    điều kiện cần (prerequisite). Khi vet thành công, Make chạy
                    lệnh (recipe) ở dòng bắt đầu bằng Tab.
                  </p>
                  <Dependencies />
                  <h3>Vì sao chỉ gõ make cũng chạy được?</h3>
                  <p>
                    <code>.DEFAULT_GOAL := run</code> chọn run khi bạn bỏ tên
                    đích. Sách chọn build và thêm fmt trước vet.
                  </p>
                  <details>
                    <summary>
                      .PHONY giải quyết xung đột tên như thế nào?
                    </summary>
                    <p>
                      Giả sử có file tên vet. Vì vet không có phụ thuộc, Make có
                      thể coi file này đã cập nhật và bỏ qua lệnh kiểm tra. Khai
                      báo <code>.PHONY: vet</code> buộc Make xử lý vet như một
                      tác vụ mỗi khi cần nó.
                    </p>
                    <p>
                      Điều này cũng giải thích vì sao gọi lại make build vẫn
                      chạy vet dù bạn chưa sửa main.go.
                    </p>
                  </details>
                  <details>
                    <summary>Debug · Make báo “missing separator”</summary>
                    <p>
                      Trong file này, thử kiểm tra ký tự đầu dòng lệnh. Bốn dấu
                      cách có thể trông như một Tab nhưng Make phân biệt chúng.
                      Bật hiển thị ký tự trắng trong editor rồi thử lại.
                    </p>
                  </details>
                </>
              )}
              {step === 1 && (
                <>
                  <button className="jump" onClick={() => go(2)}>
                    Vào lab hai lần build <ArrowRight />
                  </button>
                  <Simulator />
                </>
              )}
              {step === 2 && <BuildLab {...p} />}
              {step === 3 && <Clean {...p} />}
              {step === 4 && (
                <>
                  <h2>Phạm vi tương thích của Go 1</h2>
                  <p>
                    Mục tiêu là mã nguồn hợp lệ dùng ngôn ngữ và thư viện chuẩn
                    vẫn biên dịch và chạy như trước. Có ngoại lệ khi sửa lỗi
                    hoặc vấn đề bảo mật. Cờ lệnh của công cụ go có thể thay đổi.
                  </p>
                  <Binary upgrade />
                  <h3>Kiểm tra trên máy</h3>
                  <PracticeEditor
                    {...p}
                    name="Makefile"
                    field="versionRecipe"
                    initial={
                      "build:\n\tgo version\n\tgo build -o hello.exe .\n\tgo version -m hello.exe\n"
                    }
                    files={{ "main.go": data.buildSource ?? emptyMain }}
                    modes={["make"]}
                  />
                  <p>
                    So phiên bản Go trên máy với thông tin toolchain ghi trong
                    binary vừa build.
                  </p>
                  <Field
                    {...p}
                    id="compat"
                    label="Nếu một cờ build thay đổi sau cập nhật nhưng binary cũ vẫn chạy, bạn sẽ kiểm tra gì?"
                  />
                  <details>
                    <summary>Đối chiếu sau khi trả lời</summary>
                    <p>
                      Đọc trợ giúp của lệnh ở phiên bản mới, so với script CI.
                      Kiểm tra version của binary riêng. Lỗi cờ lệnh không đủ để
                      kết luận mã nguồn mất tương thích.
                    </p>
                  </details>
                </>
              )}
              {step === 5 && <Quiz {...p} />}
            </>
          )}
          {step === steps.length - 1 && (
            <button
              className="outline"
              disabled={!!data.studied}
              onClick={() => save("studied", new Date().toISOString())}
            >
              {data.studied ? "✅ Đã học" : "Tôi đã học"}
            </button>
          )}
          <footer>
            <button disabled={step === 0} onClick={() => go(step - 1)}>
              <ArrowLeft />
              Trước
            </button>
            <button
              className="outline"
              aria-pressed={data["done" + step] === "1"}
              onClick={() =>
                save("done" + step, data["done" + step] === "1" ? "" : "1")
              }
            >
              <Check />
              {data["done" + step] === "1" ? "Đã xem" : "Đánh dấu đã xem"}
            </button>
            {step < steps.length - 1 ? (
              <button className="primary" onClick={() => go(step + 1)}>
                Tiếp theo <ArrowRight />
              </button>
            ) : (
              <button className="primary" onClick={backup}>
                Xuất bài <Download />
              </button>
            )}
          </footer>
          <p className="caption">
            <Info size={15} /> Chỉ lưu bản thử trên trình duyệt. Hồ sơ GoLearn
            giữ nguyên.
          </p>
        </main>
      </div>
      {panel && panel !== "menu" && (
        <div className="dialog" role="dialog" aria-modal="true">
          <button className="close" aria-label="Đóng" onClick={() => P("")}>
            <X />
          </button>
          {panel === "notes" ? (
            <>
              <h2>Ghi chú · {lesson}</h2>
              <Field
                {...p}
                id="notes"
                label="Điều đã hiểu, câu hỏi và bước tiếp theo"
              />
            </>
          ) : panel === "source" ? (
            project ? (
              <Sources />
            ) : input ? (
              <InputSources />
            ) : (
              <>
                <h2>Nguồn học</h2>
                <p>
                  Learning Go, Second Edition · Jon Bodner, 2024. Makefiles tr.
                  12–13, tương thích và cập nhật tr. 13–14, bài tập tr. 14–15
                  (PDF 36–39).
                </p>
                <p>
                  File minh họa lấy từ practice/labs/makefile-1-3. Bản hiển thị
                  không tự đổi theo thư mục local.
                </p>
                <a
                  href="https://www.gnu.org/software/make/manual/html_node/Rules.html"
                  target="_blank"
                  rel="noreferrer"
                >
                  GNU Make · Rules
                </a>
                <p>
                  <a
                    href="https://go.dev/doc/go1compat"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Go 1 Compatibility
                  </a>
                </p>
              </>
            )
          ) : (
            <>
              <h2>Dữ liệu học thử</h2>
              <p>
                Xuất checklist, đáp án, ghi chú, bản nháp và log vào JSON.{" "}
                {enabled
                  ? "Auto Sync lưu bản nháp vào kho riêng."
                  : "Dữ liệu nằm riêng theo trình duyệt và địa chỉ mở bài."}{" "}
                Không nhập file V4.
              </p>
              <div className="actions">
                <button className="primary" onClick={backup}>
                  <Download />
                  Xuất JSON
                </button>
                <button
                  className="outline"
                  onClick={() => file.current?.click()}
                >
                  <Upload />
                  Nhập JSON
                </button>
              </div>
              <input
                hidden
                type="file"
                ref={file}
                accept=".json"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) restore(f);
                  e.target.value = "";
                }}
              />
            </>
          )}
        </div>
      )}
    </>
  );
}
async function start() {
  receive();
  await boot();
  if (!legacy) {
    createRoot(document.getElementById("root")!).render(await courseApp());
    return;
  }
  let init: Data = {},
    offline = false;
  try {
    init = (await readLesson(key)) ?? {};
  } catch {
    offline = true;
  }
  createRoot(document.getElementById("root")!).render(
    <>
      <SyncBar lesson={key} />
      <App init={init} offline={offline} />
    </>,
  );
}
start();
