import { useState } from "react";
import { current } from "./catalog";

function Size() {
  const [n, set] = useState(1536);
  // Round to nearest even as Go's %.2f does at exact half-cent ties.
  const exact = (n * 100) / 1024;
  const rounded =
    exact % 1 === 0.5 ? 2 * Math.round((exact - 0.5) / 2) : Math.round(exact);
  return (
    <div className="instrument">
      <label>
        Đổi đầu vào · {n} B
        <input
          type="range"
          min={0}
          max={3072}
          value={n}
          onChange={(e) => set(Number(e.target.value))}
        />
      </label>
      <div className="actions">
        {[1023, 1024, 1536].map((v) => (
          <button key={v} aria-pressed={v === n} onClick={() => set(v)}>
            {v} B
          </button>
        ))}
      </div>
      <output>
        Chia nguyên → {Math.trunc(n / 1024)} · dư {n % 1024} B<br />
        Ép trước → {n / 1024} KiB
        <br />
        <b>
          Nhãn đúng →{" "}
          {n < 1024 ? n + " B" : (rounded / 100).toFixed(2) + " KiB"}
        </b>
      </output>
    </div>
  );
}
function Memory({ separate, after }: { separate: boolean; after: boolean }) {
  const split = after && separate;
  return (
    <figure className="instrument">
      <figcaption>
        {after ? "Sau append(b, 9) và gán lại b" : "Trước append"} · cap ban đầu
        của b = {separate ? 1 : 2}
      </figcaption>
      <p>
        Mảng 1 ← {split ? "a" : "a và b"}
        <span className="cells">
          <b>1</b>
          <b>{after && !split ? 9 : 2}</b>
        </span>
      </p>
      {split && (
        <p>
          Mảng 2 ← b
          <span className="cells">
            <b>1</b>
            <b>9</b>
          </span>
        </p>
      )}
      <small>{after ? "b dài 2" : "b chỉ nhìn thấy ô đầu"}</small>
    </figure>
  );
}
function Timeline({ multiple }: { multiple: boolean }) {
  const events = multiple ? [0, 50, 90] : [0];
  return (
    <figure className="instrument">
      <figcaption>Khoảng đợi 200 ms · mỗi hàng là một lần hẹn</figcaption>
      {events.map((start, i) => {
        const last = i === events.length - 1;
        return (
          <div
            key={start}
            style={{
              marginLeft: start / 3 + "%",
              width: "66.67%",
              borderBottom:
                "5px " + (last ? "solid #146959" : "dashed #75839b"),
              marginTop: 10,
            }}
          >
            {start} → {start + 200} ms · {last ? "quét" : "bị thay"}
          </div>
        );
      })}
    </figure>
  );
}
export function Mechanism({
  path,
  until,
  route = current.route,
}: {
  path: number;
  until: number;
  route?: string;
}) {
  switch (route) {
    case "utility-0.1":
      return until === 3 ? <Size /> : null;
    case "expense-0.2":
      return <Memory separate={path === 1} after={until === 3} />;
    case "live-1.0":
      return until === 3 ? <Timeline multiple={path === 1} /> : null;
    default:
      return null;
  }
}
