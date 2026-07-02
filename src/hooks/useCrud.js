import { useState, useEffect, useCallback, useRef } from 'react';
import { supabase } from '../supabaseClient.js';
import { useNotificationStore } from '../store/useNotificationStore.js';

/**
 * Generic Supabase CRUD hook.
 * @param {string} table          - Supabase table name
 * @param {string} selectQuery    - Columns / joins to select (default '*')
 * @param {Object} [options]
 * @param {Object} [options.orderBy] - { column, ascending }
 */
export function useCrud(table, selectQuery = '*', options = {}) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const addToast = useNotificationStore((s) => s.addToast);

  // Stable refs so options object identity changes don't re-trigger effects
  const tableRef = useRef(table);
  const selectRef = useRef(selectQuery);
  const orderByRef = useRef(options.orderBy);

  useEffect(() => { tableRef.current = table; }, [table]);
  useEffect(() => { selectRef.current = selectQuery; }, [selectQuery]);
  useEffect(() => { orderByRef.current = options.orderBy; }, [options.orderBy]);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      let query = supabase.from(tableRef.current).select(selectRef.current);
      const ob = orderByRef.current;
      if (ob) {
        query = query.order(ob.column, { ascending: ob.ascending ?? true });
      }
      const { data: rows, error: err } = await query;
      if (err) throw err;
      setData(rows ?? []);
    } catch (err) {
      setError(err.message);
      addToast(`Failed to load ${tableRef.current}: ${err.message}`, 'error');
    } finally {
      setLoading(false);
    }
  }, [addToast]); // stable — only re-create if addToast changes (it won't)

  // Run once on mount (table/select/orderBy read from refs inside fetchAll)
  useEffect(() => {
    fetchAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** Insert a new row. Automatically injects the logged-in user's id as user_id. Returns the created row on success. */
  const create = useCallback(
    async (payload) => {
      // Fetch the currently authenticated user and attach their id
      const { data: { user } } = await supabase.auth.getUser();
      const enrichedPayload = user
        ? { ...payload, user_id: user.id }
        : payload;

      const { data: created, error: err } = await supabase
        .from(tableRef.current)
        .insert([enrichedPayload])
        .select(selectRef.current)
        .single();
      if (err) {
        addToast(`Create failed: ${err.message}`, 'error');
        throw err;
      }
      setData((prev) => [created, ...prev]);
      addToast('Record created successfully!', 'success');
      return created;
    },
    [addToast]
  );

  /** Update an existing row by id. Returns the updated row. */
  const update = useCallback(
    async (id, payload) => {
      const { data: updated, error: err } = await supabase
        .from(tableRef.current)
        .update(payload)
        .eq('id', id)
        .select(selectRef.current)
        .single();
      if (err) {
        addToast(`Update failed: ${err.message}`, 'error');
        throw err;
      }
      setData((prev) => prev.map((row) => (row.id === id ? updated : row)));
      addToast('Record updated successfully!', 'success');
      return updated;
    },
    [addToast]
  );

  /** Delete a row by id. */
  const remove = useCallback(
    async (id) => {
      const { error: err } = await supabase
        .from(tableRef.current)
        .delete()
        .eq('id', id);
      if (err) {
        addToast(`Delete failed: ${err.message}`, 'error');
        throw err;
      }
      setData((prev) => prev.filter((row) => row.id !== id));
      addToast('Record deleted successfully!', 'success');
    },
    [addToast]
  );

  return { data, loading, error, create, update, remove, refresh: fetchAll };
}
