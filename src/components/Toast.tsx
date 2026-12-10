import React from 'react';
import { Check, X } from 'lucide-react';

interface ToastProps {
  message: string;
  visible: boolean;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, visible, onClose }) => {
  if (!visible) return null;

  return (
    <div
      className="fixed bottom-5 right-5 z-50 flex items-center gap-3 px-4 py-3 rounded-md bg-[#202A35] border border-[#334155] shadow-[0_10px_30px_rgba(32,42,53,0.18)] text-xs sm:text-sm font-sans font-medium text-[#FFFFFF] animate-editorial-in"
      role="status"
      aria-live="polite"
    >
      <Check className="w-4 h-4 text-[#D8C39E] shrink-0" aria-hidden="true" />
      <span>{message}</span>
      <button
        type="button"
        onClick={onClose}
        className="p-1 rounded hover:bg-[#2F3D4D] text-[#CBD5E1] hover:text-[#FFFFFF] transition-colors ml-1 cursor-pointer"
        aria-label="Close notification"
      >
        <X className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
    </div>
  );
};
