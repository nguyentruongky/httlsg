import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  forwardRef,
  useImperativeHandle,
} from "react";
import {
  apiRequest,
  authenticatedFetch,
  listMembersCompact,
  DirectoryQuerySchema,
  departments,
} from "@org/core";
import { Button, Dialog, useToast } from "@org/ui";
import { MemberFilters, type MemberFiltersValue } from "../member-filters";
import { CandidateToolbar } from "./components/candidate-manager/candidate-toolbar";
import { CandidateTable } from "./components/candidate-manager/candidate-table";
import {
  reorderCandidateRows,
  type CandidateDropPosition,
} from "./components/candidate-manager/candidate-order";
import { CandidateAddDialog } from "./components/candidate-manager/candidate-add-dialog";
import { CandidateFilterList } from "./components/candidate-manager/candidate-filter-list";
import { CandidateEmptyState } from "./components/candidate-manager/candidate-empty-state";
import { downloadElectionFile } from "./local-election";
import {
  decorate,
  type Row,
  filteredExtraColumns,
} from "./components/candidate-manager/types";

const post = (path: string, data: unknown) =>
  apiRequest<any>(path, { method: "POST", body: JSON.stringify(data) });

export const CandidateManager = forwardRef<
  { triggerImport: () => void },
  {
    election: number;
    organizationId?: string;
    frozen: boolean;
    refresh: () => Promise<void>;
  }
>((props, ref) => {
  const { election, organizationId, frozen, refresh } = props;
  const { toast } = useToast();
  const fileInput = useRef<HTMLInputElement>(null);
  const requestScope = useRef(0);
  const [rows, setRows] = useState<Row[]>([]);
  const [revision, setRevision] = useState("");
  const [persistedNumbers, setPersistedNumbers] = useState<Set<number>>(
    new Set(),
  );
  const [locked, setLocked] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [reorderPending, setReorderPending] = useState(false);
  const [reordering, setReordering] = useState(false);
  const reorderingRef = useRef(false);
  const autoSaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const onReorderingChange = useCallback((moving: boolean) => {
    reorderingRef.current = moving;
    if (moving && autoSaveTimer.current) {
      clearTimeout(autoSaveTimer.current);
      autoSaveTimer.current = null;
    }
    setReordering(moving);
  }, []);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [warnings, setWarnings] = useState<string[]>([]);
  const [fileHash, setFileHash] = useState<string>();
  const [filename, setFilename] = useState("");
  const [loading, setLoading] = useState(true);
  const readOnly = locked || frozen;
  const [displayCount, setDisplayCount] = useState(50);
  const pageSize = 50;
  const sentinelRef = useRef<HTMLDivElement>(null);
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [addSearch, setAddSearch] = useState("");
  const [addResults, setAddResults] = useState<
    Array<{ id: string; name: string; departments?: string[] }>
  >([]);
  const [addLoading, setAddLoading] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [filterMode, setFilterMode] = useState(false);
  const deselectedFilterRows = useRef(new Map<string, Row>());
  const [filterValues, setFilterValues] = useState<MemberFiltersValue>({
    departmentIds: [],
    churchStatuses: [],
    area: [],
    location: [],
    ageUnknownOnly: false,
    minAge: null,
    maxAge: null,
    personnelOnly: false,
  });
  const [filterResults, setFilterResults] = useState<
    Array<{
      id: string;
      name: string;
      email?: string;
      phone?: string;
      departments?: string[];
    }>
  >([]);
  const [filterLoading, setFilterLoading] = useState(false);
  const selectedFilterMembers = useMemo(
    () =>
      new Set(rows.flatMap((row) => (row.member_id ? [row.member_id] : []))),
    [rows],
  );
  const load = useCallback(async () => {
    const scope = requestScope.current;
    setLoading(true);
    setBusy(false);
    setError("");
    try {
      const data = await apiRequest<any>(
        `/api/elections/${election}/candidates`,
      );
      if (scope !== requestScope.current) return;
      deselectedFilterRows.current.clear();
      setRows(decorate(data.rows));
      setPersistedNumbers(new Set(data.rows.map((r: any) => r.candidate_no)));
      setRevision(data.revision);
      setLocked(data.locked);
      setDirty(false);
      setReorderPending(false);
      setFilename("");
      setFileHash(undefined);
      setWarnings([]);
      setDisplayCount(pageSize);
    } finally {
      if (scope === requestScope.current) setLoading(false);
    }
  }, [election]);
  useImperativeHandle(ref, () => ({
    triggerImport: () => fileInput.current?.click(),
  }));
  useEffect(() => {
    const scope = ++requestScope.current;
    void load().catch((e) => {
      if (scope === requestScope.current) setError(e.message);
    });
    return () => {
      requestScope.current++;
    };
  }, [load]);
  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const searchMembers = useCallback(
    async (query: string) => {
      if (!organizationId || !query.trim()) {
        setAddResults([]);
        return;
      }
      setAddLoading(true);
      try {
        const data = await apiRequest<any>(
          `/api/elections/${election}/candidate-search?search=${encodeURIComponent(
            query.trim(),
          )}`,
        );
        setAddResults(
          data.members.map((m: any) => ({
            id: m.id,
            name: m.name,
            departments: m.departments,
          })),
        );
      } catch {
        setAddResults([]);
      } finally {
        setAddLoading(false);
      }
    },
    [organizationId, election],
  );
  useEffect(() => {
    if (!addDialogOpen) return;
    if (!addSearch.trim()) {
      setAddResults([]);
      return;
    }
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      void searchMembers(addSearch);
    }, 1000);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [addDialogOpen, addSearch, searchMembers]);
  const fetchFilteredMembers = useCallback(
    async (signal: AbortSignal) => {
      if (!organizationId) return;
      setFilterLoading(true);
      try {
        const query = DirectoryQuerySchema.parse({
          search: "",
          pageSize: 50,
          personnelOnly: filterValues.personnelOnly,
          departmentIds: filterValues.departmentIds,
          churchStatuses: filterValues.churchStatuses as any,
          areas: filterValues.area,
          locations: filterValues.location,
          minAge: filterValues.minAge,
          maxAge: filterValues.maxAge,
          ageUnknownOnly: filterValues.ageUnknownOnly,
          area: filterValues.area[0] ?? "all",
          location: filterValues.location[0] ?? "all",
        });
        const members: any[] = [];
        let page: number | undefined = 1;
        do {
          const data = await listMembersCompact(
            organizationId,
            {
              ...query,
              page,
            },
            signal,
          );
          members.push(...data.items);
          page = data.nextPage;
        } while (page !== undefined);
        if (signal.aborted) return;
        setFilterResults(
          members.map((m) => ({
            id: m.userId,
            name: m.user.name,
            email: m.user.email ?? undefined,
            phone: m.phone ?? undefined,
            departments: m.departments.map((d: any) => d.name),
          })),
        );
      } catch {
        if (!signal.aborted) {
          setFilterResults([]);
          setError("Không tải được danh sách thành viên. Vui lòng thử lại.");
        }
      } finally {
        if (!signal.aborted) setFilterLoading(false);
      }
    },
    [organizationId, filterValues],
  );
  useEffect(() => {
    if (!filterMode || filterOpen) return;
    const controller = new AbortController();
    void fetchFilteredMembers(controller.signal);
    return () => controller.abort();
  }, [filterMode, filterOpen, fetchFilteredMembers]);
  const columns = useMemo(() => filteredExtraColumns(rows), [rows]);
  const shown = rows.slice(0, displayCount);
  const onUpdate = (key: string, patch: Partial<Row>) => {
    setRows((old) => old.map((r) => (r.key === key ? { ...r, ...patch } : r)));
    setDirty(true);
    setError("");
  };
  const onReorder = (
    source: string,
    target: string,
    position: CandidateDropPosition,
  ) => {
    if (readOnly || busy || loading || source === target) return;
    setRows((current) =>
      reorderCandidateRows(current, source, target, position),
    );
    setReorderPending(true);
    setDirty(true);
    setError("");
  };
  const perform = useCallback(
    async (fn: () => Promise<void>) => {
      if (busy) return;
      const scope = requestScope.current;
      setBusy(true);
      setError("");
      try {
        await fn();
      } catch (e) {
        if (scope === requestScope.current)
          setError(
            e instanceof Error ? e.message : "Không thể xử lý danh sách.",
          );
      } finally {
        if (scope === requestScope.current) setBusy(false);
      }
    },
    [busy],
  );
  const addCandidate = (memberId: string, name: string) => {
    if (readOnly || busy || rows.some((row) => row.member_id === memberId))
      return;
    const restored = deselectedFilterRows.current.get(memberId);
    const [draft] = decorate([
      {
        candidate_no: null,
        full_name: name,
        member_id: memberId,
        departments:
          addResults.find((member) => member.id === memberId)?.departments ??
          [],
      },
    ]);
    setRows((current) => [...current, restored ?? draft]);
    deselectedFilterRows.current.delete(memberId);
    setDisplayCount((current) => Math.max(current, rows.length + 1));
    setDirty(true);
    setError("");
  };
  const importFile = (file: File) =>
    perform(async () => {
      if (
        dirty &&
        !window.confirm(
          "Nhập tệp sẽ thay thế các chỉnh sửa chưa lưu. Tiếp tục?",
        )
      )
        return;
      if (file.size > 10000000) throw new Error("Tệp tối đa 10 MB.");
      const bytes = new Uint8Array(await file.arrayBuffer());
      let binary = "";
      for (const byte of bytes) binary += String.fromCharCode(byte);
      const preview = await post(
        `/api/elections/${election}/candidates/import`,
        { file: btoa(binary), dryRun: true },
      );
      setRows(decorate(preview.rows));
      setRevision(preview.revision);
      setFileHash(preview.hash);
      setFilename(file.name);
      setDirty(true);
      setWarnings([...preview.errors, ...preview.warnings]);
      setDisplayCount(50);
    });
  const downloadTemplate = async () => {
    const response = await authenticatedFetch(
      `/api/elections/${election}/candidates/template`,
    );
    if (!response.ok) {
      let message = "Không tải được tệp mẫu.";
      try {
        message = (await response.json()).message ?? message;
      } catch {}
      throw new Error(message);
    }
    downloadElectionFile(
      await response.blob(),
      `mau-ung-vien-E${election}.csv`,
    );
  };
  const save = useCallback(
    (automatic = false) =>
      perform(async () => {
        const scope = requestScope.current;
        const invalid = rows.findIndex((r) => !r.full_name.trim());
        if (invalid >= 0) {
          throw new Error(`Dòng ${invalid + 1}: vui lòng nhập họ tên.`);
        }
        const result = await post(`/api/elections/${election}/candidates`, {
          rows: rows.map(({ key, ...row }) => row),
          revision,
          sourceFileHash: fileHash,
        });
        if (scope !== requestScope.current) return;
        deselectedFilterRows.current.clear();
        setRows(
          decorate(result.rows).map((row) => ({
            ...row,
            key:
              rows.find(
                (draft) =>
                  (row.candidate_no !== null &&
                    draft.candidate_no === row.candidate_no) ||
                  (row.member_id !== null &&
                    draft.member_id === row.member_id) ||
                  (draft.candidate_no === null &&
                    draft.member_id === null &&
                    draft.full_name === row.full_name),
              )?.key ?? row.key,
          })),
        );
        setPersistedNumbers(
          new Set(result.rows.map((r: any) => r.candidate_no)),
        );
        setRevision(result.revision);
        setLocked(result.locked);
        setDirty(false);
        setReorderPending(false);
        setWarnings(result.warnings);
        setFilename("");
        setFileHash(undefined);
        if (!automatic) {
          setFilterResults([]);
          setFilterValues({
            departmentIds: [],
            churchStatuses: [],
            area: [],
            location: [],
            ageUnknownOnly: false,
            minAge: null,
            maxAge: null,
            personnelOnly: false,
          });
          setFilterMode(false);
        }
        if (!automatic)
          toast({
            title: "Đã lưu danh sách ứng viên",
            description: `${result.rows.length} ứng viên đã được lưu vào cơ sở dữ liệu.`,
          });
        await refresh();
      }),
    [perform, rows, revision, fileHash, election, refresh, toast],
  );
  const autoSave = persistedNumbers.size > 0;
  useEffect(() => {
    if (
      !autoSave ||
      !dirty ||
      busy ||
      loading ||
      readOnly ||
      error ||
      reordering
    )
      return;
    const timer = setTimeout(
      () => {
        autoSaveTimer.current = null;
        if (!reorderingRef.current) void save(true);
      },
      reorderPending ? 10000 : 3000,
    );
    autoSaveTimer.current = timer;
    return () => {
      clearTimeout(timer);
      if (autoSaveTimer.current === timer) autoSaveTimer.current = null;
    };
  }, [
    autoSave,
    dirty,
    busy,
    loading,
    readOnly,
    error,
    reordering,
    reorderPending,
    save,
  ]);
  const onRemove = (row: Row) => {
    setRows((old) => old.filter((r) => r.key !== row.key));
    setDirty(true);
    setError("");
  };
  return (
    <>
      <input
        ref={fileInput}
        type="file"
        accept=".xlsx"
        className="hidden"
        aria-label="Nhập danh sách ứng viên từ Excel"
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = "";
          if (file) void importFile(file);
        }}
      />
      <div
        className="min-w-0 max-w-full space-y-4"
        aria-label="Danh sách ứng viên"
      >
        <CandidateToolbar
          rowCount={rows.length}
          autoSave={autoSave}
          selectedCount={filterMode ? selectedFilterMembers.size : rows.length}
          frozen={readOnly}
          busy={busy}
          loading={loading}
          readOnly={readOnly}
          dirty={dirty}
          filename={filename}
          onImportExcelClick={() => fileInput.current?.click()}
          onAdd={() => {
            setAddSearch("");
            setAddResults([]);
            setAddDialogOpen(true);
          }}
          onFilter={() => setFilterOpen(true)}
          filterMode={filterMode}
          onShowCandidates={() => setFilterMode(false)}
          onSave={() => void save()}
          saving={busy}
        />
        {autoSave && dirty && !error && (
          <p role="status" className="text-sm text-muted-foreground">
            {busy
              ? "Đang lưu…"
              : reordering
                ? "Tạm dừng lưu khi đang sắp xếp."
                : reorderPending
                  ? "Thứ tự sẽ được lưu tự động sau 10 giây."
                  : "Thay đổi sẽ được lưu tự động."}
          </p>
        )}
        {error && (
          <div role="alert" className="text-destructive">
            <p>{error}</p>
            {autoSave && dirty && (
              <p className="text-sm">
                Thay đổi chưa được lưu. Kiểm tra dữ liệu rồi thử lưu lại.
              </p>
            )}
          </div>
        )}
        {autoSave && dirty && error && (
          <Button
            variant="outline"
            disabled={busy || readOnly}
            onClick={() => void save(true)}
          >
            Thử lưu lại
          </Button>
        )}
        {warnings.length > 0 && (
          <details className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-950">
            <summary>Thông tin cần kiểm tra ({warnings.length})</summary>
            <ul className="mt-2 list-disc pl-5">
              {warnings.map((w, i) => (
                <li key={i}>{w}</li>
              ))}
            </ul>
            <p className="mt-2">
              Bạn có thể sửa danh sách bên dưới trước khi lưu.
            </p>
          </details>
        )}
        {filterMode ? (
          <CandidateFilterList
            results={filterResults}
            loading={filterLoading}
            disabled={readOnly || busy || loading}
            selectedIds={selectedFilterMembers}
            onSelect={(id) => {
              if (readOnly || busy || loading) return;
              const existing = rows.find((row) => row.member_id === id);
              if (existing) {
                deselectedFilterRows.current.set(id, existing);
                onRemove(existing);
                return;
              }
              const member = filterResults.find((item) => item.id === id);
              if (!member) return;
              const restored = deselectedFilterRows.current.get(id);
              const [draft] = decorate([
                {
                  candidate_no: null,
                  full_name: member.name,
                  member_id: member.id,
                  departments: member.departments ?? [],
                },
              ]);
              setRows((current) => [...current, restored ?? draft]);
              deselectedFilterRows.current.delete(id);
              setDirty(true);
              setError("");
            }}
          />
        ) : !loading && !rows.length ? (
          <CandidateEmptyState
            readOnly={readOnly}
            busy={busy}
            loading={loading}
            onImportExcelClick={() => fileInput.current?.click()}
            onDownloadTemplateClick={downloadTemplate}
            onOpenFilter={() => setFilterOpen(true)}
          />
        ) : (
          <CandidateTable
            rows={rows}
            shown={shown}
            loading={loading}
            readOnly={readOnly}
            busy={busy}
            columns={columns}
            onUpdate={onUpdate}
            onRemove={onRemove}
            onReorder={onReorder}
            onReorderingChange={onReorderingChange}
          />
        )}
        {!filterMode && shown.length < rows.length && (
          <Button
            variant="outline"
            disabled={busy || loading}
            onClick={() => setDisplayCount((count) => count + pageSize)}
          >
            Xem thêm ứng viên ({shown.length}/{rows.length})
          </Button>
        )}
      </div>
      <CandidateAddDialog
        open={addDialogOpen}
        onOpenChange={(open) => {
          setAddDialogOpen(open);
          if (!open) {
            setAddSearch("");
            setAddResults([]);
          }
        }}
        search={addSearch}
        onSearchChange={setAddSearch}
        results={addResults}
        loading={addLoading}
        busy={busy}
        onSelect={(m) => void addCandidate(m.id, m.name)}
      />
      <MemberFilters
        open={filterOpen}
        onOpenChange={setFilterOpen}
        value={filterValues}
        onApply={(value) => {
          setFilterValues(value);
          setFilterMode(true);
        }}
        departmentOptions={departments}
        sections={[
          "personnel",
          "department",
          "area",
          "location",
          "age",
          "status",
        ]}
        placement="right"
      />
    </>
  );
});
CandidateManager.displayName = "CandidateManager";
