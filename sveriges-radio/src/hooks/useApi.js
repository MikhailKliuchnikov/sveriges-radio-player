import { useEffect, useState } from "react";
import axios from "axios";

const BASE_URL = "https://api.sr.se/api/v2";

// Fetches a path from Sveriges Radio's API, for example "/channels?page=2".
// While a new path loads, `data` still holds the previous answer, so lists don't flicker.
// Pass `refreshMs` to fetch the same path again at that interval.
export default function useApi(path, refreshMs) {
  const [result, setResult] = useState({ path: null, data: null, error: null });

  useEffect(() => {
    const controller = new AbortController();

    const load = () =>
      axios
        .get(BASE_URL + path, { params: { format: "json" }, signal: controller.signal })
        .then((response) => setResult({ path, data: response.data, error: null }))
        .catch((error) => {
          if (axios.isCancel(error)) return;
          // If a refresh fails, keep showing what we already have for this path.
          setResult((prev) =>
            prev.path === path && prev.data ? prev : { path, data: null, error: error.message },
          );
        });

    load();
    const timer = refreshMs ? setInterval(load, refreshMs) : null;

    return () => {
      controller.abort();
      clearInterval(timer);
    };
  }, [path, refreshMs]);

  return { data: result.data, error: result.error, isLoading: result.path !== path };
}
