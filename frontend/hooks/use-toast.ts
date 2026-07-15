'use client';

import { useCallback, useState } from 'react';
import { ToastActionElement, ToastProps } from '@/components/ui/toast';

type ToasterToast = ToastProps & {
  id: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  action?: ToastActionElement;
};

const useToast = () => {
  const [toasts, setToasts] = useState<ToasterToast[]>([]);

  const toast = useCallback(
    ({ title, description, action, variant, ...props }: Omit<ToasterToast, 'id'>) => {
      const id = Math.random().toString(36).substring(2, 9);

      setToasts((prevToasts) => [
        ...prevToasts,
        { id, title, description, action, variant, ...props },
      ]);

      return id;
    },
    []
  );

  const dismiss = useCallback((toastId?: string) => {
    if (toastId) {
      setToasts((prevToasts) => prevToasts.filter((toast) => toast.id !== toastId));
    } else {
      setToasts([]);
    }
  }, []);

  return { toast, dismiss, toasts };
};

export { useToast, type ToasterToast };
