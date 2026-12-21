import { useState, useSyncExternalStore } from "react";
import {
  changedElsewhere,
  choose,
  enabled,
  startCommand,
  lastRoute,
  isStudied,
  manual,
  migrate,
  status,
  subscribe,
  version,
} from "./sync";
import { Check } from "lucide-react";
import type { Data } from "./Lab";
import { book, projects, units } from "./v6/course";
import "./sync.css";

const cards = [...units, ...book, ...projects];
function label(key: string) {
  const id = key.slice("golearn:v6:".length);
  return cards.find((x) => x.id === id)?.title ?? id;
}
function link(key: string) {
  const id = key.slice("golearn:v6:".length);
  return "#" + (projects.some((x) => x.id === id) ? "project-" : "") + id;
}
export function LessonStatus({
  id,
  fallback = null,
}: {
  id: string;
  fallback?: React.ReactNode;
}) {
  const studied = useSyncExternalStore(subscribe, () =>
    isStudied("golearn:v6:" + id),
  );
  return studied ? (
    <Check className="studied-tick" role="img" aria-label="Đã học">
      <title>Đã học</title>
    </Check>
  ) : (
    fallback
  );
}
export function Resume() {
  useSyncExternalStore(subscribe, version);
  const route = enabled && lastRoute();
  if (!route || route === "make")
    return (
      <>
        <div>
          <b>Điểm chuyển từ V5 · Bài 1.3 Makefile</b>
          <div>Thử chuỗi build trước và sau khi sửa Printf.</div>
        </div>
        <a href="#make">Tiếp tục lab →</a>
      </>
    );
  const id = route.replace(/^(chapter|project)-/, "");
  const key = "golearn:v6:" + id;
  const item = cards.find((x) => x.id === id);
  const data = status().current.Data?.[key];
  return (
    <>
      <div>
        <b>{item?.title ?? "Lab V5 · " + route}</b>
        <div>
          {item ? "Bước " + (Number(data?.step ?? 0) + 1) : "Bài gần nhất"}
        </div>
      </div>
      <a href={"#" + route}>Học tiếp →</a>
    </>
  );
}
export function SyncBar({ lesson }: { lesson?: string }) {
  useSyncExternalStore(subscribe, version);
  const [waiting, setWaiting] = useState(false);
  if (!enabled) {
    if (location.protocol !== "file:" || lesson) return null;
    return (
      <div className="syncbar">
        Bản offline · Chạy {startCommand} trước khi chuyển dữ liệu.
        <button onClick={migrate}>Chuyển bản nháp sang Auto Sync</button>
      </div>
    );
  }
  const { current, message, pending } = status();
  const conflict = current.Conflicts?.[0];
  const problem = message || current.Problem;
  const text =
    problem ||
    (conflict
      ? "Cần chọn bản giữ lại"
      : current.Busy || waiting
        ? "Đang đồng bộ…"
        : pending
          ? "Đã lưu trên trình duyệt"
          : current.Dirty
            ? "Đã lưu trên máy · Chờ gửi"
            : current.Last
              ? "Đã đồng bộ · " + new Date(current.Last).toLocaleString("vi-VN")
              : "Chưa đồng bộ");
  const due = Object.entries(current.Data ?? {}).filter(
    ([k, d]) =>
      k.startsWith("golearn:v6:") &&
      d.reviewAt &&
      Date.parse(d.reviewAt) <= Date.now(),
  );
  return (
    <div className="syncbar">
      <span
        aria-live="polite"
        className={problem || conflict ? "syncwarn" : ""}
      >
        V6.1 · {text}
      </span>
      <button
        disabled={waiting}
        onClick={async () => {
          setWaiting(true);
          try {
            await manual();
          } finally {
            setWaiting(false);
          }
        }}
      >
        Đồng bộ ngay
      </button>
      {lesson && changedElsewhere(lesson) && (
        <button onClick={() => location.reload()}>
          Có thay đổi · Tải lại bài
        </button>
      )}
      {due.length > 0 && (
        <details>
          <summary>Đến hạn ôn ({due.length})</summary>
          {due.map(([key]) => (
            <p key={key}>
              <a href={link(key)}>
                {label(key)}{" "}
                <LessonStatus id={key.slice("golearn:v6:".length)} />
              </a>
            </p>
          ))}
        </details>
      )}
      {conflict && (
        <div className="conflict">
          <b>
            {label(conflict.Key)} · {conflict.Field}
          </b>
          <p>
            Hai nơi sửa cùng một mục. Đồng bộ tạm dừng. Sao chép phần muốn kết
            hợp trước khi chọn bản giữ lại.
          </p>
          {conflict.Choices.map((v, i) => (
            <div key={i}>
              <pre>{v || "(để trống)"}</pre>
              <button
                onClick={() =>
                  choose(conflict, v).catch(() =>
                    alert("Bản đã thay đổi. Tải lại để kiểm tra."),
                  )
                }
              >
                Giữ bản {i + 1}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
export function ReviewPlan({
  data,
  save,
}: {
  data: Data;
  save: (k: string, v: string) => void;
}) {
  const days = [1, 3, 7, 14, 30];
  const index = Number(data.round ?? 0);
  const start = data.studied;
  function mark() {
    const date = start || new Date().toISOString();
    if (!start) save("studied", date);
    const next = start ? index + 1 : 0;
    save("round", String(next));
    const due = new Date(date);
    due.setDate(due.getDate() + days[next]);
    save("reviewAt", next < days.length ? due.toISOString() : "");
  }
  return (
    <section className="reviewplan">
      <b>Lịch ôn cá nhân</b>
      <p>
        {!start
          ? "Chỉ xác nhận sau khi đã tự thử."
          : data.reviewAt
            ? "Ôn lần " +
              (index + 1) +
              " vào " +
              new Date(data.reviewAt).toLocaleDateString("vi-VN")
            : "Đã ôn đủ 5 mốc."}{" "}
        Lịch trên web tách riêng hồ sơ học chính thức.
      </p>
      {(!start || data.reviewAt) && (
        <button className="outline" onClick={mark}>
          {start ? "Tôi đã ôn lại" : "Tôi đã học · Lên lịch ôn"}
        </button>
      )}
    </section>
  );
}
