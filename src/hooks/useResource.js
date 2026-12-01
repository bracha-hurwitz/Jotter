import { useEffect, useRef, useState } from "react";
import { createItem, deleteItem, getList, updateItem } from "../api/api";
import { useToast } from "../context/ToastContext";

export default function useResource(resource, params = {}, label = "Item", pageSize = null) {
  const { showToast } = useToast();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [hasMore, setHasMore] = useState(false);
  const latestRequest = useRef(0);
  const paramsKey = JSON.stringify(params);

  async function fetchItems(start) {
    const requestId = ++latestRequest.current; 
    setLoading(true);
    setError("");
    try {
      const query = pageSize ? { ...params, _start: start, _limit: pageSize } : params;
      const data = await getList(resource, query);
      if (requestId !== latestRequest.current) return;
      setItems((current) => (start === 0 ? data : [...current, ...data]));
      setHasMore(pageSize ? data.length === pageSize : false);
      return data.length;
    } catch (err) {
      if (requestId === latestRequest.current) setError(err.message);
      return 0;
    } finally {
      if (requestId === latestRequest.current) setLoading(false);
    }
  }

  useEffect(() => {
    fetchItems(0);
    return () => {
      latestRequest.current++;
    };
  }, [resource, paramsKey, pageSize]);

  async function runAction(action, successMessage) {
    try {
      const result = await action();
      if (successMessage) showToast(successMessage, "success");
      return result;
    } catch (err) {
      showToast(err.message, "error");
      return null;
    }
  }

  function add(data) {
    return runAction(async () => {
      const created = await createItem(resource, data);
      setItems((current) => (pageSize ? [created, ...current] : [...current, created]));
      return created;
    }, `${label} added`);
  }

  function update(id, changes, silent = false) {
    return runAction(async () => {
      const updated = await updateItem(resource, id, changes);
      setItems((current) =>
        current.map((item) => (item.id === id ? { ...item, ...updated } : item))
      );
      return updated;
    }, silent ? "" : `${label} updated`);
  }

  function remove(id, dependent) {
    return runAction(async () => {
      await deleteItem(resource, id, dependent);
      setItems((current) => current.filter((item) => item.id !== id));
      return true;
    }, `${label} deleted`);
  }

  return {
    items,
    loading,
    error,
    hasMore,
    retry: () => fetchItems(items.length),
    loadMore: () => fetchItems(items.length),
    add,
    update,
    remove,
  };
}
