import { Button } from "@org/ui";

export function LocationPermissionHelp({
  onRetry,
  disabled = false,
}: {
  onRetry?: () => void;
  disabled?: boolean;
}) {
  return (
    <div className="w-full space-y-3 rounded-xl border border-border bg-muted p-4 text-left text-sm leading-relaxed text-foreground">
      <h3 className="font-semibold">Cách bật quyền vị trí</h3>
      <p>
        Chọn <strong>Cho phép</strong> khi trình duyệt hỏi vị trí. Nếu đã chặn,
        hãy đổi quyền theo hướng dẫn dưới đây rồi quay lại thử lại.
      </p>
      <details>
        <summary className="min-h-11 cursor-pointer py-3 font-medium">
          iPhone / iPad (Safari)
        </summary>
        <ol className="list-decimal space-y-2 pl-5">
          <li>
            Mở{" "}
            <strong>
              Cài đặt → Quyền riêng tư &amp; Bảo mật → Dịch vụ định vị
            </strong>{" "}
            và bật định vị.
          </li>
          <li>
            Chọn <strong>Trang web Safari</strong> (hoặc trình duyệt đang dùng),
            cho phép <strong>Khi dùng ứng dụng</strong> và bật{" "}
            <strong>Vị trí chính xác</strong> nếu có.
          </li>
          <li>
            Trong Safari, mở menu trang cạnh thanh địa chỉ →{" "}
            <strong>Cài đặt trang web</strong> (có thể nằm trong nút ⋯) →{" "}
            <strong>Vị trí → Cho phép</strong>.
          </li>
        </ol>
      </details>
      <details>
        <summary className="min-h-11 cursor-pointer py-3 font-medium">
          Android (Chrome)
        </summary>
        <ol className="list-decimal space-y-2 pl-5">
          <li>
            Bật <strong>Vị trí</strong> trong cài đặt điện thoại.
          </li>
          <li>
            Mở{" "}
            <strong>
              Cài đặt điện thoại → Ứng dụng → Chrome → Quyền → Vị trí
            </strong>{" "}
            và cho phép khi dùng ứng dụng. Bật vị trí chính xác nếu có.
          </li>
          <li>
            Trong Chrome, chọn{" "}
            <strong>⋮ → Cài đặt → Cài đặt trang web → Vị trí</strong>. Cho phép
            trang bầu cử hỏi vị trí; nếu trang nằm trong danh sách bị chặn, đổi
            quyền của trang sang cho phép.
          </li>
        </ol>
      </details>
      <p>
        Nếu đang mở trong ứng dụng nhắn tin, hãy mở liên kết bằng Safari hoặc
        Chrome. Sau khi đổi quyền, quay lại trang này và thử lại; nếu quyền chưa
        cập nhật, tải lại trang rồi nhập mã OTP.
      </p>
      <div className="flex flex-wrap gap-x-4">
        <a
          href="https://support.apple.com/102647"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center text-primary underline"
        >
          Hướng dẫn iPhone
        </a>
        <a
          href="https://support.google.com/chrome/answer/142065?co=GENIE.Platform%3DAndroid"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center text-primary underline"
        >
          Hướng dẫn Android
        </a>
      </div>
      {onRetry && (
        <Button
          type="button"
          disabled={disabled}
          onClick={onRetry}
          className="min-h-11 w-full"
        >
          Đã bật vị trí, thử lại
        </Button>
      )}
    </div>
  );
}
