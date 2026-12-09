"use client";

import { createContext, useContext, useEffect, useState } from "react";

const DesignContext = createContext(null);
const STORAGE_KEY = "blog-design-type";
export const TYPE_IDS = [1, 2, 3, 4, 5];

export function DesignProvider({ children }) {
  const [type, setType] = useState(4);
  const [runId, setRunId] = useState(0);

  useEffect(() => {
    // 디자인은 4번(지도)으로 고정. 고르기 버튼은 숨겼다.
    const saved = 4;
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
    setType(saved);
    document.documentElement.dataset.design = String(saved);
  }, []);

  function pick(next) {
    if (!TYPE_IDS.includes(next)) return;
    document.documentElement.dataset.design = String(next);
    setType(next);
    setRunId((value) => value + 1);
    try { localStorage.setItem(STORAGE_KEY, String(next)); } catch {}
  }

  return <DesignContext.Provider value={{ type, runId, pick }}>{children}</DesignContext.Provider>;
}

export function useDesign() {
  return useContext(DesignContext);
}

export function DesignSwitcher() {
  const { type, pick } = useDesign();
  return (
    <div className="design-switch" role="group" aria-label="전체 디자인 선택">
      {TYPE_IDS.map((id) => <button type="button" key={id} aria-pressed={type === id} onClick={() => pick(id)}>TYPE {id}</button>)}
    </div>
  );
}
