import React, { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react';
import type { RequestListItem } from './types';

const STORAGE_KEY = 'request_list_items';
const MAX_COUNT_PER_ITEM = 99;

type RequestListContextType = {
  items: RequestListItem[];
  addItem: (item: Omit<RequestListItem, 'count'>) => void;
  updateCount: (id: string, count: number) => void;
  removeItem: (id: string) => void;
  clearAll: () => void;
  isInList: (id: string) => boolean;
  getItem: (id: string) => RequestListItem | undefined;
};

const RequestListContext = createContext<RequestListContextType>({
  items: [],
  addItem: () => {},
  updateCount: () => {},
  removeItem: () => {},
  clearAll: () => {},
  isInList: () => false,
  getItem: () => undefined,
});

function loadFromStorage(): RequestListItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore
  }
  return [];
}

function saveToStorage(items: RequestListItem[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore
  }
}

export function RequestListProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<RequestListItem[]>(loadFromStorage);
  const debounceRef = useRef<Record<string, number>>({});

  useEffect(() => {
    saveToStorage(items);
  }, [items]);

  const addItem = useCallback((newItem: Omit<RequestListItem, 'count'>) => {
    const now = Date.now();
    const lastClick = debounceRef.current[newItem.id] || 0;
    if (now - lastClick < 300) return;
    debounceRef.current[newItem.id] = now;

    setItems((prev) => {
      const existing = prev.find((i) => i.id === newItem.id);
      if (existing) {
        if (existing.count >= MAX_COUNT_PER_ITEM) {
          return prev;
        }
        return prev.map((i) =>
          i.id === newItem.id ? { ...i, count: i.count + 1 } : i
        );
      }
      return [...prev, { ...newItem, count: 1 }];
    });
  }, []);

  const updateCount = useCallback((id: string, count: number) => {
    if (count < 1) return;
    if (count > MAX_COUNT_PER_ITEM) return;
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, count } : i))
    );
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const clearAll = useCallback(() => {
    setItems([]);
  }, []);

  const isInList = useCallback(
    (id: string) => items.some((i) => i.id === id),
    [items]
  );

  const getItem = useCallback(
    (id: string) => items.find((i) => i.id === id),
    [items]
  );

  return (
    <RequestListContext.Provider
      value={{ items, addItem, updateCount, removeItem, clearAll, isInList, getItem }}
    >
      {children}
    </RequestListContext.Provider>
  );
}

export function useRequestList() {
  return useContext(RequestListContext);
}

export { MAX_COUNT_PER_ITEM };
