import { useEffect, useMemo, useRef, useState } from "react";
import CodeMirror, { EditorView } from "@uiw/react-codemirror";
import { go } from "@codemirror/lang-go";
import { startCompletion } from "@codemirror/autocomplete";
import { oneDark } from "@codemirror/theme-one-dark";
import { Play } from "lucide-react";
import type { Props } from "../Lab";
import { indentUnit } from "@codemirror/language";
import { enabled, origin, startCommand } from "../sync";

export const emptyMain = "package main\n\nfunc main() {\n\t// TODO\n}\n";
type Mode = "run" | "test" | "make" | "plan" | "clean";
const buttons: Record<Mode, string> = {
  run: "Chạy trên máy này",
  test: "Chạy test",
  make: "make build",
  plan: "make -n build",
  clean: "Build → clean → build",
};
const labels = {
  ok: "Chạy thành công",
  "build-error": "Lỗi biên dịch",
  "runtime-error": "Chương trình kết thúc với lỗi",
  "make-error": "Make báo lỗi",
  "test-error": "Test báo lỗi",
  timeout: "Đã hết thời gian",
};
type Result = {
  status: keyof typeof labels;
  output: string;
  truncated: boolean;
};

type EditorProps = Props & {
  field: string;
  initial: string;
  name?: string;
  files?: Record<string, string>;
  modes?: Mode[];
  workspace?: boolean;
  input?: boolean;
  resultField?: string;
};
export function PracticeEditor({
  data,
  save,
  field,
  initial,
  name = "practice.go",
  files = {},
  modes = ["run"],
  workspace = false,
  input = false,
  resultField,
}: EditorProps) {
  const draft = data[field] ?? initial;
  const stored = data[field + ".files"];
  const extra = useMemo<Record<string, string>>(() => {
    if (!stored) return {};
    try {
      const value = JSON.parse(stored);
      if (
        value &&
        typeof value === "object" &&
        !Array.isArray(value) &&
        Object.values(value).every((v) => typeof v === "string")
      )
        return value;
    } catch {}
    return {};
  }, [stored]);
  const sources = { ...files, ...extra, [name]: draft };

  const [selected, select] = useState(name);
  const active = Object.hasOwn(sources, selected) ? selected : name;
  const extensions = useMemo(
    () => [
      ...(active.endsWith(".go") ? [go()] : []),
      indentUnit.of("\t"),
      EditorView.contentAttributes.of({ "aria-label": active }),
    ],
    [active],
  );
  const editor = useRef<EditorView | null>(null);
  const [filename, setFilename] = useState("");
  function edit(value: string) {
    if (active === name) save(field, value);
    else save(field + ".files", JSON.stringify({ ...extra, [active]: value }));
  }
  const request = useRef<AbortController | null>(null);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<Result>();
  const [problem, setProblem] = useState("");
  useEffect(() => () => request.current?.abort(), []);

  async function run(mode: Mode) {
    if (request.current) return;
    const controller = new AbortController();
    request.current = controller;
    setBusy(true);
    setProblem("");
    setResult(undefined);
    try {
      const response = await fetch("/api/run", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-GoLearn": "6.1" },
        body: JSON.stringify({
          files: {
            ...sources,
            [active]: editor.current?.state.doc.toString() ?? sources[active],
          },
          mode,
          stdin: data[field + ".stdin"] ?? "",
          args: (data[field + ".args"] ?? "").split("\n").filter(Boolean),
        }),
        signal: controller.signal,
      });
      if (response.status === 429) {
        setProblem(
          "Máy đang chạy một bài khác. Hãy thử lại khi lượt đó kết thúc.",
        );
      } else if (response.ok) {
        const outcome: Result = await response.json();
        setResult(outcome);
        if (resultField)
          save(
            resultField,
            outcome.status === "ok" && !outcome.truncated ? outcome.output : "",
          );
      } else {
        setProblem(
          "Không chạy được bài. Kiểm tra Go và terminal đang chạy GoLearn.",
        );
      }
    } catch {
      if (!controller.signal.aborted)
        setProblem(`Mất kết nối với GoLearn. Hãy chạy lại ${startCommand}.`);
    } finally {
      request.current = null;
      setBusy(false);
    }
  }

  return (
    <div className="practice-editor">
      {Object.keys(sources).length === 1 ? (
        <strong>{name}</strong>
      ) : (
        <div className="actions">
          {Object.keys(sources).map((file) => (
            <button
              key={file}
              aria-pressed={active === file}
              onClick={() => select(file)}
            >
              {file}
            </button>
          ))}
        </div>
      )}
      {workspace && (
        <details>
          <summary>Quản lý file</summary>
          <label>
            Tên file{" "}
            <input
              value={filename}
              placeholder="helper.go"
              onChange={(e) => setFilename(e.target.value)}
            />
          </label>
          <button
            onClick={() => {
              if (
                !/^[\w.-]+(?:\/[\w.-]+)*$/.test(filename) ||
                filename.split("/").some((p) => p === "." || p === "..") ||
                Object.hasOwn(sources, filename)
              ) {
                setProblem("Chọn tên file mới trong thư mục bài.");
                return;
              }
              save(
                field + ".files",
                JSON.stringify({ ...extra, [filename]: "" }),
              );
              select(filename);
              setFilename("");
              setProblem("");
            }}
          >
            Thêm file
          </button>
          {Object.hasOwn(extra, active) && !Object.hasOwn(files, active) && (
            <button
              onClick={() => {
                const next = { ...extra };
                delete next[active];
                save(field + ".files", JSON.stringify(next));
                select(name);
              }}
            >
              Xóa {active}
            </button>
          )}
        </details>
      )}
      <CodeMirror
        key={active}
        value={sources[active]}
        theme={oneDark}
        extensions={extensions}
        minHeight="14rem"
        maxHeight="32rem"
        onChange={edit}
        onCreateEditor={(view) => {
          editor.current = view;
        }}
      />
      {input && (
        <details>
          <summary>Đầu vào và đối số CLI</summary>
          <label className="field">
            stdin · hết văn bản là EOF
            <textarea
              value={data[field + ".stdin"] ?? ""}
              onChange={(e) => save(field + ".stdin", e.target.value)}
            />
          </label>
          <label className="field">
            Đối số · mỗi dòng một đối số
            <textarea
              value={data[field + ".args"] ?? ""}
              onChange={(e) => save(field + ".args", e.target.value)}
            />
          </label>
        </details>
      )}
      <div className="actions">
        {modes.map((mode) => (
          <button
            key={mode}
            className="primary"
            disabled={!enabled || busy}
            onClick={() => run(mode)}
          >
            <Play /> {busy ? "Đang chạy…" : buttons[mode]}
          </button>
        ))}
        <button
          className="outline"
          onClick={() => {
            if (editor.current) {
              editor.current.focus();
              startCompletion(editor.current);
            }
          }}
        >
          Gợi ý code
        </button>
      </div>
      <small>
        {enabled
          ? "Mỗi lượt chạy dùng thư mục tạm trên máy bạn."
          : `Mở GoLearn bằng ${startCommand} để chạy với Go trên máy bạn.`}{" "}
        {!enabled && (
          <a href={origin + "/" + location.hash}>Mở bài trên máy này</a>
        )}{" "}
        {active.endsWith(".go") && "Nhấn Ctrl + Space để mở gợi ý Go."}
      </small>
      <div role="status">
        {problem}
        {result && (
          <>
            <h3>{labels[result.status]}</h3>
            <pre>{result.output || "(Không có đầu ra)"}</pre>
            {result.truncated && <small>Chỉ hiển thị 64 KiB đầu tiên.</small>}
          </>
        )}
      </div>
    </div>
  );
}
