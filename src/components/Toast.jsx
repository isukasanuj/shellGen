import { useState, useEffect, useCallback } from 'react';

let addToast;

export function useToast() {
  const [toasts, setToasts] = useState([]);

  addToast = useCallback((message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev.slice(-3), { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 2200);
  }, []);

  return { toasts };
}

export function toast(message, type = 'success') {
  addToast?.(message, type);
}

export function ToastContainer({ toasts }) {
  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div key={t.id} className={`toast toast-${t.type}`}>
          {t.type === 'success' ? '✓' : 'ⓘ'} {t.message}
        </div>
      ))}
    </div>
  );
}
