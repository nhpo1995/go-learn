import { Binary } from "./Visuals";
import { indentUnit } from "@codemirror/language";
import { useState } from "react";
import {
  ArrowRight,
  Check,
  Copy,
  Play,
  RotateCcw,
  Terminal,
  Lightbulb,
  FileCode2,
  ChevronRight,
} from "lucide-react";
import CodeMirror from "@uiw/react-codemirror";
import { oneDark } from "@codemirror/theme-one-dark";
import { makefile, questions as qs, review as rev } from "./content";
export type Data = Record<string, string>;
export type Props = { data: Data; save: (k: string, v: string) => void };
export function CopyLine({ text }: { text: string }) {
  const [msg, set] = useState("");
  return (
    <div className="cmd">
      <code>{text}</code>
      <button
        aria-label="Sao chép"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text);
            set("Đã chép");
          } catch {
            set("Chọn và chép thủ công");
          }
          setTimeout(() => set(""), 1900);
        }}
      >
        {msg || <Copy size={16} />}
      </button>
    </div>
  );
}
export function Hints({ tips }: { tips: string[] }) {
  const [count, set] = useState(0);
  return (
    <div className="hint">
      {tips.slice(0, count).map((t, i) => (
        <p key={t}>
          <b>Gợi ý {i + 1}.</b> {t}
        </p>
      ))}
      <button onClick={() => set(count === tips.length ? 0 : count + 1)}>
        <Lightbulb size={17} />
        {count === tips.length
          ? "Thu gọn"
          : "Mở gợi ý " + (count + 1) + " / " + tips.length}
      </button>
    </div>
  );
}
const commands: Record<string, string> = {
  fmt: "go fmt ./...",
  vet: "go vet .",
  build: "go build .",
  run: ".\\hello.exe",
  clear: "go clean .",
};
export function Simulator() {
  const [book, B] = useState(false),
    [target, T] = useState("build"),
    [error, E] = useState(false),
    [ran, R] = useState(false);
  const order = book ? ["fmt", "vet", "build"] : ["vet", "build", "run"];
  const goal = target || order.at(-1)!;
  const chain =
    goal === "clear" ? ["clear"] : order.slice(0, order.indexOf(goal) + 1);
  const fail = error && chain.includes("vet");
  const actual = fail ? chain.slice(0, chain.indexOf("vet") + 1) : chain;
  const cmds = book
    ? { ...commands, vet: "go vet ./...", build: "go build" }
    : commands;
  const src = book
    ? ".DEFAULT_GOAL := build\n.PHONY: fmt vet build\n\nfmt:\n\tgo fmt ./...\n\nvet: fmt\n\tgo vet ./...\n\nbuild: vet\n\tgo build"
    : makefile;
  return (
    <>
      <div className="subhead">
        <h2>Trình mô phỏng</h2>
        <div className="seg">
          {["File của bạn", "Ví dụ sách"].map((t, i) => (
            <button
              className={book === !!i ? "on" : ""}
              key={t}
              onClick={() => {
                B(!!i);
                T("");
                R(false);
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      <div className="sim">
        <div className="editor">
          <div className="bar">
            <FileCode2 size={16} />
            Makefile<span className="dots">● ● ●</span>
          </div>
          <pre>
            {src.split("\n").map((line, i) => {
              const owner = src.split("\n")[i - 1]?.split(":")[0];
              const active =
                ran && line.startsWith("\t") && actual.includes(owner);
              return (
                <div
                  key={i}
                  className={
                    active ? (fail && owner === "vet" ? "red" : "green") : ""
                  }
                >
                  <i>{i + 1}</i>
                  {line.startsWith("\t")
                    ? line
                    : line.split(/(:=?)/).map((s, j) => (
                        <span key={j} className={j === 0 ? "key" : ""}>
                          {s}
                        </span>
                      ))}
                </div>
              );
            })}
          </pre>
        </div>
        <div className="controls">
          <label htmlFor="target">Lệnh cần chạy</label>
          <select
            id="target"
            value={target}
            onChange={(e) => {
              T(e.target.value);
              R(false);
            }}
          >
            {["", ...order, ...(book ? [] : ["clear"])].map((t) => (
              <option key={t} value={t}>
                {t ? "make " + t : "make  ·  mặc định"}
              </option>
            ))}
          </select>
          <label className="toggle">
            <input
              type="checkbox"
              disabled={goal === "clear"}
              checked={error && goal !== "clear"}
              onChange={() => {
                E(!error);
                R(false);
              }}
            />
            Giả lập lỗi ở go vet
          </label>
          <div className="line" />
          <small>{ran ? "KẾT QUẢ TỪNG BƯỚC" : "THỨ TỰ DỰ KIẾN"}</small>
          <div className="chain">
            {chain.map((t, i) => (
              <div
                key={t + String(ran)}
                style={{ animationDelay: i * 340 + "ms" }}
                className={ran ? "reveal" : ""}
              >
                {i > 0 && <ArrowRight size={16} />}
                <code
                  className={
                    ran
                      ? !actual.includes(t)
                        ? "skip"
                        : fail && t === "vet"
                          ? "bad"
                          : "ok"
                      : ""
                  }
                >
                  {t}
                  {ran
                    ? actual.includes(t)
                      ? fail && t === "vet"
                        ? " ×"
                        : " ✓"
                      : " –"
                    : ""}
                </code>
              </div>
            ))}
          </div>
          <div className="trace" aria-live="polite">
            {ran ? (
              <>
                <code>{actual.map((t) => cmds[t]).join("\n")}</code>
                <p>
                  {fail
                    ? "vet trả lỗi. Make dừng, bỏ qua các bước còn lại."
                    : goal === "run"
                      ? "Đã chạy hello.exe sau khi build."
                      : goal === "clear"
                        ? "Đã gọi lệnh dọn."
                        : "Đã xử lý xong " + goal + "."}
                </p>
              </>
            ) : (
              <p>
                {target
                  ? "Thử dự đoán lệnh cuối cùng trong log."
                  : "Không truyền target nên Make chọn " + goal + "."}
              </p>
            )}
          </div>
          <button className="primary full" onClick={() => R(!ran)}>
            {ran ? <RotateCcw /> : <Play fill="currentColor" />}
            {ran ? "Đặt lại" : "Chạy mô phỏng"}
          </button>
        </div>
      </div>
      <p className="caption">
        Mô phỏng trên trình duyệt. Các bước ngoài vet được giả định thành công.
      </p>
    </>
  );
}
export function BuildLab({ data, save }: Props) {
  return (
    <>
      <h3>1. Xem trước trong PowerShell</h3>
      <p>Từ gốc repo, vào bản sao lab. Giữ nguyên thư mục hello gốc.</p>
      <details>
        <summary>Chưa có thư mục lab hoặc thiếu Make?</summary>
        <p>
          Tạo thư mục theo đường dẫn dưới đây. Chép main.go, go.mod và Makefile
          từ practice/hello, tránh ghi đè bài đang làm. Nếu máy không nhận lệnh
          make, kiểm tra GNU Make trong PATH.
        </p>
      </details>
      <CopyLine
        text={String.raw`cd practice\labs\makefile-1-3
go version
make --version
Get-Content Makefile
make -n build`}
      />
      <p>
        Với file này, <code>-n</code> in kế hoạch mà chưa chạy lệnh. Thấy cả hai
        dòng trong kế hoạch chưa chứng minh vet đã thành công.
      </p>
      <h3>2. Tạo lỗi có chủ đích</h3>
      <p>
        Bỏ đối số ứng với <code>%s</code> trong main.go, giữ nguyên chuỗi định
        dạng rồi lưu. Printf nhận số đối số linh hoạt nên lời gọi có thể hợp lệ
        về kiểu nhưng sai định dạng. Đây là lỗi vet có thể phát hiện.
      </p>
      <CopyLine text={"make build\n$LASTEXITCODE"} />
      <Field
        {...{ data, save }}
        id="before"
        label="Lần 1 · Dán log khi thiếu đối số"
      />
      <h3>3. Sửa và đối chiếu</h3>
      <p>
        Khôi phục đối số, lưu file rồi chạy lại. Đọc mã thoát ngay sau make,
        trước khi chạy chương trình khác.
      </p>
      <CopyLine
        text={
          "make build\n$LASTEXITCODE\nif ($LASTEXITCODE -eq 0) { .\\hello.exe }"
        }
      />
      <Field
        {...{ data, save }}
        id="after"
        label="Lần 2 · Dán log sau khi sửa"
      />
      <LogCheck {...{ data, save }} />
      <details>
        <summary>Vì sao build lỗi mà hello.exe vẫn chạy được?</summary>
        <Binary />
      </details>
      <Hints
        tips={[
          "Tìm dòng go build . thực sự được gọi trong từng lần chạy.",
          "Nếu vet không phát hiện lỗi, kiểm tra đã lưu đúng main.go và giữ nguyên %s chưa.",
          "File .exe có thể còn từ lần trước. Dựa vào thứ tự lệnh và mã thoát để xác định lần build này.",
        ]}
      />
      <Field
        {...{ data, save }}
        id="reason"
        label="Giải thích vì sao hai log khác nhau và điều gì xảy ra với binary cũ."
      />
    </>
  );
}
export function Field({
  data,
  save,
  id,
  label,
}: Props & { id: string; label: string }) {
  return (
    <label className="field">
      {label}
      <textarea
        rows={4}
        value={data[id] || ""}
        onChange={(e) => save(id, e.target.value)}
        placeholder="Ghi lại kết quả của bạn…"
      />
    </label>
  );
}
function LogCheck({ data }: Props) {
  const [check, C] = useState(false);
  const a = data.before || "",
    b = data.after || "";
  const vet = /^\s*go vet \.\s*$/m,
    build = /^\s*go build \.\s*$/m;
  const first =
    a.search(vet) >= 0 &&
    a.search(/Printf|format|reads arg/i) > a.search(vet) &&
    !build.test(a) &&
    /^\s*[1-9]\d*\s*$/m.test(a);
  const next =
    vet.test(b) &&
    b.search(build) > b.search(vet) &&
    b.search(/^\s*0\s*$/m) > b.search(build);
  return (
    <>
      <button className="outline" onClick={() => C(!check)}>
        <Terminal /> {check ? "Ẩn đối chiếu" : "Đối chiếu log"}
      </button>
      {check && (
        <div className="note">
          Lần 1 ·{" "}
          {first
            ? "Khớp mẫu lỗi vet."
            : "Cần có dòng go vet ., lỗi định dạng và mã khác 0, không có dòng go build ."}
          <br />
          Lần 2 ·{" "}
          {next
            ? "Khớp thứ tự thành công."
            : "Tìm go vet . trước go build . và mã 0."}
          <p>Chỉ kiểm tra văn bản đã dán. Log tùy chỉnh có thể khác mẫu.</p>
        </div>
      )}
    </>
  );
}
export function Clean(p: Props) {
  const code = p.data.draft ?? makefile;
  const [shown, S] = useState(false);
  const rule = /^clean\s*:[^\n]*\n\t\S/m.test(code),
    phony = /^\.PHONY\s*:.*\bclean\b/m.test(code);
  return (
    <>
      <h2>Thêm target clean</h2>
      <p>
        Trong file ban đầu, tên tác vụ là <code>clear</code>. Bài tập 2 trang 14
        yêu cầu gọi được <code>make clean</code>. Tự sửa bản nháp để dọn binary,
        giữ mã nguồn và tránh xung đột với file trùng tên.
      </p>
      <CopyLine text="go help clean" />
      <p>
        Trình soạn thảo dùng Tab để thụt lề. Nhấn Esc rồi Tab để rời editor.
        Thay đổi chỉ lưu trong trình duyệt.
      </p>
      <CodeMirror
        value={code}
        theme={oneDark}
        extensions={[indentUnit.of("\t")]}
        onChange={(s) => p.save("draft", s)}
      />
      <div className="actions">
        <button className="primary" onClick={() => S(!shown)}>
          Kiểm tra cấu trúc
        </button>
        <button
          className="outline"
          onClick={() => {
            if (confirm("Thay bản nháp bằng file ban đầu?"))
              p.save("draft", makefile);
          }}
        >
          Khôi phục
        </button>
      </div>
      {shown && (
        <div className="note">
          {rule
            ? "Có rule clean với recipe bắt đầu bằng Tab."
            : "Kiểm tra tên clean và Tab đầu dòng lệnh."}
          <br />
          {phony ? "Đã khai báo phony." : "Kiểm tra danh sách .PHONY."}
          <p>
            Kiểm tra cú pháp cơ bản. Chỉ kết quả trên máy mới xác nhận lệnh dọn
            đúng.
          </p>
        </div>
      )}
      <Hints
        tips={[
          "Đọc rule clear và xem lệnh đó xử lý loại file nào.",
          "Tên trước dấu hai chấm phải khớp với tên gọi từ terminal.",
          "Để luôn chạy khi có file tên clean, thêm tên tác vụ vào danh sách .PHONY. Dòng lệnh phải mở đầu bằng Tab thật.",
        ]}
      />
      <h3>Thử trên máy</h3>
      <p>
        Đưa phần bạn vừa sửa vào Makefile trong bản sao lab, đọc lại lệnh dọn
        rồi chạy từng bước. Dừng nếu build đầu tiên lỗi.
      </p>
      <CopyLine
        text={
          "make build\nTest-Path .\\hello.exe\nmake clean\n$LASTEXITCODE\nTest-Path .\\hello.exe\nGet-Item main.go, go.mod, Makefile\nmake build\n.\\hello.exe"
        }
      />
      <p>
        Điều kiện đạt lần lượt là có binary, clean trả 0, binary biến mất, ba
        file nguồn vẫn còn, build lại và chạy được.
      </p>
      <Field
        {...p}
        id="cleanLog"
        label="Log clean, kết quả kiểm tra file và lần build lại"
      />
    </>
  );
}
export function Quiz({
  data,
  save,
  questions = qs,
  review = rev,
  input = false,
  project = false,
}: Props & {
  questions?: typeof qs;
  review?: string[][];
  input?: boolean;
  project?: boolean;
}) {
  const [i, I] = useState(0);
  const q = questions[i],
    key = "q" + i,
    a = data[key],
    conf = data[key + "c"],
    sent = data[key + "s"] === "1";
  return (
    <>
      <h2>Kiểm tra kiến thức</h2>
      <div className="actions">
        {questions.map((q, j) => (
          <button
            key={j}
            className={j === i ? "primary" : "outline"}
            onClick={() => I(j)}
          >
            {j + 1}
            {data["q" + j + "s"] === "1" &&
              (Number(data["q" + j]) === q.correct ? " ✓" : " ×")}
          </button>
        ))}
      </div>
      <h3>{q.q}</h3>
      {q.a.map((t, n) => (
        <button
          className={
            "answer " + (a !== "" && Number(a) === n ? "selected" : "")
          }
          disabled={sent}
          key={t}
          onClick={() => save(key, String(n))}
        >
          {"ABC"[n]} · {t}
        </button>
      ))}
      <p>Mức tự tin</p>
      <div className="actions">
        {["Đang đoán", "Chưa chắc", "Chắc chắn"].map((t) => (
          <button
            key={t}
            className={conf === t ? "primary" : "outline"}
            disabled={sent}
            onClick={() => save(key + "c", t)}
          >
            {t}
          </button>
        ))}
      </div>
      {sent ? (
        <>
          <div className="note">
            <b>{Number(a) === q.correct ? "Chính xác. " : "Cần xem lại. "}</b>
            {q.why}
          </div>
          <button
            className="outline"
            onClick={() => {
              save(key + "s", "");
              save(key, "");
              save(key + "c", "");
            }}
          >
            Thử lại
          </button>
        </>
      ) : (
        <button
          className="primary"
          disabled={!conf || !a}
          onClick={() => save(key + "s", "1")}
        >
          <Check />
          Kiểm tra
        </button>
      )}
      {sent && i < questions.length - 1 && (
        <button onClick={() => I(i + 1)}>
          Câu tiếp <ChevronRight />
        </button>
      )}
      <h3>Rà soát cuối bài</h3>
      <p>
        {
          questions.filter(
            (q, j) =>
              data["q" + j + "s"] === "1" &&
              Number(data["q" + j]) === q.correct,
          ).length
        }
        /{questions.length} câu đúng.{" "}
        {input ? (
          "Hãy kiểm tra chương trình bằng bộ test ở mục Nghiệm thu."
        ) : (
          <>
            Bài 1 Playground đã chủ động bỏ qua. Bài 2 cần log clean. Bài 3 dùng
            lại bằng chứng fmt và build ở bài 1.2. Đối chiếu thêm phần IDE trang
            8–10 nếu chưa học.
          </>
        )}
      </p>
      <div className="note">
        <b>Bằng chứng đã nhập</b>
        {(input
          ? [
              ["predict", "Dự đoán mini lab"],
              ["observe", project ? "Log mini lab" : "Log Scanner"],
              ["draft", "Bản nháp"],
              ["tests", "Kết quả test"],
              ["debug", project ? "Chẩn đoán lỗi" : "Giải thích EOF"],
            ]
          : [
              ["before", "Log lỗi vet"],
              ["after", "Log sau khi sửa"],
              ["reason", "Giải thích chuỗi build"],
              ["cleanLog", "Kết quả clean"],
              ["compat", "Tình huống cập nhật"],
            ]
        ).map(([k, t]) => (
          <p key={k}>
            {t} · {data[k]?.trim() ? "Đã ghi" : "Chưa ghi"}
          </p>
        ))}
        <small>Chưa xác minh nội dung</small>
      </div>
      <Field
        data={data}
        save={save}
        id="summary"
        label="Bạn tự làm được gì? Ghi đường dẫn, phần dùng gợi ý và phần chưa chạy."
      />
      <h3>{input ? "Tự ôn sau bài" : "Ôn nhanh 1.1 và 1.2"}</h3>
      {review.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </>
  );
}
