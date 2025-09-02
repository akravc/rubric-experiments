import { useCallback } from 'react';

export const useClipboard = () => {
  const isSupported = typeof navigator !== 'undefined' && 'clipboard' in navigator;

  const copyToClipboard = useCallback((text: string, onSuccess?: () => void, onError?: () => void) => {
    if (!isSupported) {
      onError?.();
      return;
    }

    navigator.clipboard.writeText(text)
      .then(() => onSuccess?.())
      .catch(() => onError?.());
  }, [isSupported]);

  return {
    copyToClipboard,
    isSupported
  };
};
