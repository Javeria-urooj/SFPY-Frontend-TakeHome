import { act, renderHook } from "@testing-library/react";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";

describe("useDebouncedValue", () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it("only emits the latest value once typing pauses", () => {
    const { result, rerender } = renderHook(({ value }) => useDebouncedValue(value, 250), {
      initialProps: { value: "" }
    });

    rerender({ value: "v" });
    act(() => jest.advanceTimersByTime(100));
    rerender({ value: "vi" });
    act(() => jest.advanceTimersByTime(100));
    rerender({ value: "visa" });
    act(() => jest.advanceTimersByTime(249));
    expect(result.current).toBe("");

    act(() => jest.advanceTimersByTime(1));
    expect(result.current).toBe("visa");
  });
});
