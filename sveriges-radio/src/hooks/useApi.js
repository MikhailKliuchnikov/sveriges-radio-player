import { useEffect, useState } from "react";
import axios from "axios";

const BASE_URL = "https://api.sr.se/api/v2";

// Fetches a path from Sveriges Radio's API, for example "/channels?page=2".
// While a new path loads, `data` still holds the previous answer, so lists don't flicker.
export default function useApi(path) {
  const [result, setResult] = useState({ path: null, data: null, error: null });

  useEffect(() => {
    const controller = new AbortController();

    axios
      .get(BASE_URL + path, { params: { format: "json" }, signal: controller.signal })
      .then((response) => setResult({ path, data: response.data, error: null }))
      .catch((error) => {
        if (axios.isCancel(error)) return;
        setResult({ path, data: null, error: error.message });
      });

    return () => controller.abort();
  }, [path]);

  return { data: result.data, error: result.error, isLoading: result.path !== path };
}
