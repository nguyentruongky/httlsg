import type { OtpAttemptLog } from "./audit-types";

const reasons: Record<string, string> = {
  INVALID_OTP_FORMAT: "Mã OTP không đúng định dạng",
  SESSION_NOT_FOUND: "Mã OTP không hợp lệ",
  SESSION_CHANGED: "Mã OTP đã thay đổi",
  OTP_ALREADY_USED: "Mã OTP đã được sử dụng",
  OTP_LOCKED: "Thiết bị đang bị khóa OTP",
  DEVICE_ALREADY_JOINED: "Thiết bị đã tham gia bằng mã OTP khác",
};
export function OtpAttemptLogs({
  items,
  showNotice = true,
}: {
  items: OtpAttemptLog[];
  showNotice?: boolean;
}) {
  return (
    <div>
      {showNotice && (
        <p className="border-b p-4 text-sm text-stone-600">
          Nhật ký OTP toàn hệ thống, không thuộc riêng cuộc bầu cử này. Vị trí
          từ IP chỉ là ước lượng khu vực mạng, không xác định địa chỉ đường hoặc
          vị trí chính xác của người dùng.
        </p>
      )}
      <ul>
        {items.map((item) => {
          const geo = item.ip_location;
          const address = [geo?.city, geo?.region, geo?.country]
            .filter(Boolean)
            .join(", ");
          return (
            <li
              key={item.id}
              className="space-y-1 border-b border-[#e6e4dd] p-4 last:border-0"
            >
              <p className="font-medium text-red-700">
                {reasons[item.reason] ?? "Yêu cầu OTP bị từ chối"}
              </p>
              <p className="wrap-break-word text-sm">
                IP: {item.client_ip ?? "Không có dữ liệu"}
              </p>
              <p className="text-sm">
                Địa chỉ: {address || "Không có dữ liệu"}
              </p>
              {geo?.latitude != null && geo.longitude != null && (
                <p className="text-sm text-stone-600">
                  Tọa độ ước lượng: {geo.latitude}, {geo.longitude}
                </p>
              )}
              <p className="text-sm text-stone-500">
                {new Date(item.created_at).toLocaleString("vi-VN")} · Số lần
                sai: {item.failure_count}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
