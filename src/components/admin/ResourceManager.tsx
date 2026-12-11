import { useState, type ReactNode } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Plus, Trash2, Pencil, ArrowUp, ArrowDown, Eye, EyeOff } from "lucide-react";

export type FieldDef =
  | {
      name: string;
      label: string;
      type: "text" | "textarea" | "number" | "url";
      required?: boolean;
      placeholder?: string;
      rows?: number;
    }
  | { name: string; label: string; type: "csv"; placeholder?: string; help?: string }
  | { name: string; label: string; type: "bool" };

type Row = Record<string, unknown> & { id: string };

interface Props {
  table: string;
  title: string;
  subtitle?: string;
  fields: FieldDef[];
  columns: { key: string; label: string; render?: (v: unknown, row: Row) => ReactNode }[];
  defaults?: Record<string, unknown>;
  hasPublished?: boolean;
  hasOrder?: boolean;
}

const PAGE_SIZE = 10;

export function ResourceManager({
  table,
  title,
  subtitle,
  fields,
  columns,
  defaults = {},
  hasPublished = true,
  hasOrder = true,
}: Props) {
  const qc = useQueryClient();
  const [editing, setEditing] = useState<Row | "new" | null>(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "published" | "draft">("all");
  const [page, setPage] = useState(1);

  const q = useQuery({
    queryKey: ["admin", table],
    queryFn: async () => {
      const query = supabase.from(table as never).select("*");
      const ordered = hasOrder
        ? query.order("sort_order", { ascending: true })
        : query.order("created_at", { ascending: false });
      const { data, error } = await ordered;
      if (error) throw new Error(error.message);
      return (data ?? []) as Row[];
    },
  });

  const filtered = (q.data ?? []).filter((row) => {
    if (hasPublished && filter !== "all") {
      const pub = !!row.published;
      if (filter === "published" && !pub) return false;
      if (filter === "draft" && pub) return false;
    }
    if (!search) return true;
    const s = search.toLowerCase();
    return columns.some((c) =>
      String(row[c.key] ?? "")
        .toLowerCase()
        .includes(s),
    );
  });
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageRows = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const invalidate = () => {
    qc.invalidateQueries({ queryKey: ["admin", table] });
    qc.invalidateQueries({ queryKey: ["public"] });
  };

  const del = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from(table as never)
        .delete()
        .eq("id", id);
      if (error) throw new Error(error.message);
    },
    onSuccess: () => {
      invalidate();
      toast.success("Deleted");
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const togglePub = useMutation({
    mutationFn: async (row: Row) => {
      const { error } = await supabase
        .from(table as never)
        .update({ published: !row.published } as never)
        .eq("id", row.id);
      if (error) throw new Error(error.message);
    },
    onSuccess: invalidate,
    onError: (e: Error) => toast.error(e.message),
  });

  const move = useMutation({
    mutationFn: async ({ row, dir }: { row: Row; dir: -1 | 1 }) => {
      const rows = q.data ?? [];
      const idx = rows.findIndex((r) => r.id === row.id);
      const swap = rows[idx + dir];
      if (!swap) return;
      const a = row.sort_order as number,
        b = swap.sort_order as number;
      await supabase
        .from(table as never)
        .update({ sort_order: b } as never)
        .eq("id", row.id);
      await supabase
        .from(table as never)
        .update({ sort_order: a } as never)
        .eq("id", swap.id);
    },
    onSuccess: invalidate,
  });

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="font-display text-3xl md:text-4xl">{title}</h1>
          {subtitle && <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>}
        </div>
        <button onClick={() => setEditing("new")} className="btn-ember">
          <Plus size={16} /> New
        </button>
      </div>

      <div className="flex flex-wrap gap-3 mb-4">
        <input
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          placeholder="Search…"
          className="flex-1 min-w-56 bg-background/60 border border-foreground/15 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[var(--ember)]"
        />
        {hasPublished && (
          <div className="flex gap-1 bg-background/60 border border-foreground/15 rounded-xl p-1 text-xs">
            {(["all", "published", "draft"] as const).map((f) => (
              <button
                key={f}
                onClick={() => {
                  setFilter(f);
                  setPage(1);
                }}
                className={`px-3 py-1.5 rounded-lg capitalize transition-colors ${filter === f ? "bg-[var(--ember)]/20 text-[var(--ember-glow)]" : "text-muted-foreground hover:text-foreground"}`}
              >
                {f}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="glass rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-widest text-muted-foreground border-b border-foreground/10">
                {columns.map((c) => (
                  <th key={c.key} className="px-4 py-3 font-normal">
                    {c.label}
                  </th>
                ))}
                <th className="px-4 py-3 font-normal text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {q.isLoading && (
                <tr>
                  <td
                    colSpan={columns.length + 1}
                    className="px-4 py-8 text-center text-muted-foreground"
                  >
                    Loading…
                  </td>
                </tr>
              )}
              {!q.isLoading && filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={columns.length + 1}
                    className="px-4 py-8 text-center text-muted-foreground"
                  >
                    No items match.
                  </td>
                </tr>
              )}
              {pageRows.map((row) => (
                <tr key={row.id} className="border-b border-foreground/5 hover:bg-foreground/5">
                  {columns.map((c) => (
                    <td key={c.key} className="px-4 py-3">
                      {c.render ? c.render(row[c.key], row) : String(row[c.key] ?? "")}
                    </td>
                  ))}
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      {hasOrder && (
                        <>
                          <button
                            onClick={() => move.mutate({ row, dir: -1 })}
                            className="p-1.5 rounded hover:bg-foreground/10"
                          >
                            <ArrowUp size={14} />
                          </button>
                          <button
                            onClick={() => move.mutate({ row, dir: 1 })}
                            className="p-1.5 rounded hover:bg-foreground/10"
                          >
                            <ArrowDown size={14} />
                          </button>
                        </>
                      )}
                      {hasPublished && (
                        <button
                          onClick={() => togglePub.mutate(row)}
                          className="p-1.5 rounded hover:bg-foreground/10"
                          title={row.published ? "Unpublish" : "Publish"}
                        >
                          {row.published ? (
                            <Eye size={14} />
                          ) : (
                            <EyeOff size={14} className="opacity-50" />
                          )}
                        </button>
                      )}
                      <button
                        onClick={() => setEditing(row)}
                        className="p-1.5 rounded hover:bg-foreground/10"
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        onClick={() => confirm("Delete this item?") && del.mutate(row.id)}
                        className="p-1.5 rounded hover:bg-foreground/10 text-red-400"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length > PAGE_SIZE && (
          <div className="flex items-center justify-between border-t border-foreground/10 px-4 py-3 text-xs text-muted-foreground">
            <span>
              Showing {(currentPage - 1) * PAGE_SIZE + 1}–
              {Math.min(currentPage * PAGE_SIZE, filtered.length)} of {filtered.length}
            </span>
            <div className="flex items-center gap-1">
              <button
                disabled={currentPage === 1}
                onClick={() => setPage(currentPage - 1)}
                className="px-3 py-1.5 rounded-lg hover:bg-foreground/10 disabled:opacity-30"
              >
                Prev
              </button>
              <span className="px-2">
                Page {currentPage} / {totalPages}
              </span>
              <button
                disabled={currentPage === totalPages}
                onClick={() => setPage(currentPage + 1)}
                className="px-3 py-1.5 rounded-lg hover:bg-foreground/10 disabled:opacity-30"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {editing && (
        <EditDialog
          table={table}
          fields={fields}
          hasPublished={hasPublished}
          hasOrder={hasOrder}
          row={editing === "new" ? null : editing}
          defaults={defaults}
          onClose={() => setEditing(null)}
          onSaved={() => {
            invalidate();
            setEditing(null);
          }}
          existingCount={q.data?.length ?? 0}
        />
      )}
    </div>
  );
}

function EditDialog({
  table,
  fields,
  hasPublished,
  hasOrder,
  row,
  defaults,
  onClose,
  onSaved,
  existingCount,
}: {
  table: string;
  fields: FieldDef[];
  hasPublished: boolean;
  hasOrder: boolean;
  row: Row | null;
  defaults: Record<string, unknown>;
  onClose: () => void;
  onSaved: () => void;
  existingCount: number;
}) {
  const initial: Record<string, unknown> = { ...defaults };
  for (const f of fields) {
    if (row) {
      if (f.type === "csv")
        initial[f.name] = Array.isArray(row[f.name]) ? (row[f.name] as string[]).join(", ") : "";
      else
        initial[f.name] = row[f.name] ?? (f.type === "bool" ? false : f.type === "number" ? 0 : "");
    } else {
      if (initial[f.name] === undefined)
        initial[f.name] = f.type === "bool" ? false : f.type === "number" ? 0 : "";
    }
  }
  if (hasPublished) initial.published = row ? row.published : true;
  if (hasOrder) initial.sort_order = row ? row.sort_order : existingCount + 1;

  const [values, setValues] = useState(initial);
  const [saving, setSaving] = useState(false);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const payload: Record<string, unknown> = {};
      for (const f of fields) {
        const v = values[f.name];
        if (f.type === "csv")
          payload[f.name] = String(v ?? "")
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean);
        else if (f.type === "number") payload[f.name] = v === "" || v == null ? null : Number(v);
        else payload[f.name] = v === "" ? null : v;
      }
      if (hasPublished) payload.published = !!values.published;
      if (hasOrder) payload.sort_order = Number(values.sort_order) || 0;

      const q = row
        ? supabase
            .from(table as never)
            .update(payload as never)
            .eq("id", row.id)
        : supabase.from(table as never).insert(payload as never);
      const { error } = await q;
      if (error) throw new Error(error.message);
      toast.success(row ? "Updated" : "Created");
      onSaved();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm grid place-items-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg bg-background border border-foreground/10 rounded-2xl p-6 my-8"
      >
        <h2 className="font-display text-2xl mb-6">{row ? "Edit" : "New"}</h2>
        <form onSubmit={save} className="space-y-4">
          {fields.map((f) => (
            <div key={f.name}>
              <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-1.5">
                {f.label}
              </label>
              {f.type === "textarea" ? (
                <textarea
                  rows={f.rows ?? 3}
                  value={String(values[f.name] ?? "")}
                  onChange={(e) => setValues({ ...values, [f.name]: e.target.value })}
                  className="w-full bg-background/60 border border-foreground/15 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[var(--ember)]"
                />
              ) : f.type === "bool" ? (
                <input
                  type="checkbox"
                  checked={!!values[f.name]}
                  onChange={(e) => setValues({ ...values, [f.name]: e.target.checked })}
                  className="h-5 w-5"
                />
              ) : (
                <>
                  <input
                    type={f.type === "number" ? "number" : f.type === "url" ? "url" : "text"}
                    step="any"
                    value={String(values[f.name] ?? "")}
                    onChange={(e) => setValues({ ...values, [f.name]: e.target.value })}
                    placeholder={"placeholder" in f ? f.placeholder : undefined}
                    className="w-full bg-background/60 border border-foreground/15 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[var(--ember)]"
                  />
                  {f.type === "csv" && "help" in f && f.help && (
                    <p className="mt-1 text-xs text-muted-foreground">{f.help}</p>
                  )}
                </>
              )}
            </div>
          ))}
          {hasPublished && (
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={!!values.published}
                onChange={(e) => setValues({ ...values, published: e.target.checked })}
              />{" "}
              Published
            </label>
          )}
          {hasOrder && (
            <div>
              <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-1.5">
                Sort order
              </label>
              <input
                type="number"
                value={String(values.sort_order ?? 0)}
                onChange={(e) => setValues({ ...values, sort_order: e.target.value })}
                className="w-full bg-background/60 border border-foreground/15 rounded-xl px-4 py-2.5 text-sm"
              />
            </div>
          )}
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={onClose} className="btn-ghost">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="btn-ember">
              {saving ? "..." : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
