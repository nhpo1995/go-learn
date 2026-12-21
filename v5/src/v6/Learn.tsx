import { useState } from "react";
import { Download, ArrowRight, ChevronRight } from "lucide-react";
import { Field, Hints, CopyLine, type Props } from "../Lab";
import {
  unit,
  chapter,
  project,
  prerequisites,
  review,
  href,
  target,
  type Unit,
} from "./course";
import { Mechanism } from "../Mechanism";
import inputTest from "../../hello_input_test.go?raw";

export function DownloadFile({ name, text }: { name: string; text: string }) {
  return (
    <a
      className="go-file"
      download={name}
      href={"data:text/plain;charset=utf-8," + encodeURIComponent(text)}
    >
      <Download /> {name}
    </a>
  );
}

function testSource(u: Unit) {
  return `package main

import (
    "context"
    "os/exec"
    "strings"
    "testing"
    "time"
)

// Runs only your local practice.go. Checks stdout, not the implementation.
func TestPractice(t *testing.T) {
    ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
    defer cancel()
    cmd := exec.CommandContext(ctx, "go", "run", "practice.go")
    var diag strings.Builder
    cmd.Stderr = &diag
    out, err := cmd.Output()
    if ctx.Err() != nil { t.Fatal(ctx.Err()) }
    if err != nil { t.Fatalf("%v: %s", err, diag.String()) }
    want := ${JSON.stringify(u.expected[1])}
    if got := strings.TrimSpace(string(out)); got != want {
        t.Errorf("got %q, want %q", got, want)
    }
}
`;
}
export function Links({ items }: { items: { id: string; title: string }[] }) {
  return (
    <div className="vlinks">
      {items.map((x) => (
        <a
          key={x.id}
          href={
            review && x.id.startsWith("k") ? "#chapter-" + x.id : href(x.id)
          }
        >
          {x.title}
          <ChevronRight />
        </a>
      ))}
    </div>
  );
}
function Flow({ u }: { u: Unit }) {
  const [count, set] = useState(u.flow.length);
  return (
    <figure className="diagram">
      <figcaption>
        Diễn biến · {count}/{u.flow.length}
      </figcaption>
      <ol aria-live="polite">
        {u.flow.slice(0, count).map((label, i) => (
          <li key={i}>{label}</li>
        ))}
      </ol>
      <button
        className="outline"
        onClick={() => set(count === u.flow.length ? 1 : count + 1)}
      >
        {count === u.flow.length ? "Xem từng bước" : "Bước tiếp"}
        <ArrowRight />
      </button>
    </figure>
  );
}
function Variant({ u }: { u: Unit }) {
  const [i, set] = useState(0);
  const id = (
    {
      "k2-5": "utility-0.1",
      "k3-3": "expense-0.2",
      "k13-3": "live-1.0",
    } as Record<string, string>
  )[u.id];
  if (!id) return null;
  return (
    <div className="diagram">
      {id !== "utility-0.1" && (
        <button className="outline" onClick={() => set(1 - i)}>
          {id === "expense-0.2" ? "Đổi giới hạn cap" : "Đổi số sự kiện"}
        </button>
      )}
      <Mechanism route={id} path={i} until={3} />
    </div>
  );
}
function QuizCard(
  p: Props & {
    id: string;
    q: string;
    choices: string[];
    answer: string;
    reason: string;
  },
) {
  const { data, save, id, q, choices, answer, reason } = p;
  const sent = data[id + "sent"] === "1";
  return (
    <section>
      <h3>{q}</h3>
      {choices.map((s, i) => (
        <button
          key={s}
          className={"answer " + (data[id] === s ? "selected" : "")}
          aria-pressed={data[id] === s}
          disabled={sent}
          onClick={() => save(id, s)}
        >
          {"ABC"[i]} · {s}
        </button>
      ))}
      <div className="actions">
        {["Đang đoán", "Chưa chắc", "Chắc chắn"].map((c) => (
          <button
            key={c}
            disabled={sent}
            aria-pressed={data[id + "conf"] === c}
            className={data[id + "conf"] === c ? "primary" : "outline"}
            onClick={() => save(id + "conf", c)}
          >
            {c}
          </button>
        ))}
      </div>
      {sent ? (
        <>
          <div className="note" role="status">
            <b>
              {data[id] === answer ? "Đúng. " : "Cần xem lại. "}
              {answer}
            </b>
            <p>{reason}</p>
          </div>
          <button
            onClick={() => {
              save(id + "sent", "");
              save(id, "");
              save(id + "conf", "");
            }}
          >
            Thử lại
          </button>
        </>
      ) : (
        <button
          className="primary"
          disabled={!data[id] || !data[id + "conf"]}
          onClick={() => save(id + "sent", "1")}
        >
          Kiểm tra
        </button>
      )}
    </section>
  );
}

const labs = import.meta.glob<string>("../../../phases/knowledge/labs/*.go", {
  query: "?raw",
  eager: true,
  import: "default",
});
export function Knowledge({ step, ...p }: Props & { step: number }) {
  const u = unit!,
    draft = p.data.draft ?? u.programs[0];
  const flipped = u.id.split("").reduce((n, x) => n + x.charCodeAt(0), 0) % 2;
  const options = [u.right, u.wrong];
  const trial = p.data.run?.trim();
  return (
    <>
      {step === 0 && (
        <>
          <p className="explain">{u.body}</p>
          <Flow u={u} />
          <Variant u={u} />
          <h2>Điều dễ nhầm</h2>
          <p>{u.edge}</p>
          <div className="note">
            Ứng dụng trong{" "}
            <a href={href(target!.id)}>
              {target!.project} {target!.version} · {target!.title}
            </a>
          </div>
          <details>
            <summary>
              Learning Go 2e · Chương {chapter?.chapter} · trang in{" "}
              {u.topics[0].split(" ")[0]}
            </summary>
            <ul>
              {u.topics.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <p>
              Trang PDF bằng trang in cộng 24. Ví dụ và biến thể do GoLearn bổ
              sung.
            </p>
          </details>
        </>
      )}
      {step === 1 && (
        <>
          <h2>Ví dụ cô lập</h2>
          <pre>{u.programs[0]}</pre>
          <p>
            Đặt file trong thư mục trống riêng cho bài này. Dùng Go 1.27 và
            PowerShell. Giữ nguyên tên tải xuống. Mỗi chương trình chỉ cô lập
            một hiện tượng.
          </p>
          <DownloadFile name="probe.go" text={u.programs[0]} />
          <Field
            {...p}
            id="predict"
            label="Dự đoán stdout và giải thích bước quyết định."
          />
          <CopyLine text="go run probe.go" />
          <Field {...p} id="run" label="Dán riêng stdout để đối chiếu." />
          {trial && (
            <div role="status" className="note">
              {trial === u.expected[0]
                ? "Khớp mẫu."
                : "Khác mẫu. Kiểm tra lại file và điều kiện ban đầu."}{" "}
              Trình duyệt chỉ so văn bản.
            </div>
          )}
          <details>
            <summary>Đối chiếu sau khi thử</summary>
            <pre>{u.expected[0]}</pre>
            <p>{u.trace}</p>
          </details>
          {u.extension && (
            <section>
              <h3>Kiểm chứng trực tiếp trên Go</h3>
              <p>{u.extension}</p>
              <DownloadFile
                name={u.id + "_test.go"}
                text={
                  labs["../../../phases/knowledge/labs/" + u.id + "_test.go"]
                }
              />
              <CopyLine
                text={"go test -v -count=1 -timeout 45s " + u.id + "_test.go"}
              />
              <Field
                {...p}
                id="extension"
                label="Ghi log từng nhánh, điều kiện thay đổi và kết quả thực tế."
              />
            </section>
          )}
        </>
      )}
      {step === 2 && (
        <>
          <h2>Sửa ví dụ bằng tay</h2>
          <p>{u.practice}</p>
          <div className="note">
            Test kiểm tra một lần chạy với stdout đích{" "}
            <code>{u.expected[1]}</code>. Giữ đúng định dạng, không in cứng kết
            quả. Các yêu cầu thử thêm và giải thích được tự đánh giá riêng.
          </div>
          <label className="field">
            practice.go
            <textarea
              className="goedit"
              spellCheck={false}
              rows={Math.max(10, draft.split("\n").length)}
              value={draft}
              onChange={(e) => p.save("draft", e.target.value)}
            />
          </label>
          <Hints tips={[u.flow.join(" → "), u.edge]} />
          <details>
            <summary>Khi kết quả khác dự đoán</summary>
            <p>{u.debug}</p>
          </details>
          <div className="actions">
            <DownloadFile name="practice.go" text={draft} />
            <DownloadFile name="practice_test.go" text={testSource(u)} />
          </div>
          <p>
            Đặt hai file cùng thư mục. Test gọi go run practice.go trên máy của
            bạn và so stdout. Nếu đã sửa file, tải lại bản mới và thay đúng file
            thử.
          </p>
          <CopyLine text="go test -v -count=1 -timeout 45s practice.go practice_test.go" />
          <Field
            {...p}
            id="logs"
            label="Ghi got, want, lần sửa và log thật. Với lỗi compile, ghi dòng gây lỗi."
          />
          <Field
            {...p}
            id="extra"
            label="Tự thay một đầu vào khác. Kết quả nào đổi và vì sao?"
          />
        </>
      )}
      {step === 3 && (
        <>
          <QuizCard
            {...p}
            id="check"
            q={u.question}
            choices={flipped ? options.reverse() : options}
            answer={u.right}
            reason={u.why}
          />
          <section>
            <h2>Thử tình huống mới</h2>
            <p>{u.caseText}</p>
            <Field
              {...p}
              id="transfer"
              label="Ghi dự đoán và lý do để mở phần đối chiếu. Bạn sẽ kiểm chứng bằng cách nào?"
            />
            {p.data.transfer?.trim() && (
              <details>
                <summary>Đối chiếu lập luận</summary>
                <p>{u.feedback}</p>
              </details>
            )}
          </section>
          <h2>Tự ôn</h2>
          <p>
            Chuyển bài khi bạn giải thích được kết quả, tự sửa được ví dụ và
            kiểm chứng được một ca khác. Nếu còn phải đoán, ghi lại bước chưa rõ
            để thử lại vào ngày mai.
          </p>
          <Field
            {...p}
            id="reflection"
            label="Giải thích không nhìn code. Bạn tự làm phần nào, dùng gợi ý ở đâu, còn gì chưa thử?"
          />
          <details>
            <summary>Ôn lại cơ chế</summary>
            <p>{u.flow.join(" → ")}</p>
            <p>{u.edge}</p>
          </details>
          <Links items={[chapter!]} />
        </>
      )}
    </>
  );
}
export function Synthesis({ step, ...p }: Props & { step: number }) {
  const r = review!;
  return (
    <>
      {step === 0 && (
        <>
          <p>{r.task}</p>
          <Links items={r.units} />
        </>
      )}
      {step === 1 && (
        <>
          <p>
            Đây là các nhiệm vụ diễn giải từ cuối chương. Đọc yêu cầu chi tiết
            trong sách ở trang đã ghi. Chạy trên fixture riêng, không xuất bản.
            Bài thay thế cần ghi phạm vi còn thiếu.
          </p>
          {r.items.map((t, i) => (
            <section key={t}>
              <h3>Bài {i + 1}</h3>
              <p>{t}</p>
              <Field
                {...p}
                id={"ex" + i}
                label="Đường dẫn, input, kỳ vọng, kết quả thật, mức hỗ trợ hoặc lý do chưa làm"
              />
            </section>
          ))}
        </>
      )}
      {step === 2 && (
        <>
          <h2>{r.question}</h2>
          <Field {...p} id="why" label="Đưa ra dự đoán và một phản ví dụ." />
          <details>
            <summary>Đối chiếu</summary>
            <p>{r.reason}</p>
          </details>
          <Field
            {...p}
            id="missing"
            label="Đề mục chưa nắm, ca chưa chạy và điều cần ôn. Không tự động đóng chương."
          />
        </>
      )}
    </>
  );
}
export function Product({ step, ...p }: Props & { step: number }) {
  const x = project!;
  const [mock, set] = useState(0);
  const list = (items: string[]) => (
    <ul>
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
  return (
    <>
      {step === 0 && (
        <>
          <p className="explain">{x.purpose}</p>
          <div className="note">{x.scope}</div>
          <h2>Kiến thức cần dùng</h2>
          <Links items={prerequisites(x.id)} />
          <p>{x.book}</p>
          <details>
            <summary>API và công cụ bổ sung · cần mạng</summary>
            {x.links.map(([t, url]) => (
              <p key={url + t}>
                <a href={url} target="_blank" rel="noreferrer">
                  {t}
                </a>
              </p>
            ))}
          </details>
          <h2>Thử trước khi ghép</h2>
          {list(x.lab)}
          <a href={"#" + x.route}>Mở phòng lab V5 và bản nháp cũ →</a>
        </>
      )}
      {step === 1 && (
        <>
          <div className="actions">
            {x.mockups.map(([label], i) => (
              <button
                className={i === mock ? "primary" : "outline"}
                aria-pressed={i === mock}
                key={label}
                onClick={() => set(i)}
              >
                {label}
              </button>
            ))}
          </div>
          <pre>{x.mockups[mock][1]}</pre>
          <small>MOCKUP · KẾT QUẢ MINH HỌA</small>
          <h2>Chức năng</h2>
          {list(x.build)}
          <h2>Giao diện và đầu ra</h2>
          {list(x.ui)}
          <h2>Ràng buộc</h2>
          <p>{x.scope}</p>
          <Hints
            tips={
              x.content
                ? [x.content.detail, x.content.tip]
                : x.route === "make"
                  ? [
                      "In kế hoạch bằng make -n build.",
                      "Quan sát mã thoát của vet trước khi tìm binary.",
                    ]
                  : [
                      "Thử tên có khoảng trắng.",
                      "Phân biệt dòng rỗng với Scan trả false.",
                    ]
            }
          />
          <Field
            {...p}
            id="plan"
            label="Tách input, output, điều kiện lỗi, cấu trúc code và thứ tự triển khai."
          />
        </>
      )}
      {step === 2 && (
        <>
          <div className="note">{x.scope}</div>
          <p>
            Dùng module dự án riêng. Chạy các ca bên dưới trên sản phẩm. Không
            dùng kết quả bài hàm nhỏ thay log tích hợp.
          </p>
          {x.route === "input" && (
            <>
              <DownloadFile name="hello_input_test.go" text={inputTest} />
              <p>
                Bộ test bổ sung dùng prompt “Tên: ” trước mỗi lượt đọc, kể cả
                lượt gặp EOF.
              </p>
            </>
          )}
          <CopyLine
            text={"go fmt ./...\ngo vet ./...\ngo test -count=1 ./..."}
          />
          {x.accept.map((t, i) => (
            <section key={t}>
              <h3>Ca {i + 1}</h3>
              <p>{t}</p>
              <Field
                {...p}
                id={"case" + i}
                label="Lệnh, dữ liệu, kết quả thực tế, sai khác và log kiểm tra lại"
              />
            </section>
          ))}
          <Field
            {...p}
            id="variant"
            label="Thêm một ca lỗi hoặc biên. Ghi phần chưa thử và giới hạn môi trường."
          />
        </>
      )}
      {step === 3 && (
        <>
          <h2>Review sản phẩm</h2>
          {[
            "Đường dẫn, cách chạy và ca chứng minh đúng yêu cầu.",
            "Trách nhiệm từng hàm, cách xử lý lỗi và bảo toàn dữ liệu.",
            "Tài nguyên nào cần dọn? Hành vi khi hủy hoặc nhập sai?",
            "Một cải tiến có thể đo lại. Ghi kết quả trước và sau, mức hỗ trợ.",
          ].map((label, i) => (
            <Field {...p} key={label} label={label} id={"review" + i} />
          ))}
          <h2>Ôn theo chương</h2>
          <Links
            items={Array.from(
              new Set(prerequisites(x.id).map((u) => u.id.split("-")[0])),
            ).map((k) => ({
              id: "review-" + k.slice(1),
              title: "Chương " + k.slice(1),
            }))}
          />
        </>
      )}
    </>
  );
}
