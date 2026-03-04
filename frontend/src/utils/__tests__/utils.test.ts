import { debounce } from "@/utils/utils";

describe("debounce", () => {
  jest.useFakeTimers();

  it("calls the function after the wait time", () => {
    const fn = jest.fn();
    const debounced = debounce(fn, 100);

    debounced("a");
    expect(fn).not.toHaveBeenCalled();

    jest.advanceTimersByTime(100);
    expect(fn).toHaveBeenCalledTimes(1);
    expect(fn).toHaveBeenCalledWith("a");
  });

  it("clears previous timeouts when called repeatedly", () => {
    const fn = jest.fn();
    const debounced = debounce(fn, 200);

    debounced(1);
    jest.advanceTimersByTime(100);
    debounced(2);
    // first timeout should have been cleared, so fn still not called at t=250
    jest.advanceTimersByTime(150);
    expect(fn).toHaveBeenCalledTimes(0);

    // second call should fire at t=300
    jest.advanceTimersByTime(50);
    expect(fn).toHaveBeenCalledTimes(1);
    expect(fn).toHaveBeenCalledWith(2);
  });
});
