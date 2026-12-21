import { useState } from "react";
import { ArrowRight, FileCode2, Package } from "lucide-react";
export function Dependencies() {
  const [goal, choose] = useState("run");
  const all = ["vet", "build", "run"];
  const order = all.slice(0, all.indexOf(goal) + 1);
  return (
    <figure className="picture">
      <figcaption>Chọn đích để xem Make cần làm gì</figcaption>
      <div className="actions">
        {all.map((x) => (
          <button
            key={x}
            aria-pressed={goal === x}
            className="outline"
            onClick={() => choose(x)}
          >
            make {x}
          </button>
        ))}
      </div>
      {["1 · Tìm phụ thuộc", "2 · Chạy khi từng bước thành công"].map(
        (l, i) => (
          <div key={l}>
            <b>{l}</b>
            <div className="route" key={goal}>
              {(i ? order : [...order].reverse()).map((x, j) => (
                <div key={x} style={{ animationDelay: j * 240 + "ms" }}>
                  {j > 0 && <span>{i ? <ArrowRight /> : "cần"}</span>}
                  <code>{x}</code>
                </div>
              ))}
            </div>
          </div>
        ),
      )}
      <p>
        {goal === "vet"
          ? "vet không cần đích nào khác."
          : goal === "build"
            ? "run cần build. Chiều ngược lại không đúng, nên hello.exe chưa được chạy."
            : "Nếu vet lỗi, cả build và run đều bị chặn."}
      </p>
    </figure>
  );
}
export function Binary({ upgrade = false }: { upgrade?: boolean }) {
  const choices = upgrade
    ? ["Trước cập nhật", "Đổi Go", "Build lại"]
    : ["vet lỗi", "Sửa và build", "Dọn file"];
  const [index, set] = useState(0);
  const states = upgrade
    ? [
        ["Go A", "build", "Bản A", "Lần build đầu dùng bộ công cụ A."],
        [
          "Go B",
          "chưa build",
          "Bản A",
          "Đổi Go trên máy không ghi lại file đã phát hành.",
        ],
        [
          "Go B",
          "build",
          "Bản B",
          "Bản mới dùng runtime B. Muốn cập nhật máy đích, cần kiểm thử và thay bản đã phát hành.",
        ],
      ]
    : [
        [
          "Mã lỗi",
          "vet dừng",
          "Bản cũ",
          "go build chưa chạy. Nếu có hello.exe từ trước, chạy nó vẫn cho kết quả cũ.",
        ],
        [
          "Mã đã sửa",
          "build",
          "Bản mới",
          "Lần này vet thành công. go build tạo lại hello.exe từ mã đã sửa.",
        ],
        [
          "Mã đã sửa",
          "clean",
          "Đã xóa",
          "Mã nguồn vẫn còn. Muốn chạy lại, bạn phải build trước.",
        ],
      ];
  const [left, verb, right, hint] = states[index];
  return (
    <figure className="picture">
      <figcaption>
        {upgrade
          ? "Công cụ thay đổi, file nào thay đổi?"
          : "Giả sử thư mục đã có hello.exe từ lần trước"}
      </figcaption>
      <div className="actions">
        {choices.map((x, i) => (
          <button
            className="outline"
            key={x}
            aria-pressed={index === i}
            onClick={() => set(i)}
          >
            {x}
          </button>
        ))}
      </div>
      <div className="artifact" aria-live="polite">
        <div>
          <FileCode2 />
          {upgrade ? "Toolchain" : "main.go"}
          <b>{left}</b>
        </div>
        <span>
          {verb}
          <strong>
            {verb === "build" ? "⟶" : verb === "clean" ? "−" : "┄ × ┄"}
          </strong>
        </span>
        <div key={right}>
          <Package />
          hello.exe<b>{right}</b>
        </div>
      </div>
      <p>{hint}</p>
    </figure>
  );
}
