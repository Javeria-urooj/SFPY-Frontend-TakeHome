import { fireEvent, render, screen } from "@testing-library/react";
import { DisputeCard } from "@/components/disputes/DisputeCard";
import type { Dispute } from "@/lib/data";

jest.mock("next/link", () => ({
  __esModule: true,
  default: ({ children, href, ...rest }: { children: React.ReactNode; href: string }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  )
}));

const dispute: Dispute = {
  id: "dsp_601",
  transactionId: "txn_1003",
  merchantId: "mrc_001",
  reason: "Goods not delivered",
  status: "new",
  openedAt: "2024-03-06T09:00:00.000Z"
};

describe("DisputeCard", () => {
  it("shows reason, ids, and an unresolved timeline", () => {
    render(<DisputeCard dispute={dispute} pending={false} onStatusChange={jest.fn()} />);

    expect(screen.getByRole("heading", { name: "Goods not delivered" })).toBeInTheDocument();
    expect(screen.getByText("txn_1003")).toBeInTheDocument();
    expect(screen.getByText("Awaiting outcome")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "New" })).toHaveAttribute("aria-pressed", "true");
  });

  it("emits the new status, ignoring the current one", () => {
    const onStatusChange = jest.fn();
    render(<DisputeCard dispute={dispute} pending={false} onStatusChange={onStatusChange} />);

    fireEvent.click(screen.getByRole("button", { name: "New" }));
    fireEvent.click(screen.getByRole("button", { name: "Won" }));

    expect(onStatusChange).toHaveBeenCalledTimes(1);
    expect(onStatusChange).toHaveBeenCalledWith("won");
  });

  it("locks status buttons while its update is pending (without dimming them)", () => {
    const onStatusChange = jest.fn();
    render(<DisputeCard dispute={dispute} pending onStatusChange={onStatusChange} />);

    const won = screen.getByRole("button", { name: "Won" });
    expect(won).toHaveAttribute("aria-disabled", "true");
    fireEvent.click(won);
    expect(onStatusChange).not.toHaveBeenCalled();
    expect(screen.getByRole("status")).toHaveTextContent("Saving");
  });
});
