import { useEffect, useMemo, useState } from "react";
import { ApiReference, getList } from "../api/dnd";

export const useDebounce = <T>(value: T, delay = 500) => {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timeout);
  }, [value, delay]);
  return debouncedValue;
};

/**
 * Busca a lista uma vez só e filtra no próprio navegador enquanto o usuário digita.
 */
export const useFilteredList = (path: string, filter: string) => {
  const [list, setList] = useState<ApiReference[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const debouncedFilter = useDebounce(filter, 250);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(false);
    getList(path)
      .then((results) => active && setList(results))
      .catch(() => active && setError(true))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [path]);

  const filtered = useMemo(() => {
    const term = debouncedFilter.trim().toLowerCase();
    if (!term) return list;
    return list.filter((item) => item.name.toLowerCase().includes(term));
  }, [list, debouncedFilter]);

  return { list: filtered, loading, error };
};
