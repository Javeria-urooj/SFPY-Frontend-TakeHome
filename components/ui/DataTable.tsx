import clsx from "clsx";
import { EmptyState } from "./Feedback";
import styles from "./DataTable.module.css";

export interface Column<T> {
  key: keyof T | string;
  header: string;
  render?: (row: T) => React.ReactNode;
  align?: "left" | "right";
  /** Secondary detail: hidden on phones to keep stacked rows short. */
  hideOnMobile?: boolean;
  className?: string;
}

interface DataTableProps<T extends { id: string }> {
  columns: Column<T>[];
  rows: T[];
  emptyMessage?: string;
  caption?: string;
  busy?: boolean;
  /** Makes rows interactive (click / Enter / Space). Links and buttons inside a row keep their own behaviour. */
  onRowClick?: (row: T) => void;
  rowLabel?: (row: T) => string;
  activeRowId?: string | null;
}

function fromNestedControl(event: React.SyntheticEvent) {
  const target = event.target as HTMLElement;
  return Boolean(target.closest("a, button, input, select, textarea")) && target !== event.currentTarget;
}

export function DataTable<T extends { id: string }>({
  columns,
  rows,
  emptyMessage = "No rows to display.",
  caption,
  busy = false,
  onRowClick,
  rowLabel,
  activeRowId
}: DataTableProps<T>) {
  if (rows.length === 0) {
    return <EmptyState title={emptyMessage} description="Try adjusting your filters or search." />;
  }

  return (
    <div className={clsx(styles.wrap, busy && styles.busy)} aria-busy={busy}>
      <table className={styles.table}>
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={String(column.key)}
                scope="col"
                className={clsx(
                  column.align === "right" && styles.right,
                  column.hideOnMobile && styles.optional,
                  column.className
                )}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.id}
              className={clsx(onRowClick && styles.clickable, row.id === activeRowId && styles.active)}
              {...(onRowClick
                ? {
                    tabIndex: 0,
                    "aria-label": rowLabel?.(row),
                    onClick: (event: React.MouseEvent) => {
                      if (!fromNestedControl(event)) onRowClick(row);
                    },
                    onKeyDown: (event: React.KeyboardEvent) => {
                      if ((event.key === "Enter" || event.key === " ") && !fromNestedControl(event)) {
                        event.preventDefault();
                        onRowClick(row);
                      }
                    }
                  }
                : {})}
            >
              {columns.map((column) => {
                const value = column.render
                  ? column.render(row)
                  : (row[column.key as keyof T] as React.ReactNode);

                return (
                  <td
                    key={String(column.key)}
                    data-label={column.header}
                    className={clsx(
                      column.align === "right" && styles.right,
                      column.hideOnMobile && styles.optional,
                      column.className
                    )}
                  >
                    {value}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
