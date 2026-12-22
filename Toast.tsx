import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';

const Ctx = createContext<(msg: string) => void>(() => undefined);
export const useToast = () => useContext(Ctx);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [msg, setMsg] = useState('');
  const show = useCallback((m: string) => {
    setMsg(m);
    window.setTimeout(() => setMsg(''), 3000);
  }, []);
  return (
    <Ctx.Provider value={show}>
      {children}
      <div className={`toast ${msg ? 'show' : ''}`} role="status">
        {msg}
      </div>
    </Ctx.Provider>
  );
}
