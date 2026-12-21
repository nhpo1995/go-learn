import { Mechanism } from "./Mechanism";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { PracticeEditor } from "./v6/PracticeEditor";
import { CopyLine, Field, Hints, Quiz, type Props } from "./Lab";
import { catalog, chapters, current as unit, testFile } from "./catalog";
import "./project.css";

const d = unit.content;
export const projectSteps = [
  "Đích đến",
  "Cơ chế",
  "Mini lab",
  "Thử thách",
  "Nghiệm thu",
  "Tự đánh giá",
];
export const projectIntro = [
  unit.purpose,
  "Theo dõi một thay đổi từ đầu vào đến kết quả.",
  "Ghi dự đoán trước khi chạy hai phiên bản trong module thử riêng.",
  "Tách một quy tắc để kiểm thử, sau đó tích hợp vào sản phẩm.",
  "Kiểm tra hàm riêng trước, rồi chạy từng ca của phiên bản trên dữ liệu thử.",
  "Thử một tình huống khác và ghi lại phần còn vướng.",
];
function Choice({
  labels,
  index,
  set,
}: {
  labels: string[];
  index: number;
  set: (i: number) => void;
}) {
  return (
    <div className="actions">
      {labels.map((label, i) => (
        <button
          key={label}
          className={i === index ? "primary" : "outline"}
          aria-pressed={i === index}
          onClick={() => set(i)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
function Examples() {
  const [i, set] = useState(0);
  return (
    <>
      <Choice labels={unit.mockups.map((m) => m[0])} index={i} set={set} />
      <pre className="console" aria-live="polite">
        {unit.mockups[i][1]}
      </pre>
    </>
  );
}
function Diagram() {
  const [path, set] = useState(0);
  const [until, show] = useState(3);
  return (
    <section className="trace">
      <small>MÔ PHỎNG · ĐỔI ĐIỀU KIỆN</small>
      <Choice
        labels={d.paths.map((p) => p[0])}
        index={path}
        set={(i) => {
          set(i);
          show(3);
        }}
      />
      <ol aria-live="polite">
        {d.paths[path].slice(1, until + 1).map((s, i) => (
          <li key={i}>
            <small>0{i + 1}</small>
            {s}
          </li>
        ))}
      </ol>
      <Mechanism path={path} until={until} />
      <button
        className="outline"
        onClick={() => show(until === 3 ? 1 : until + 1)}
      >
        {until === 3 ? "Xem từng bước" : "Bước tiếp"}
        <ArrowRight />
      </button>
    </section>
  );
}
function List({ items }: { items: string[] }) {
  return (
    <ul>
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}
export function Sources() {
  return (
    <>
      <h2>Learning Go · 2e</h2>
      <p>{unit.book}</p>
      <p>
        Trang in + 24 = trang PDF. Tình huống và bài lập trình do GoLearn bổ
        sung.
      </p>
      <h3>Tài liệu bổ sung · cần mạng</h3>
      <ul>
        {unit.links.map(([label, url]) => (
          <li key={url + label}>
            <a href={url} target="_blank" rel="noreferrer">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
function Lab(p: Props) {
  const [i, set] = useState(0);
  return (
    <>
      <Choice labels={["Bản A", "Bản B"]} index={i} set={set} />
      <Field
        {...p}
        id="predict"
        label="Dự đoán stdout của A và B. Biểu thức nào làm kết quả đổi?"
      />
      <PracticeEditor
        key={i}
        {...p}
        field={"probe" + i}
        initial={d.programs[i]}
        name={"probe" + i + ".go"}
        resultField={"stdout" + i}
      />
      <Field
        {...p}
        id={"stdout" + i}
        label={"Kết quả bản " + (i ? "B" : "A") + " để so sánh"}
      />
      {p.data["stdout" + i]?.trim() && (
        <p className="note" role="status">
          {p.data["stdout" + i].replaceAll("\r", "").trimEnd() === d.outputs[i]
            ? "Khớp stdout mẫu."
            : "Khác mẫu. Kiểm tra file đang chạy, thứ tự dòng và ký tự thừa."}{" "}
          So với kết quả mẫu của bài.
        </p>
      )}
      <Field
        {...p}
        id="observe"
        label="So sánh hai log và giải thích khác biệt."
      />
      <details key={i}>
        <summary>Đối chiếu stdout bản {i ? "B" : "A"}</summary>
        <pre className="console">{d.outputs[i]}</pre>
        <p>{d.rule}</p>
      </details>
      <h2>Thử trong dự án</h2>
      <p>
        {unit.scope} Mỗi lượt chọn một việc. Dừng khi quan sát được khác biệt
        hoặc gặp lỗi cần cô lập.
      </p>
      <List items={unit.lab} />
      <h3>Cách dựng ca thử</h3>
      <p>{d.experiment}</p>
      <p className="note">{d.tip}</p>
      <Field
        {...p}
        id="debug"
        label="Ghi input, dấu hiệu lỗi, nguyên nhân và lần chạy sau khi sửa."
      />
    </>
  );
}
function Challenge(p: Props) {
  const starter = `package main\n\nfunc ${d.signature} {\n\t// TODO: xử lý cả ca biên\n\tpanic("TODO")\n}\n`;
  const draft = p.data.draft ?? starter;
  return (
    <>
      <h2>
        {unit.version} · {unit.title}
      </h2>
      <p>{unit.scope}</p>
      <List items={unit.build} />
      <Examples />
      <h2>Bài nhỏ · {d.signature.split("(")[0]}</h2>
      <p>
        {d.spec} Đây là quy ước cho bài kiểm thử riêng. Khi ghép vào dự án bạn
        có thể đổi chữ ký.
      </p>
      <pre className="console">
        {d.cases
          .slice(0, 2)
          .map(([arg, want]) => arg + " → " + want)
          .join("\n")}
      </pre>
      <PracticeEditor
        {...p}
        name="answer.go"
        field="draft"
        initial={draft}
        files={{ "check_test.go": testFile(d) }}
        modes={["test"]}
      />
      <Hints tips={[d.detail, d.tip]} />
      <h2>Tích hợp và hiển thị</h2>
      <List items={unit.ui} />
      <p>
        Tách code sản phẩm khỏi module thử. Chạy lại các ca cũ trước khi thay
        đổi tiếp.
      </p>
    </>
  );
}
function Acceptance(p: Props) {
  return (
    <>
      <h2>Kiểm tra hàm · {d.cases.length} ca</h2>
      <p>
        Chạy bộ test với bản nháp ở bước Thử thách. Mỗi ca kiểm tra hàm{" "}
        {d.signature.split("(")[0]}.
      </p>
      <PracticeEditor
        {...p}
        field="draft"
        name="answer.go"
        initial={`package main\nfunc ${d.signature} { panic("TODO") }\n`}
        files={{ "check_test.go": testFile(d) }}
        modes={["test"]}
      />
      <details>
        <summary>
          Tra số ca khi gặp FAIL · got là thực tế, want là kỳ vọng
        </summary>
        <ol>
          {d.cases.map(([arg, want]) => (
            <li key={arg}>
              <code>
                {arg} → {want}
              </code>
            </li>
          ))}
        </ol>
      </details>
      <h2>Kiểm tra sản phẩm</h2>
      <a href={"#project-" + unit.route}>
        Mở đề dự án và editor ở bước Nghiệm thu
      </a>
      <p>
        Chuyển sang module dự án. Dùng fixture riêng, ghi kết quả từng ca. Nếu
        thiếu công cụ hoặc hệ điều hành đích, ghi rõ phần chưa thử.
      </p>
      <CopyLine text={"go fmt ./...\ngo vet ./...\ngo test ./..."} />
      {unit.accept.map((item, i) => (
        <Field key={item} {...p} id={"case" + i} label={i + 1 + ". " + item} />
      ))}
      <Field
        {...p}
        id="tests"
        label="Log test hàm, đường dẫn dự án và một ca tự thay đổi ngoài ví dụ"
      />
    </>
  );
}
function Review(p: Props) {
  const next = catalog[catalog.indexOf(unit) + 1];
  const position = catalog.indexOf(unit) % 3;
  const a = d.answers.slice(1);
  a.splice(position, 0, d.answers[0]);
  const nextPosition = (position + 2) % 3;
  const choices = d.transfer.answers.slice(1);
  choices.splice(nextPosition, 0, d.transfer.answers[0]);
  const questions = [
    { q: d.question, a, correct: position, why: d.why },
    {
      q: d.transfer.question,
      a: choices,
      correct: nextPosition,
      why: d.transfer.why,
    },
  ];
  const check = chapters.filter(
    (c) => c.stage === unit.stage || unit.route === "release-1.0",
  );
  return (
    <>
      <Quiz
        {...p}
        project
        input
        questions={questions}
        review={[
          [d.title, d.rule],
          [d.transfer.question, d.transfer.why],
        ]}
      />
      {check.length > 0 && (
        <>
          <h2>Đối chiếu khi kết thúc stage</h2>
          <p>
            Kiểm tra từng đề mục và bài tập trong sách. Ghi bằng chứng còn thiếu
            ở phần tổng kết trước khi đóng chương.
          </p>
          {check.map((c) => (
            <details key={c.title}>
              <summary>{c.title}</summary>
              <p>{c.task}</p>
              <List items={c.topics} />
            </details>
          ))}
        </>
      )}
      {next && (
        <p>
          <a href={"#" + next.route}>
            Bài kế · {next.project} {next.version} · {next.title} →
          </a>
        </p>
      )}
    </>
  );
}
export function Project({ step, ...p }: Props & { step: number }) {
  return (
    <div className="project">
      {step === 0 && (
        <>
          <h2>
            {unit.project} · {unit.version}
          </h2>
          <p>{unit.scope}</p>
          <Examples />
          <small>MOCKUP · {unit.minutes} PHÚT THỰC HÀNH DỰ KIẾN</small>
          <h2>Sau bài này</h2>
          <List items={unit.build} />
          <p className="note">
            Chia thành các lượt 15–25 phút. Bắt đầu với cơ chế “{d.title}” Sau
            đó chạy lab, tự code từng yêu cầu và đối chiếu log.
          </p>
          <Sources />
        </>
      )}
      {step === 1 && (
        <>
          <h2>{d.title}</h2>
          <p>{d.rule}</p>
          <Diagram />
          <p>{d.detail}</p>
          <div className="note">{d.tip}</div>
          <Field
            {...p}
            id="explain"
            label="Thay một điều kiện trên sơ đồ. Bước nào đổi trước và vì sao?"
          />
        </>
      )}
      {step === 2 && <Lab {...p} />}
      {step === 3 && <Challenge {...p} />}
      {step === 4 && <Acceptance {...p} />}
      {step === 5 && <Review {...p} />}
    </div>
  );
}
