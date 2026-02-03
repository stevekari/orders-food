import React, { createContext, useState } from "react";

export const ToastContext = createContext();

export default function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2000);
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      {toast && (
        <div className="toast">
          {toast}
        </div>
      )}
    </ToastContext.Provider>
  );
}