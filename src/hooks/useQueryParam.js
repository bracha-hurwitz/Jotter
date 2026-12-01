import { useSearchParams } from "react-router-dom";

export default function useQueryParam(name, defaultValue) {
  const [searchParams, setSearchParams] = useSearchParams();
  const value = searchParams.get(name) ?? defaultValue;

  function setValue(nextValue) {
    setSearchParams(
      (previous) => {
        const next = new URLSearchParams(previous);
        if (nextValue === defaultValue || nextValue === "") next.delete(name);
        else next.set(name, nextValue);
        return next;
      },
      { replace: true }
    );
  }

  return [value, setValue];
}
