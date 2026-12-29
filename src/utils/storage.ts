/** Reads a list saved in this browser, skipping anything that isn't in the expected shape. */
export const loadList = <T,>(key: string, isItem: (value: unknown) => value is T): T[] => {
      try {
            const saved: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
            return Array.isArray(saved) ? saved.filter(isItem) : [];
      } catch {
            return [];
      }
};

export const saveList = <T,>(key: string, items: T[]) => localStorage.setItem(key, JSON.stringify(items));
