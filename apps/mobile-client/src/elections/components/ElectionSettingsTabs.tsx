import { LoadingView } from "@org/ui";
import { useEffect, useState } from "react";
import { apiRequest } from "@org/core";
import { Button, cn, useToast } from "@org/ui";
import { List, Users, MapPin, KeyRound } from "lucide-react";
import { CandidateManager } from "../candidate-manager";
import { ScrutineerManager } from "../scrutineer-manager";
import { TicketEntry } from "../scrutineer/ticket-entry";
import {
  LocationSettingsForm,
  type PublicLocationSettings,
  type PublicSessionConfig,
} from "../public/location-settings-form";
import { PublicOtpManager } from "../public/otp-manager";

type SettingsResponse = {
  onlineVotingEnabled: boolean;
  session: PublicSessionConfig | null;
};

type SubTabId = "candidate" | "scrutineer" | "location" | "otp";

interface ElectionSettingsTabsProps {
  electionId: number;
  election: any;
  organizationId?: string;
  round: any;
  rounds: any[];
  user: any;
  run: (fn: () => Promise<unknown>) => Promise<void>;
  electionType: string;
  electionName: string;
  refresh: () => Promise<void>;
  admin: boolean;
}

export function ElectionSettingsTabs({
  electionId,
  election,
  organizationId,
  round,
  rounds,
  user,
  run,
  electionType,
  electionName,
  refresh,
  admin,
}: ElectionSettingsTabsProps) {
  const { toast } = useToast();
  const [data, setData] = useState<SettingsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [subTab, setSubTab] = useState<SubTabId>("candidate");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [retry, setRetry] = useState(0);
  const path = `/api/elections/${electionId}/public-session`;

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    void apiRequest<SettingsResponse>(path)
      .then((value) => {
        if (active) setData(value);
      })
      .catch((error) => {
        if (active)
          setError(
            error instanceof Error ? error.message : "Không thể tải cài đặt.",
          );
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [path, retry]);

  const toggle = async () => {
    if (!data || busy) return;
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const value = await apiRequest<SettingsResponse>(path, {
        method: "POST",
        body: JSON.stringify({
          action: "toggle",
          enabled: !data.onlineVotingEnabled,
          previous: data.onlineVotingEnabled,
        }),
      });
      setData(value);
      setMessage(
        value.onlineVotingEnabled
          ? "Đã bật bầu cử trực tuyến."
          : "Đã tắt bầu cử trực tuyến.",
      );
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Không thể thay đổi cài đặt.",
      );
    } finally {
      setBusy(false);
    }
  };

  const saveLocation = async (settings: PublicLocationSettings) => {
    if (busy) return false;
    setBusy(true);
    setError("");
    setMessage("");
    try {
      setData(
        await apiRequest<SettingsResponse>(path, {
          method: "POST",
          body: JSON.stringify(settings),
        }),
      );
      setMessage(
        "Đã lưu địa điểm. Bạn có thể sang OTP để tạo mã cho người tham gia.",
      );
      toast({ title: "Đã lưu địa điểm." });
      return true;
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Không thể lưu địa điểm.",
      );
      return false;
    } finally {
      setBusy(false);
    }
  };

  const onlineEnabled = Boolean(data?.onlineVotingEnabled);

  const subtabs: { id: SubTabId; label: string; icon: any }[] = [
    { id: "candidate", label: "Ứng viên", icon: List },
    { id: "scrutineer", label: "Tổ kiểm phiếu", icon: Users },
  ];
  if (admin && onlineEnabled) {
    subtabs.push(
      { id: "location", label: "Địa điểm", icon: MapPin },
      { id: "otp", label: "OTP", icon: KeyRound },
    );
  }

  useEffect(() => {
    if (!subtabs.map((item) => item.id).includes(subTab)) {
      setSubTab(subtabs[0]?.id ?? "candidate");
    }
  }, [subtabs, subTab]);

  if (loading) return <LoadingView message="Đang tải cài đặt…" />;

  return (
    <section className="space-y-5" aria-label="Cài đặt bầu cử">
      {admin && (
        <div className="flex items-center justify-between gap-5 rounded-2xl border-2 border-[#cfd2c9] bg-white p-5 sm:p-6">
          <div>
            <h2 id="online-voting-label" className="text-lg font-semibold">
              Cho phép bầu cử trực tuyến
            </h2>
            <p
              id="online-voting-description"
              className="mt-1 text-sm text-[#6b6963]"
            >
              {onlineEnabled
                ? "Người tham gia dùng mã OTP để bỏ phiếu trên điện thoại."
                : "Đang tắt. Chỉ nhận phiếu do kiểm phiếu viên nhập."}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <span className="text-sm font-medium">
              {onlineEnabled ? "Bật" : "Tắt"}
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={onlineEnabled}
              aria-labelledby="online-voting-label"
              aria-describedby="online-voting-description"
              disabled={!data || busy}
              onClick={() => void toggle()}
              className={cn(
                "relative h-8 w-14 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#215e3d] focus-visible:ring-offset-2 disabled:opacity-50",
                onlineEnabled ? "bg-[#215e3d]" : "bg-stone-300",
              )}
            >
              <span
                className={cn(
                  "absolute top-1 size-6 rounded-full bg-white transition-transform",
                  onlineEnabled ? "left-1 translate-x-6" : "left-1",
                )}
              />
            </button>
          </div>
        </div>
      )}
      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={busy}
            onClick={() => setRetry((value) => value + 1)}
            className="ml-2"
          >
            Tải lại
          </Button>
        </div>
      )}
      {message && (
        <p role="status" className="text-sm text-[#215e3d]">
          {message}
        </p>
      )}
      <div
        role="tablist"
        aria-label="Cài đặt chi tiết"
        className="flex gap-1 overflow-x-auto border-b border-[#e6e4dd] p-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        {subtabs.map((item) => (
          <button
            key={item.id}
            id={`settings-tab-${item.id}`}
            type="button"
            role="tab"
            aria-selected={subTab === item.id}
            aria-controls={`settings-panel-${item.id}`}
            tabIndex={subTab === item.id ? 0 : -1}
            onKeyDown={(event) => {
              if (
                !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)
              )
                return;
              event.preventDefault();
              const index = subtabs.findIndex((i) => i.id === subTab);
              let next: SubTabId;
              if (event.key === "Home") next = subtabs[0].id;
              else if (event.key === "End")
                next = subtabs[subtabs.length - 1].id;
              else if (event.key === "ArrowRight")
                next = subtabs[Math.min(index + 1, subtabs.length - 1)].id;
              else next = subtabs[Math.max(index - 1, 0)].id;
              setSubTab(next);
              const nextEl = document.getElementById(`settings-tab-${next}`);
              nextEl?.focus();
              nextEl?.scrollIntoView({
                behavior: "smooth",
                block: "nearest",
                inline: "nearest",
              });
            }}
            onClick={(event) => {
              setSubTab(item.id);
              event.currentTarget.scrollIntoView({
                behavior: "smooth",
                block: "nearest",
                inline: "nearest",
              });
            }}
            className={cn(
              "flex min-h-12 shrink-0 sm:flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-4 text-sm font-semibold transition-colors min-w-14",
              subTab === item.id
                ? "bg-[#edf4ed] text-[#215e3d]"
                : "text-[#6b6963]",
            )}
          >
            <item.icon size={18} className="shrink-0" />
            {item.label}
          </button>
        ))}
      </div>
      <div className="min-w-0 max-w-full p-5 sm:p-6">
        {subTab === "candidate" && (
          <CandidateManager
            key={electionId}
            election={Number(electionId)}
            organizationId={organizationId}
            frozen={rounds.some((r: any) => Boolean(r.opened_at))}
            refresh={refresh}
          />
        )}
        {subTab === "scrutineer" &&
          electionType === "department" &&
          round &&
          user && (
            <TicketEntry
              key={`ticket-entry:${electionId}`}
              round={round}
              user={user}
              run={run}
              electionType="department"
            />
          )}
        {subTab === "scrutineer" && electionType !== "department" && (
          <ScrutineerManager
            key={`scrutineers:${electionId}`}
            election={Number(electionId)}
            refresh={refresh}
            electionName={electionName}
          />
        )}
        {subTab === "location" && (
          <LocationSettingsForm
            config={data?.session ?? null}
            onSave={saveLocation}
            busy={busy}
          />
        )}
        {subTab === "otp" && (
          <div className="space-y-3 py-5">
            {data?.session ? (
              <PublicOtpManager electionId={electionId} />
            ) : (
              <>
                <p className="text-sm text-[#6b6963]">
                  Chọn và lưu địa điểm trước, sau đó bạn có thể tạo mã OTP.
                </p>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setSubTab("location")}
                >
                  Chọn địa điểm
                </Button>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
