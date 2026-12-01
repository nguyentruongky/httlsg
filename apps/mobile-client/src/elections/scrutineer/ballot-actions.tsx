import { MAX_ELECTION_SELECTIONS } from "@org/core";
import { Button } from "@org/ui";
import { entryPanel } from "./styles";
export function BallotActions({
  count,
  disabled,
  saving,
  onBlank,
  onInvalid,
  onSave,
}: {
  count: number;
  disabled: boolean;
  saving: boolean;
  onBlank: () => void;
  onInvalid: () => void;
  onSave: () => void;
}) {
  return (
    <footer
      className={`${entryPanel} sticky bottom-[calc(5rem+env(safe-area-inset-bottom))] z-20 flex shrink-0 flex-col items-stretch gap-2 p-3 sm:p-4 lg:static lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:p-6`}
    >
      <p role="status" className="text-sm text-[#60605a] lg:text-base">
        <strong className="text-[#20211d]">
          {count} / {MAX_ELECTION_SELECTIONS}
        </strong>
      </p>
      <div className="grid grid-cols-3 gap-2 lg:flex lg:gap-3">
        <Button
          variant="outline"
          disabled={disabled}
          onClick={onBlank}
          className="min-h-11 min-w-0 whitespace-nowrap rounded-xl border-[#e4e2da] bg-white px-1 text-xs shadow-none lg:min-h-12 lg:px-5 lg:text-base"
        >
          Phiếu trắng<span className="hidden lg:inline"> (-pt)</span>
        </Button>
        <Button
          variant="outline"
          disabled={disabled}
          onClick={onInvalid}
          className="min-h-11 min-w-0 whitespace-nowrap rounded-xl border-[#e4e2da] bg-white px-1 text-xs shadow-none lg:min-h-12 lg:px-5 lg:text-base"
        >
          <span className="lg:hidden">Bất hợp lệ</span>
          <span className="hidden lg:inline">Phiếu bất hợp lệ (-bhl)</span>
        </Button>
        <Button
          disabled={disabled || count === 0}
          onClick={onSave}
          className="min-h-11 min-w-0 whitespace-nowrap rounded-xl bg-[#21633f] px-1 text-xs font-semibold text-white shadow-none hover:bg-[#194d31] disabled:bg-[#9bb5a7] disabled:opacity-100 lg:min-h-12 lg:px-5 lg:text-base"
        >
          {saving ? (
            "Đang lưu…"
          ) : (
            <>
              Lưu phiếu<span className="hidden lg:inline"> (-s)</span>
            </>
          )}
        </Button>
      </div>
    </footer>
  );
}
