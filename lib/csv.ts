/**
 * Serialises rows to CSV, quoting every cell and escaping embedded quotes.
 * Text starting with = + - @ is prefixed with ' so spreadsheets don't run it as a formula.
 */
export function toCsv(header: string[], rows: Array<Array<string | number>>) {
  const escape = (value: string | number) => {
    const text = typeof value === "string" && /^[=+\-@\t\r]/.test(value) ? `'${value}` : String(value);
    return `"${text.replace(/"/g, '""')}"`;
  };
  return [header, ...rows].map((row) => row.map(escape).join(",")).join("\n");
}

export function downloadCsv(filename: string, contents: string) {
  const blob = new Blob([contents], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}
