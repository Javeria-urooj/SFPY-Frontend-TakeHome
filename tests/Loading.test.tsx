import { fireEvent, render, screen } from "@testing-library/react";
import { ErrorState } from "@/components/ui/Feedback";
import { LoadingRegion, TableSkeleton } from "@/components/ui/Skeleton";

describe("loading & error primitives", () => {
  it("announces a loading region once, with decorative skeletons hidden", () => {
    const { container } = render(
      <LoadingRegion label="Loading transactions">
        <TableSkeleton rows={3} columns={4} />
      </LoadingRegion>
    );

    expect(screen.getByRole("status")).toHaveTextContent("Loading transactions");
    expect(screen.getByRole("status")).toHaveAttribute("aria-busy", "true");
    expect(container.querySelector('[aria-hidden="true"]')).toBeInTheDocument();
  });

  it("offers a retry that calls back, and disables it while retrying", () => {
    const onRetry = jest.fn();
    const { rerender } = render(<ErrorState title="Could not load" onRetry={onRetry} />);

    expect(screen.getByRole("alert")).toHaveTextContent("Could not load");
    fireEvent.click(screen.getByRole("button", { name: /try again/i }));
    expect(onRetry).toHaveBeenCalledTimes(1);

    rerender(<ErrorState title="Could not load" onRetry={onRetry} retrying />);
    expect(screen.getByRole("button", { name: /retrying/i })).toBeDisabled();
  });
});
