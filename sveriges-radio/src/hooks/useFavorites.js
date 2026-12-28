import { useEffect, useState } from "react";

function readIds(storageKey) {
  try {
    const ids = JSON.parse(localStorage.getItem(storageKey));
    return Array.isArray(ids) ? ids : [];
  } catch {
    return [];
  }
}

// Keeps a list of favourite ids in localStorage.
export default function useFavorites(storageKey) {
  const [ids, setIds] = useState(() => readIds(storageKey));

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(ids));
  }, [storageKey, ids]);

  const toggle = (id) => {
    setIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return [ids, toggle];
}
