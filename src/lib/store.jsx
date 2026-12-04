import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { recordsById } from "@/data/records";
import { postersById } from "@/data/posters";
import { FEATURED } from "@/data/featured";

const featuredById = Object.fromEntries(FEATURED.map((record) => [record.id, record]));
const productById = (id) => recordsById[id] ?? featuredById[id];

const BAG_KEY = "jinks.bag.v1";

const SiteContext = createContext(null);

export function SiteProvider({ children }) {
  const [bag, setBag] = useState([]);
  const [hydrated, setHydrated] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeRecordId, setActiveRecordId] = useState(null);
  const [activePosterId, setActivePosterId] = useState(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(BAG_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setBag(
            parsed.filter(
              (line) => line && productById(line.id) && Number(line.qty) > 0
            ).map((line) => ({ id: line.id, qty: Math.min(9, Number(line.qty)) }))
          );
        }
      }
    } catch {
      /* a fresh session simply starts with an empty bag */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      sessionStorage.setItem(BAG_KEY, JSON.stringify(bag));
    } catch {
      /* storage can be unavailable; the bag still works in memory */
    }
  }, [bag, hydrated]);

  const add = useCallback((id) => {
    setBag((prev) => {
      const found = prev.find((line) => line.id === id);
      if (found) {
        return prev.map((line) =>
          line.id === id ? { ...line, qty: Math.min(9, line.qty + 1) } : line
        );
      }
      return [...prev, { id, qty: 1 }];
    });
  }, []);

  const setQty = useCallback((id, qty) => {
    setBag((prev) =>
      qty <= 0
        ? prev.filter((line) => line.id !== id)
        : prev.map((line) => (line.id === id ? { ...line, qty: Math.min(9, qty) } : line))
    );
  }, []);

  const remove = useCallback((id) => {
    setBag((prev) => prev.filter((line) => line.id !== id));
  }, []);

  const clear = useCallback(() => setBag([]), []);

  const count = bag.reduce((total, line) => total + line.qty, 0);
  const subtotal = bag.reduce(
    (total, line) => total + (productById(line.id)?.price ?? 0) * line.qty,
    0
  );

  const value = useMemo(
    () => ({
      bag,
      count,
      subtotal,
      add,
      openBag: () => setBagOpen(true),
      setQty,
      remove,
      clear,
      bagOpen,
      closeBag: () => setBagOpen(false),
      searchOpen,
      openSearch: () => setSearchOpen(true),
      closeSearch: () => setSearchOpen(false),
      activeRecord: activeRecordId ? recordsById[activeRecordId] : null,
      openRecord: (id) => {
        setSearchOpen(false);
        setActiveRecordId(id);
      },
      closeRecord: () => setActiveRecordId(null),
      activePoster: activePosterId ? postersById[activePosterId] : null,
      openPoster: (id) => setActivePosterId(id),
      closePoster: () => setActivePosterId(null),
    }),
    [bag, count, subtotal, add, setQty, remove, clear, bagOpen, searchOpen, activeRecordId, activePosterId]
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const context = useContext(SiteContext);
  if (!context) throw new Error("useSite must be used within SiteProvider");
  return context;
}

export function formatPrice(value) {
  return `€${value.toFixed(0)}`;
}