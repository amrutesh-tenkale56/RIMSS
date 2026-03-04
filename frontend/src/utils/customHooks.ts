import { useEffect, useState } from "react";

export const useDebounced = <T>(value: T, delay = 250) => {
  const [v, setV] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setV(value), delay);
    return () => clearTimeout(t);
  }, [JSON.stringify(value), delay]);
  return v;
};
