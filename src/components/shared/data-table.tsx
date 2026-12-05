"use client";

import * as React from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Search,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { EmptyState } from "@/components/shared/empty-state";
import { cn } from "@/lib/utils";

export interface DataTableColumn<TData> {
  key: string;
  header: string;
  cell: (row: TData) => React.ReactNode;
  sortValue?: (row: TData) => string | number;
  className?: string;
  align?: "left" | "right";
}

export interface DataTableFilterOption {
  label: string;
  value: string;
}

interface DataTableProps<TData> {
  data: TData[];
  columns: DataTableColumn<TData>[];
  getRowId: (row: TData) => string;
  searchPlaceholder?: string;
  searchValue?: (row: TData) => string;
  filterLabel?: string;
  filterOptions?: DataTableFilterOption[];
  filterValue?: (row: TData) => string;
  pageSize?: number;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyIcon?: React.ReactNode;
  toolbarExtra?: React.ReactNode;
}

export function DataTable<TData>({
  data,
  columns,
  getRowId,
  searchPlaceholder = "Search records...",
  searchValue,
  filterLabel = "Filter",
  filterOptions,
  filterValue,
  pageSize = 10,
  emptyTitle = "No records found",
  emptyDescription = "Records will appear here once created in the database.",
  emptyIcon,
  toolbarExtra,
}: DataTableProps<TData>) {
  const [query, setQuery] = React.useState("");
  const [selectedFilter, setSelectedFilter] = React.useState("ALL");
  const [sortKey, setSortKey] = React.useState<string | null>(null);
  const [sortDir, setSortDir] = React.useState<"asc" | "desc">("asc");
  const [page, setPage] = React.useState(1);

  const filteredData = React.useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return data.filter((row) => {
      if (selectedFilter !== "ALL" && filterValue) {
        if (filterValue(row) !== selectedFilter) return false;
      }
      if (normalizedQuery && searchValue) {
        return searchValue(row).toLowerCase().includes(normalizedQuery);
      }
      return true;
    });
  }, [data, query, selectedFilter, filterValue, searchValue]);

  const sortedData = React.useMemo(() => {
    if (!sortKey) return filteredData;
    const column = columns.find((c) => c.key === sortKey);
    if (!column?.sortValue) return filteredData;

    const getVal = column.sortValue;
    return [...filteredData].sort((a, b) => {
      const valA = getVal(a);
      const valB = getVal(b);
      if (valA < valB) return sortDir === "asc" ? -1 : 1;
      if (valA > valB) return sortDir === "asc" ? 1 : -1;
      return 0;
    });
  }, [filteredData, sortKey, sortDir, columns]);

  const totalPages = Math.max(1, Math.ceil(sortedData.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paginatedData = React.useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return sortedData.slice(start, start + pageSize);
  }, [sortedData, safePage, pageSize]);

  function handleSort(key: string) {
    if (sortKey === key) {
      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
    setPage(1);
  }

  return (
    <div className="space-y-3">
      {(searchValue || filterOptions || toolbarExtra) && (
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 flex-wrap items-center gap-2">
            {searchValue ? (
              <div className="relative w-full sm:max-w-xs">
                <Search className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
                <Input
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setPage(1);
                  }}
                  placeholder={searchPlaceholder}
                  className="pl-8"
                />
              </div>
            ) : null}

            {filterOptions && filterValue ? (
              <select
                aria-label={filterLabel}
                value={selectedFilter}
                onChange={(e) => {
                  setSelectedFilter(e.target.value);
                  setPage(1);
                }}
                className="h-9 rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <option value="ALL">All {filterLabel}</option>
                {filterOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            ) : null}
          </div>
          {toolbarExtra ? (
            <div className="flex items-center gap-2">{toolbarExtra}</div>
          ) : null}
        </div>
      )}

      {paginatedData.length === 0 ? (
        <EmptyState
          icon={emptyIcon ?? <Search className="h-4 w-4" />}
          title={emptyTitle}
          description={emptyDescription}
        />
      ) : (
        <>
          {/* Desktop table */}
          <div className="hidden rounded-lg border border-slate-200 bg-white md:block">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  {columns.map((column) => (
                    <TableHead
                      key={column.key}
                      className={cn(
                        column.align === "right" && "text-right",
                        column.className
                      )}
                    >
                      {column.sortValue ? (
                        <button
                          type="button"
                          onClick={() => handleSort(column.key)}
                          className="inline-flex items-center gap-1 hover:text-slate-800 cursor-pointer"
                        >
                          <span>{column.header}</span>
                          {sortKey === column.key ? (
                            sortDir === "asc" ? (
                              <ArrowUp className="h-3.5 w-3.5" />
                            ) : (
                              <ArrowDown className="h-3.5 w-3.5" />
                            )
                          ) : (
                            <ArrowUpDown className="h-3.5 w-3.5 text-slate-400" />
                          )}
                        </button>
                      ) : (
                        column.header
                      )}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedData.map((row) => (
                  <TableRow key={getRowId(row)}>
                    {columns.map((column) => (
                      <TableCell
                        key={column.key}
                        className={cn(
                          column.align === "right" && "text-right",
                          column.className
                        )}
                      >
                        {column.cell(row)}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Mobile card layout */}
          <div className="grid gap-2.5 md:hidden">
            {paginatedData.map((row) => (
              <div
                key={getRowId(row)}
                className="rounded-lg border border-slate-200 bg-white p-3.5 space-y-2"
              >
                {columns.map((column) => (
                  <div
                    key={column.key}
                    className="flex items-center justify-between gap-3 text-sm"
                  >
                    <span className="text-xs font-medium text-slate-500">
                      {column.header}
                    </span>
                    <div className="text-right text-slate-800">
                      {column.cell(row)}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Pagination */}
          {sortedData.length > pageSize ? (
            <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
              <span>
                Showing {(safePage - 1) * pageSize + 1}–
                {Math.min(safePage * pageSize, sortedData.length)} of{" "}
                {sortedData.length}
              </span>
              <div className="flex items-center gap-1.5">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={safePage <= 1}
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  Prev
                </Button>
                <span className="px-2 font-medium text-slate-700 tabular-nums">
                  {safePage} / {totalPages}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={safePage >= totalPages}
                >
                  Next
                  <ChevronRight className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}
