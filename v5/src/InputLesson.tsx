import { useState } from "react";
import {
  ArrowRight,
  Terminal,
  RefreshCw,
  CornerDownLeft,
  ArrowDown,
} from "lucide-react";
import { Quiz, type Props } from "./Lab";
import { Mini, Challenge, Acceptance } from "./InputPractice";

export const inputSteps = [
  "Nhận tên từ bàn phím",
  "Mô phỏng Scanner",
  "Mini lab · Đọc dòng",
  "Thử thách · Hello CLI",
  "Nghiệm thu",
  "Tự đánh giá",
];
export const inputIntro = [
  "Viết CLI chào đúng họ tên, hỏi lại khi nhập trắng và dừng khi hết dữ liệu.",
  "Gửi từng dòng vào stdin. Theo dõi kết quả đọc và quyết định tiếp theo của chương trình.",
  "Tự kiểm tra sự khác biệt giữa nhấn Enter và đóng luồng nhập.",
  "Ghép phần đọc, kiểm tra tên và tạo lời chào. Chương trình chỉ chào một lần.",
  "Chạy thử bằng bàn phím rồi kiểm tra tám tình huống với stdin được cấp sẵn.",
  "Giải thích cách vòng lặp kết thúc và kiểm tra lại các tình huống dễ nhầm.",
];
const questions = [
  {
    q: "Bạn gõ An Bình rồi nhấn Enter. Scanner dùng ScanLines. Text() trả gì sau lần Scan() thành công?",
    a: ["An", "An Bình", "An Bình kèm ký tự xuống dòng"],
    correct: 1,
    why: "ScanLines lấy cả dòng và bỏ ký tự kết thúc dòng. Tách theo từ mới dừng ở khoảng trắng giữa tên.",
  },
  {
    q: "Bạn chỉ nhấn Enter. Điều gì xảy ra ở lần Scan() đó?",
    a: [
      "true, Text() là chuỗi rỗng",
      "false, Err() là nil",
      "false, Err() khác nil",
    ],
    correct: 0,
    why: "Enter kết thúc một dòng có độ dài 0. Vẫn có một dòng để xử lý, nên cần báo tên rỗng và đọc lại.",
  },
  {
    q: "File đầu vào chứa đúng ba chữ Lan, không có dấu xuống dòng. Lần đọc đầu trả gì?",
    a: ["false vì đã hết file", "true với chuỗi rỗng", "true với Lan"],
    correct: 2,
    why: "ScanLines vẫn trả phần dữ liệu cuối còn lại. Nếu đọc thêm một lần mới nhận false và Err() bằng nil.",
  },
  {
    q: "Luồng đã đóng bình thường và không còn dữ liệu. Vì sao vòng lặp có thể in lời nhắc mãi?",
    a: [
      "TrimSpace xóa ký tự xuống dòng",
      "Bạn tiếp tục lặp khi Scan() trả false",
      "Text() tự đọc lại tên trước",
    ],
    correct: 1,
    why: "EOF không cung cấp thêm dòng. Thử đọc tiếp ngay trên Scanner đó không tạo dữ liệu mới. Chỉ lặp khi có một dòng nhưng tên trống.",
  },
  {
    q: "Scan() trả false và Err() khác nil. Chương trình nên làm gì?",
    a: [
      "Báo lỗi đọc rồi dừng",
      "Chào bằng chuỗi rỗng",
      "Coi như EOF bình thường",
    ],
    correct: 0,
    why: "Scanner bỏ qua io.EOF thông thường khi trả Err(). Lỗi khác nil là thông tin cần giữ để chẩn đoán.",
  },
];
const review = [
  [
    'Vì sao không thể chỉ kiểm tra tên == ""?',
    "Chuỗi rỗng có thể là zero value hoặc kết quả đọc một dòng trống. Hãy nhìn Scan() trước để biết có dòng hay không.",
  ],
  [
    "Muốn giữ hai dấu cách bên trong tên thì làm gì?",
    "TrimSpace chỉ bỏ khoảng trắng hai đầu. Không tách tên thành từng từ rồi ghép lại.",
  ],
  [
    "Vì sao tách hàm tạo lời chào?",
    "Có thể gọi hàm với tên bất kỳ và so sánh chuỗi trả về mà không phải nhập từ terminal.",
  ],
];
export function InputSources() {
  return (
    <>
      <h2>Nguồn học · V1.0</h2>
      <p>
        Learning Go, ấn bản 2 · Jon Bodner. Trang in trong sách, cộng 24 để tìm
        trang PDF.
      </p>
      <ul>
        <li>Ch. 2 · tr. 17–19, 25–33 · zero value, string và khai báo.</li>
        <li>Ch. 4 · tr. 71–75 · if, for, break, continue.</li>
        <li>Ch. 5 · tr. 93–99 · tham số và giá trị trả về.</li>
        <li>Ch. 9 · tr. 203–205 · kiểm tra lỗi.</li>
      </ul>
      <p>API bổ sung cho lab</p>
      {[
        "bufio#Scanner",
        "bufio#ScanLines",
        "os#Stdin",
        "strings#TrimSpace",
        "fmt#Print",
      ].map((k) => (
        <p key={k}>
          <a href={"https://pkg.go.dev/" + k} target="_blank" rel="noreferrer">
            {k.replace("#", ".")}
          </a>
        </p>
      ))}
    </>
  );
}
function Overview({ go }: { go: (i: number) => void }) {
  const [example, E] = useState(0);
  return (
    <>
      <div className="exampleTitle">
        <h2>Thành phẩm</h2>
        <div className="seg">
          {["Họ tên", "Nhập lại", "Hết dữ liệu"].map((s, i) => (
            <button
              key={s}
              className={i === example ? "on" : ""}
              onClick={() => E(i)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      <div className="console">
        <div className="bar">
          <Terminal />
          hello.exe <small>MINH HỌA</small>
        </div>
        <div className="printout" key={example}>
          {example === 1 && (
            <>
              Tên: <em>···</em>
              <br />
              <strong>Tên không được rỗng.</strong>
              <br />
            </>
          )}
          Tên:{" "}
          {example === 2 ? (
            <em>⟨EOF⟩</em>
          ) : (
            <>
              <em>An Bình</em>
              <br />
              <b>Xin chào, An Bình!</b>
            </>
          )}
        </div>
      </div>
      <p className="caption">
        {
          [
            "Chữ xanh nhạt là phần bạn gõ. Tên có nhiều từ vẫn nằm trên một dòng.",
            "Mỗi dấu · biểu diễn một dấu cách. Tên trắng khiến CLI hỏi lại.",
            "EOF là tín hiệu hết dữ liệu. Sau lời nhắc, chương trình thoát, không in chữ EOF.",
          ][example]
        }
      </p>
      <h2>Đọc cả dòng để giữ họ tên</h2>
      <p>
        Nếu từng dùng Java, hãy nghĩ đến <code>nextLine()</code> thay vì{" "}
        <code>next()</code>. Với Go, <code>bufio.NewScanner(os.Stdin)</code> tạo
        bộ đọc mặc định tách theo dòng. Mỗi lần <code>Scan()</code> thành công,{" "}
        <code>Text()</code> cho bạn dòng vừa đọc, bỏ dấu xuống dòng.
      </p>
      <div className="picture">
        <b>Cùng nhập “An Bình” rồi nhấn Enter</b>
        <div className="tokens">
          <span>Đọc một từ</span>
          <code>An</code>
          <span>Đọc một dòng</span>
          <code>An Bình</code>
        </div>
        <p>
          Với biến string, fmt.Scan dừng ở khoảng trắng. Scanner dùng ScanLines
          giữ phần “Bình”.
        </p>
      </div>
      <h3>Dòng rỗng hay đã hết dữ liệu?</h3>
      <p>
        Nhấn Enter vẫn tạo một dòng, nên Scan trả true dù Text trả{" "}
        <code>""</code>. Kiểm tra <code>strings.TrimSpace</code> để nhận ra cả
        tên chỉ có dấu cách. Hàm này giữ nguyên khoảng trắng bên trong tên.
      </p>
      <p>
        Khi Scan trả false, hãy xem <code>Err()</code>. Giá trị <code>nil</code>{" "}
        nghĩa là đã hết dữ liệu bình thường (EOF). Nếu có lỗi, hãy báo lỗi rồi
        dừng.
      </p>
      <details>
        <summary>Nếu dòng cuối thiếu Enter thì sao?</summary>
        <p>
          Ví dụ file chỉ chứa chữ Lan. Khi gặp EOF, ScanLines trả nốt “Lan” cho
          lần đọc hiện tại. Nếu đọc tiếp, Scan mới trả false. Với terminal còn
          mở, Scan có thể chờ cho đến khi có dấu xuống dòng hoặc luồng đóng.
        </p>
      </details>
      <details>
        <summary>Ôn nhanh · string, var và :=</summary>
        <p>
          <code>var name string</code> tạo biến có giá trị ban đầu là{" "}
          <code>""</code>. Trong thân hàm, <code>line := scanner.Text()</code>{" "}
          khai báo biến mới và suy ra kiểu string. Để gán lại biến đã có trong
          cùng phạm vi, dùng <code>=</code>.
        </p>
        <p>
          Giá trị rỗng không cho biết việc đọc có thành công. Đó là lý do cần
          giữ kết quả bool của Scan.
        </p>
      </details>
      <button className="primary" onClick={() => go(1)}>
        Thử từng dòng <ArrowRight />
      </button>
    </>
  );
}
type Event = "line" | "eof" | "error" | "last";
function read(kind: Event, raw: string) {
  const ok = kind === "line" || kind === "last";
  const clean = raw.replace(/^\p{White_Space}+|\p{White_Space}+$/gu, "");
  const again = ok && !clean;
  const failure = kind === "error";
  return {
    ok,
    again,
    raw,
    kind,
    clean,
    failure,
    action: again
      ? "Hỏi lại"
      : failure
        ? "Báo lỗi và dừng"
        : ok
          ? "Chào và dừng"
          : "Dừng bình thường",
    output: again
      ? "Tên không được rỗng."
      : failure
        ? "Lỗi đọc dữ liệu."
        : ok
          ? "Xin chào, " + clean + "!"
          : "",
  };
}
function Scanner() {
  const [raw, R] = useState("  An  Bình  "),
    [history, H] = useState<ReturnType<typeof read>[]>([]);
  const last = history.at(-1),
    done = !!last && !last.again;
  function send(k: Event, line = raw) {
    if (done) return;
    const item = read(k, line);
    H([
      ...history,
      item,
      ...(k === "last" && item.again ? [read("eof", "")] : []),
    ]);
    R("");
  }
  return (
    <>
      <div className="console">
        <div className="bar">
          <Terminal />
          stdin · hello.exe
          <button
            onClick={() => {
              H([]);
              R("");
            }}
          >
            <RefreshCw />
            Đặt lại
          </button>
        </div>
        <div className="printout" aria-live="polite">
          {history.map((r, i) => (
            <div key={i}>
              Tên:{" "}
              <em>
                {r.ok
                  ? JSON.stringify(r.raw)
                  : r.failure
                    ? "⟨Lỗi đọc⟩"
                    : "⟨EOF⟩"}
              </em>
              {r.output && (
                <div className={r.again || r.failure ? "warn" : "good"}>
                  {r.output}
                </div>
              )}
            </div>
          ))}
          {!done && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send("line");
              }}
            >
              <label htmlFor="raw">Tên:</label>
              <input
                autoComplete="off"
                id="raw"
                value={raw}
                placeholder="Nhập tên hoặc để trống"
                onChange={(e) => R(e.target.value)}
              />
              <button>
                Gửi <CornerDownLeft />
              </button>
            </form>
          )}
          {done && (
            <button
              className="restart"
              onClick={() => {
                H([]);
                R("");
              }}
            >
              Thử ca khác <RefreshCw />
            </button>
          )}
        </div>
      </div>
      <div className="actions examples">
        <button
          disabled={done}
          className="outline"
          onClick={() => send("line", "")}
        >
          Dòng rỗng
        </button>
        <button
          disabled={done}
          className="outline"
          onClick={() => send("line", "   ")}
        >
          Ba dấu cách
        </button>
        <button
          disabled={done}
          className="outline"
          onClick={() => send("eof", "")}
        >
          EOF ngay
        </button>
        <button
          disabled={done}
          className="outline"
          onClick={() => send("error", "")}
        >
          Lỗi đọc
        </button>
        <button
          disabled={done}
          className="outline"
          onClick={() => send("last", "Lan")}
        >
          Lan + EOF
        </button>
      </div>
      <p className="caption">
        Gửi tương ứng nhấn Enter. Các nút còn lại thay thế ô nhập bằng ca mẫu.
        Dấu nháy giúp nhìn thấy khoảng trắng.
      </p>
      <div className="picture scanner">
        <figcaption>
          Luồng xử lý {last ? "· lần đọc " + history.length : ""}
        </figcaption>
        {last ? (
          <div key={history.length} className="track" aria-live="polite">
            <code>Scan() → {String(last.ok)}</code>
            <ArrowDown />
            {last.ok ? (
              <>
                <code>Text() → {JSON.stringify(last.raw)}</code>
                <ArrowDown />
                <code>TrimSpace → {JSON.stringify(last.clean)}</code>
              </>
            ) : (
              <code>Err() → {last.failure ? "lỗi đọc" : "nil"}</code>
            )}
            <ArrowDown />
            <b>{last.action}</b>
          </div>
        ) : (
          <p>
            Thử dòng rỗng, sau đó gửi một tên. Quan sát bước nào khiến chương
            trình quay lại ô nhập.
          </p>
        )}
        {last && (
          <p>
            {last.kind === "last"
              ? "Dù thiếu dấu xuống dòng, ScanLines vẫn trả phần cuối có dữ liệu. CLI đã nhận tên nên dừng ngay."
              : last.again
                ? "Có dòng nhưng sau khi bỏ khoảng trắng hai đầu, tên rỗng. Vòng lặp tiếp tục."
                : last.ok
                  ? "TrimSpace chỉ bỏ khoảng trắng ở hai đầu, giữ nguyên khoảng trắng bên trong."
                  : last.failure
                    ? "Không có dòng mới. Cần báo lỗi thay vì lặp vô hạn."
                    : "Không còn dòng nào để đọc. Không gọi Text() hoặc hỏi lại."}
          </p>
        )}
      </div>
      <p className="caption">
        Mô phỏng trên trình duyệt cho dòng ngắn. Mini lab dùng Scanner thật trên
        máy.
      </p>
    </>
  );
}

export function InputLesson({
  step,
  go,
  ...p
}: Props & { step: number; go: (i: number) => void }) {
  switch (step) {
    case 0:
      return <Overview go={go} />;
    case 1:
      return <Scanner />;
    case 2:
      return <Mini {...p} />;
    case 3:
      return <Challenge {...p} />;
    case 4:
      return <Acceptance {...p} />;
    default:
      return <Quiz {...p} input questions={questions} review={review} />;
  }
}
