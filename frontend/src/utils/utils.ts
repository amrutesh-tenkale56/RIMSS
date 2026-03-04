export const debounce = <
  T extends (this: ThisParameterType<T>, ...args: Parameters<T>) => Function,
>(
  func: T,
  wait: number = 300,
) => {
  let timeout: ReturnType<typeof setTimeout> | null = null;

  return function (this: ThisParameterType<T>, ...args: Parameters<T>) {
    if (timeout !== null) {
      clearTimeout(timeout);
    }

    timeout = setTimeout(() => {
      func.apply(this, args);
    }, wait);
  };
};
