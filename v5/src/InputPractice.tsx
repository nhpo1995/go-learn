import { CopyLine, Field, Hints, type Props } from "./Lab";
import CodeMirror from "@uiw/react-codemirror";
import { oneDark } from "@codemirror/theme-one-dark";
import { Download } from "lucide-react";
import testSource from "../hello_input_test.go?raw";
function download(name: string, source: string) {
  const url = URL.createObjectURL(
    new Blob([source], { type: "text/plain;charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export function Mini(p: Props) {
  return (
    <>
      <h2>1. Chuẩn bị nơi thử riêng</h2>
      <p>
        Từ gốc repo, chạy một lần trong PowerShell. Nếu thư mục đã có module,
        chỉ cần vào đó. Giữ nguyên bài Makefile và hello cũ.
      </p>
      <CopyLine
        text={String.raw`New-Item -ItemType Directory -Path practice/labs/hello-input
Set-Location practice/labs/hello-input
go mod init example.com/hello-input`}
      />
      <h2>2. Quan sát hai luồng nhập</h2>
      <p>
        Tạo main.go có package main và hàm main như bài 1.1. Dùng các package{" "}
        <code>bufio</code>, <code>os</code> và <code>fmt</code>. Tạo một Scanner
        trước vòng lặp để các lần đọc cùng dùng một bộ đệm.
      </p>
      <div className="note">
        <b>Thẻ API</b>
        <p>
          <code>s := bufio.NewScanner(os.Stdin)</code> nối bộ đọc với đầu vào
          chuẩn.
        </p>
        <p>
          <code>s.Scan()</code> thử lấy dòng tiếp theo. Khi trả true, in{" "}
          <code>s.Text()</code> bằng %q để nhìn thấy cả chuỗi rỗng.
        </p>
        <p>
          Khi trả false, in <code>s.Err()</code> bằng %v rồi dừng. Bình thường
          bạn sẽ thấy &lt;nil&gt;.
        </p>
      </div>
      <details>
        <summary>Chưa học if và for?</summary>
        <p>
          Trong Go, if cần một điều kiện bool. Vòng for có thể lặp khi điều kiện
          còn đúng. Ví dụ dưới chạy khi bộ đếm còn dương.
        </p>
        <CopyLine
          text={
            'left := 2\nfor left > 0 {\n    if left == 1 {\n        fmt.Println("Lượt cuối")\n    }\n    left--\n}'
          }
        />
        <p>
          Với Scanner, chính kết quả boolean của mỗi lần Scan có thể điều khiển
          vòng lặp. Mỗi lần gọi tiêu thụ một dòng nếu có. Gọi thêm một lần trong
          thân vòng lặp sẽ bỏ sót dữ liệu.
        </p>
      </details>
      <Field
        {...p}
        id="predict"
        label="Dự đoán trước khi chạy · Dòng đầu rỗng rồi đến An Binh. Có bao nhiêu lần Scan trả true?"
      />
      <CopyLine
        text={'@("", "An Binh") | go run .\ncmd.exe /d /c "go run . < NUL"'}
      />
      <p>
        Dòng lệnh đầu cấp hai dòng rồi đóng luồng. Lệnh thứ hai dùng NUL để cấp
        luồng rỗng ngay từ đầu. Dùng dữ liệu ASCII để tránh khác biệt bảng mã
        PowerShell.
      </p>
      <Field
        {...p}
        id="observe"
        label="Dán log của hai lần chạy. Dòng trống khác EOF ở bước nào?"
      />
      <details>
        <summary>Đối chiếu sau khi tự chạy</summary>
        <CopyLine
          text={
            'Lần 1\ntrue   ""\ntrue   "An Binh"\nfalse  <nil>\n\nLần 2\nfalse  <nil>'
          }
        />
        <p>
          Log minh họa giá trị cần quan sát. Nếu chỉ thấy một trong hai dòng,
          kiểm tra số lần gọi Scan trong mỗi lượt.
        </p>
      </details>
      <h3>3. Biến thể</h3>
      <p>
        Thử dòng chứa ba dấu cách. So sánh chuỗi trước và sau{" "}
        <code>strings.TrimSpace</code> với %q. Hàm trả về một chuỗi, vì vậy hãy
        dùng giá trị trả về khi kiểm tra tên.
      </p>
    </>
  );
}
const starter = `package main

// TODO: thêm các import cần dùng.

func greeting(name string) string {
    // TODO: trả về lời chào, không in tại đây.
    return ""
}

func main() {
    // TODO: tạo bộ đọc một lần.
    // TODO: nhắc nhập, đọc và phân biệt EOF với lỗi.
    // TODO: xử lý tên trắng, chào đúng một lần.
}`;
export function Challenge(p: Props) {
  const code = p.data.draft ?? starter;
  return (
    <>
      <h2>Hợp đồng nhập và xuất</h2>
      <p>
        Dùng một vòng lặp. Trước mỗi lần đọc, in <code>"Tên: "</code> bằng
        fmt.Print, có một dấu cách cuối và không xuống dòng. Từ đây chương trình
        không in log chẩn đoán của mini lab.
      </p>
      <div className="matrix">
        {[
          [
            "Tên hợp lệ",
            "In “Xin chào, An Bình!” nếu tên sau TrimSpace là An Bình. Xuống dòng rồi dừng.",
          ],
          [
            "Tên trắng",
            "In “Tên không được rỗng.” kèm xuống dòng rồi nhắc lại.",
          ],
          ["Hết dữ liệu", "Dừng sau lời nhắc cuối, không in thêm gì."],
          ["Lỗi đọc", "Báo lỗi qua os.Stderr rồi dừng."],
        ].map(([a, b]) => (
          <div key={a}>
            <b>{a}</b>
            <span>{b}</span>
          </div>
        ))}
      </div>
      <details>
        <summary>Chọn cách dừng vòng lặp</summary>
        <p>
          Với <code>for {"{ … }"}</code>, continue quay về đầu vòng, break thoát
          vòng, return kết thúc hàm. Khi có dòng trống, bạn còn cơ hội nhận tên
          mới. Khi luồng đã đóng, đọc lại ngay không tạo ra dòng mới.
        </p>
        <p>
          Go thường trả lỗi dưới dạng giá trị. Dùng <code>err != nil</code> để
          nhận biết lỗi, rồi <code>fmt.Fprintln(os.Stderr, err)</code> để ghi ra
          luồng lỗi.
        </p>
      </details>
      <h3>Tách logic khỏi terminal</h3>
      <p>
        Hàm <code>greeting(name string) string</code> nhận tên đã làm sạch và
        trả về lời chào. Phần main chịu trách nhiệm đọc, in và quyết định dừng.
        Thử gọi hàm với hai tên khác nhau để phát hiện tên viết cứng.
      </p>
      <details>
        <summary>Cách đọc chữ ký hàm và nhiều giá trị trả về</summary>
        <p>
          Trong Go, tên tham số đứng trước kiểu. Kiểu sau dấu ngoặc là kiểu kết
          quả. Ví dụ <code>func twice(n int) int</code> có thể trả về{" "}
          <code>n * 2</code> bằng return.
        </p>
        <p>
          Một hàm cũng có thể trả nhiều giá trị. Ví dụ{" "}
          <code>n, err := fmt.Println("Go")</code> nhận số byte đã ghi và lỗi.
          Với Scanner, Scan chỉ trả bool. Đọc lỗi qua phương thức Err riêng.
        </p>
      </details>
      <CodeMirror
        theme={oneDark}
        value={code}
        onChange={(v) => p.save("draft", v)}
        basicSetup={{ lineNumbers: true }}
      />
      <div className="actions">
        <button className="primary" onClick={() => download("main.go", code)}>
          <Download />
          Tải main.go
        </button>
        <button
          className="outline"
          onClick={() => {
            if (confirm("Thay bản nháp bằng khung ban đầu?"))
              p.save("draft", starter);
          }}
        >
          Đặt lại
        </button>
      </div>
      <p className="caption">
        Editor lưu bản nháp trên trình duyệt. Bạn cũng có thể viết trực tiếp
        trong IDE. Lưu lab cũ ở ngoài module trước khi thay main.go. Chỉ giữ một
        hàm main.
      </p>
      <Hints
        tips={[
          "Hãy tách câu hỏi “Có dòng không?” và “Dòng có tên không?”.",
          "Trong for không có điều kiện, continue quay về đầu vòng. break thoát vòng. return kết thúc hàm hiện tại.",
          "Khi Scan trả false, chỉ cần xem Err. Chỉ lấy Text sau khi có dòng. Dùng if để quyết định có cần nhập lại sau TrimSpace.",
        ]}
      />
      <h3>Debug · Chương trình in lời nhắc mãi</h3>
      <p>
        Một bạn dùng continue mỗi khi Scan trả false. Thử suy luận với luồng đã
        đóng. Lần lặp tiếp theo sẽ nhận được gì?
      </p>
      <Field
        {...p}
        id="debug"
        label="Nêu nguyên nhân, cách sửa và một ca chứng minh không còn treo."
      />
      <details>
        <summary>Kiểm tra lập luận</summary>
        <p>
          Scanner đã dừng thì Scan tiếp tục trả false. Nhánh này phải kết thúc
          việc đọc. Thử lại với NUL và xác nhận chỉ còn một lời nhắc.
        </p>
      </details>
    </>
  );
}
export function Acceptance(p: Props) {
  return (
    <>
      <h2>Kiểm tra trên Windows</h2>
      <p>
        Ở thư mục practice/labs/hello-input, chạy từng lệnh. Sau khi thấy lời
        nhắc, nhấn Enter rồi nhập họ tên thật có khoảng trắng. Kiểm tra CLI hỏi
        lại và chỉ chào một lần.
      </p>
      <CopyLine
        text={
          "go fmt ./...\ngo vet ./...\ngo build -o hello.exe .\n.\\hello.exe"
        }
      />
      <h3>Bộ test tự động</h3>
      <p>
        Đặt file dưới đây cạnh main.go trong cùng module. Bộ test build một
        binary tạm và chạy chương trình của bạn với tám luồng nhập. Mỗi lần chạy
        có giới hạn hai giây.
      </p>
      <button
        className="primary"
        onClick={() => download("hello_input_test.go", testSource)}
      >
        <Download />
        Tải hello_input_test.go
      </button>
      <CopyLine text={"go test -v -count=1 -run '^TestHelloInput$' ."} />
      <div className="matrix">
        {[
          ["simple", "NHP → Xin chào, NHP!"],
          [
            "spaces",
            "Giữ hai dấu cách trong “An  Bình”, bỏ tab đầu và dấu cách cuối.",
          ],
          [
            "retry",
            "Một dòng rỗng rồi một dòng trắng → hai lần báo lỗi, sau đó chào Lan.",
          ],
          ["eof", "Luồng rỗng → đúng một lời nhắc."],
          [
            "emptyThenEOF",
            "Một dòng trống rồi EOF → hai lời nhắc, một lần báo lỗi.",
          ],
          ["noNewline", "Hà ở cuối file vẫn được chào."],
          ["stopAfterFirst", "Minh rồi Lan → chỉ chào Minh."],
          ["unicodeSpace", "Khoảng trắng Unicode ở hai đầu Mai được bỏ."],
        ].map(([a, b]) => (
          <div key={a}>
            <code>{a}</code>
            <span>{b}</span>
          </div>
        ))}
      </div>
      <details>
        <summary>Vì sao log test không có tên đã gõ sau lời nhắc?</summary>
        <p>
          Terminal tương tác thường hiển thị lại phím bấm. Khi test cấp stdin
          qua pipe, phần chương trình in mới xuất hiện trong log. Với NHP, đầu
          ra sẽ là <code>Tên: Xin chào, NHP!</code> kèm xuống dòng.
        </p>
      </details>
      <Field
        {...p}
        id="tests"
        label="Lưu log test, tên ca lỗi và thay đổi bạn đã thử."
      />
      <p>
        Bộ test kiểm tra đầu ra và thời gian chạy. Tự review phần tách hàm, thời
        điểm in lời nhắc và nhánh lỗi đọc. Thử một tên mới ngoài dữ liệu mẫu.
      </p>
    </>
  );
}
