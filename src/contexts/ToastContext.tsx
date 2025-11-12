import React, { createContext, useState, useCallback, ReactNode } from 'react';
import ToastContainer, { ToastProps } from '../components/ui/Toast';

type ToastContextType = {
  addToast: (toast: Omit<ToastProps, 'id' | 'onDismiss'>) => void;
};

export const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastProps[]>([]);

  const addToast = useCallback((toast: Omit<ToastProps, 'id' | 'onDismiss'>) => {
    const id = Date.now();
    setToasts(prevToasts => [...prevToasts, { ...toast, id, onDismiss: () => removeToast(id) }]);
  }, []);

  const removeToast = useCallback((id: number) => {
    setToasts(prevToasts => prevToasts.filter(toast => toast.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <ToastContainer toasts={toasts} />
    </ToastContext.Provider>
  );
};
