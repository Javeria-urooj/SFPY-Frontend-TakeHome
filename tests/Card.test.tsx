import { render, screen } from "@testing-library/react";
import { Card } from "@/components/ui/Card";

describe("Card", () => {
  it("renders title, value, and helper text", () => {
    render(<Card title="Pending payout" value="PKR 6,400" helperText="Awaiting settlement" />);

    expect(screen.getByRole("heading", { name: "Pending payout" })).toBeInTheDocument();
    expect(screen.getByText("PKR 6,400")).toBeInTheDocument();
    expect(screen.getByText("Awaiting settlement")).toBeInTheDocument();
  });
});
