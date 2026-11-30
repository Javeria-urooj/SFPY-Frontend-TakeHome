import { toCsv } from "@/lib/csv";

describe("toCsv", () => {
  it("quotes cells, escapes quotes and neutralises spreadsheet formulas", () => {
    const csv = toCsv(["id", "note"], [["txn_1", 'say "hi"'], ["txn_2", "=HYPERLINK(\"x\")"], [3, -5]]);
    expect(csv.split("\n")).toEqual([
      '"id","note"',
      '"txn_1","say ""hi"""',
      '"txn_2","\'=HYPERLINK(""x"")"',
      '"3","-5"'
    ]);
  });
});
