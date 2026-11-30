import { act, fireEvent, render, screen } from "@testing-library/react";
import { DataTable } from "@/components/ui/DataTable";
import { Toaster } from "@/components/ui/Toaster";
import { toast, useToastStore } from "@/store/useToastStore";

describe("DataTable interactive rows", () => {
  const rows = [{ id: "txn_1", name: "First" }];
  const columns = [
    { key: "name", header: "Name" },
    { key: "link", header: "Link", render: () => <a href="/x">Open</a> }
  ];

  it("opens a row on click and on Enter, but not from nested links", () => {
    const onRowClick = jest.fn();
    render(<DataTable columns={columns} rows={rows} onRowClick={onRowClick} rowLabel={(r) => `View ${r.id}`} />);

    const row = screen.getByRole("row", { name: "View txn_1" });
    fireEvent.click(row);
    fireEvent.keyDown(row, { key: "Enter" });
    expect(onRowClick).toHaveBeenCalledTimes(2);

    fireEvent.click(screen.getByRole("link", { name: "Open" }));
    expect(onRowClick).toHaveBeenCalledTimes(2);
  });
});

describe("Toaster", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    useToastStore.setState({ toasts: [] });
  });
  afterEach(() => jest.useRealTimers());

  it("shows a toast, auto-dismisses it, and caps the stack", () => {
    render(<Toaster />);

    act(() => {
      toast.success("Saved", "ByteWorks");
    });
    expect(screen.getByRole("status")).toHaveTextContent("Saved");

    act(() => {
      jest.advanceTimersByTime(4000);
    });
    expect(screen.queryByText("Saved")).not.toBeInTheDocument();

    act(() => {
      ["a", "b", "c", "d"].forEach((t) => toast.info(t));
    });
    expect(screen.getAllByRole("status")).toHaveLength(3);
  });

  it("announces errors as alerts and can be dismissed manually", () => {
    render(<Toaster />);
    act(() => {
      toast.error("Couldn’t update");
    });
    expect(screen.getByRole("alert")).toHaveTextContent("Couldn’t update");
    fireEvent.click(screen.getByRole("button", { name: /dismiss/i }));
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });
});
